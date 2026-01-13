import type { Role } from "@/shared/types/role";

const ROLE_SET = new Set<Role>(["USER", "ADMIN"]);

export function normalizeRoles(input?: unknown): Role[] {
  if (!Array.isArray(input)) return [];
  return input.filter((r): r is Role => ROLE_SET.has(r as Role));
}
