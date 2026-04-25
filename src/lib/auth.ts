// ================================================================
// MVP 版のデモ認証
// - 本番では Clerk / NextAuth.js 等に差し替えてください
// ================================================================

import { prisma } from "./db";

export type DemoRole = "admin" | "vendor";

export async function getDemoUser(role: DemoRole) {
  const email = role === "admin" ? "admin@example.com" : "vendor1@example.com";
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new Error(`デモユーザーが見つかりません: ${email}. npm run db:seed を実行してください`);
  }
  return user;
}
