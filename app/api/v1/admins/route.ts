import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const adminIds = (
    process.env.ADMIN_USER_IDS || ""
  )
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);

  if (!adminIds.includes(user.id)) {
    return NextResponse.json(
      { error: "Forbidden: Admin access only" },
      { status: 403 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "NBAHURTING OFFICIAL Admin API",
    admin: {
      id: user.id,
      email: user.email,
    },
  });
}
