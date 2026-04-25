"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const StatusSchema = z.object({
  applicationId: z.string().min(1),
  projectId: z.string().min(1),
  status: z.enum(["APPLIED", "REVIEWING", "ACCEPTED", "REJECTED"]),
});

export async function updateApplicationStatus(formData: FormData) {
  const parsed = StatusSchema.safeParse({
    applicationId: formData.get("applicationId"),
    projectId: formData.get("projectId"),
    status: formData.get("status"),
  });

  if (!parsed.success) {
    throw new Error("リクエストが不正です");
  }

  await prisma.application.update({
    where: { id: parsed.data.applicationId },
    data: { status: parsed.data.status },
  });

  revalidatePath(`/admin/projects/${parsed.data.projectId}/applications`);
  revalidatePath("/admin");
}
