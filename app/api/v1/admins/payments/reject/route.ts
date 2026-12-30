import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { jsonError } from "@/lib/security";

export async function POST(request:Request) {
  try{await requireAdmin();}catch{return jsonError("FORBIDDEN","Admin access required.",403);}
  const form=await request.formData();const paymentId=String(form.get("paymentId")??"");
  if(!paymentId)return jsonError("INVALID_REQUEST","Payment ID required.",400);
  const db=createAdminClient();
  const {data:payment}=await db.from("topup_payments").select("id,order_id,status").eq("id",paymentId).maybeSingle();
  if(!payment||payment.status!=="verifying")return jsonError("PAYMENT_NOT_PENDING","Payment is not awaiting review.",409);
  const {error}=await db.from("topup_payments").update({status:"rejected"}).eq("id",paymentId).eq("status","verifying");
  if(error)return jsonError("UPDATE_FAILED","Could not reject payment.",500);
  await db.from("topup_orders").update({status:"pending_payment",updated_at:new Date().toISOString()}).eq("id",payment.order_id).eq("status","verifying");
  return Response.redirect(new URL("/admin?payment=rejected",request.url),303);
}
