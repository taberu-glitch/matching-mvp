"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const CategorySchema = z.object({
  groupId: z.string().min(1),
  name: z.string().min(1, "カテゴリ名を入力してください"),
  slug: z
    .string()
    .min(1, "スラッグを入力してください")
    .regex(/^[a-z0-9-]+$/, "スラッグは英小文字・数字・ハイフンのみ使用可能です"),
});

export async function createCategory(formData: FormData) {
  const parsed = CategorySchema.safeParse({
    groupId: formData.get("groupId"),
    name: formData.get("name"),
    slug: formData.get("slug"),
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues.map((i) => i.message).join(", "));
  }

  const existing = await prisma.category.findUnique({
    where: { slug: parsed.data.slug },
  });
  if (existing) {
    throw new Error("このスラッグは既に使用されています");
  }

  const maxOrder = await prisma.category.findFirst({
    where: { groupId: parsed.data.groupId },
    orderBy: { sortOrder: "desc" },
    select: { sortOrder: true },
  });

  await prisma.category.create({
    data: {
      groupId: parsed.data.groupId,
      name: parsed.data.name,
      slug: parsed.data.slug,
      sortOrder: (maxOrder?.sortOrder ?? 0) + 1,
    },
  });

  revalidatePath("/admin/categories");
}
