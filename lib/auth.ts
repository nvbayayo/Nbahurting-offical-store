import { createClient } from "@/lib/supabase/server";
import { isAdminId } from "@/lib/security";

export async function getUser() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

export async function requireUser() {
  const user = await getUser();
  if (!user) throw new Error("UNAUTHORIZED");
  return user;
}

export async function requireAdmin() {
  const user = await requireUser();
  if (!isAdminId(user.id)) throw new Error("FORBIDDEN");
  return user;
}
