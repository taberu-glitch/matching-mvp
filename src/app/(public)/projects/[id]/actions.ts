"use server";

import { prisma } from "@/lib/db";
import { getDemoUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const ApplySchema = z.object({
  projectId: z.string().min(1),
  proposedPrice: z.coerce.number().int().positive(),
  proposal: z.string().min(10, "提案文は10文字以上入力してください"),
});

export async function applyToProject(formData: FormData) {
  const parsed = ApplySchema.safeParse({
    projectId: formData.get("projectId"),
    proposedPrice: formData.get("proposedPrice"),
    proposal: formData.get("proposal"),
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues.map((i) => i.message).join(", "));
  }

  const vendor = await getDemoUser("vendor");

  const existing = await prisma.application.findUnique({
    where: {
      projectId_vendorId: {
        projectId: parsed.data.projectId,
        vendorId: vendor.id,
      },
    },
  });

  if (existing) {
    throw new Error("既にこの案件に応募しています");
  }

  await prisma.application.create({
    data: {
      projectId: parsed.data.projectId,
      vendorId: vendor.id,
      proposedPrice: parsed.data.proposedPrice,
      proposal: parsed.data.proposal,
      status: "APPLIED",
    },
  });

  revalidatePath(`/projects/${parsed.data.projectId}`);
  redirect(`/projects/${parsed.data.projectId}?applied=1`);
}
