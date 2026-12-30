export function isAdminId(userId: string) {
  const ids = (process.env.ADMIN_USER_IDS ?? "")
    .split(",").map((v) => v.trim()).filter(Boolean);
  return ids.includes(userId);
}

export function jsonError(code: string, message: string, status: number) {
  return Response.json({ success: false, error: { code, message } }, { status });
}
