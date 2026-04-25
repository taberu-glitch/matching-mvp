"use server";

import { prisma } from "@/lib/db";
import { getDemoUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const ProjectSchema = z.object({
  title: z.string().min(3, "タイトルは3文字以上"),
  categoryId: z.string().min(1),
  cityId: z.string().min(1),
  budgetMin: z.coerce.number().int().nonnegative().optional().or(z.literal(NaN).transform(() => undefined)),
  budgetMax: z.coerce.number().int().nonnegative().optional().or(z.literal(NaN).transform(() => undefined)),
  workDate: z.string().optional(),
  deadline: z.string().optional(),
  tags: z.string().optional(),
  description: z.string().min(10, "詳細は10文字以上"),
});

export async function createProject(formData: FormData) {
  const raw = Object.fromEntries(formData);

  const parsed = ProjectSchema.safeParse({
    title: raw.title,
    categoryId: raw.categoryId,
    cityId: raw.cityId,
    budgetMin: raw.budgetMin || undefined,
    budgetMax: raw.budgetMax || undefined,
    workDate: raw.workDate,
    deadline: raw.deadline,
    tags: raw.tags,
    description: raw.description,
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues.map((i) => i.message).join(", "));
  }

  const admin = await getDemoUser("admin");

  const tags =
    parsed.data.tags
      ?.split(",")
      .map((t) => t.trim())
      .filter(Boolean) ?? [];

  const project = await prisma.project.create({
    data: {
      title: parsed.data.title,
      description: parsed.data.description,
      categoryId: parsed.data.categoryId,
      cityId: parsed.data.cityId,
      budgetMin: parsed.data.budgetMin,
      budgetMax: parsed.data.budgetMax,
      workDate: parsed.data.workDate ? new Date(parsed.data.workDate) : null,
      deadline: parsed.data.deadline ? new Date(parsed.data.deadline) : null,
      tags,
      status: "PUBLISHED",
      publishedAt: new Date(),
      createdById: admin.id,
    },
  });

  revalidatePath("/admin");
  revalidatePath("/projects");
  redirect(`/admin/projects/${project.id}/applications`);
}
