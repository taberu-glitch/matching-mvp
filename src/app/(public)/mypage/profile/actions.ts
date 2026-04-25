"use server";

import { prisma } from "@/lib/db";
import { getDemoUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const ProfileSchema = z.object({
  companyName: z.string().min(1, "会社名を入力してください"),
  name: z.string().min(1, "担当者名を入力してください"),
  phone: z.string().optional().or(z.literal("")),
});

export async function updateProfile(formData: FormData) {
  const parsed = ProfileSchema.safeParse({
    companyName: formData.get("companyName"),
    name: formData.get("name"),
    phone: formData.get("phone"),
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues.map((i) => i.message).join(", "));
  }

  const vendor = await getDemoUser("vendor");

  await prisma.user.update({
    where: { id: vendor.id },
    data: {
      companyName: parsed.data.companyName,
      name: parsed.data.name,
      phone: parsed.data.phone || null,
    },
  });

  revalidatePath("/mypage");
  revalidatePath("/mypage/profile");
  redirect("/mypage");
}
