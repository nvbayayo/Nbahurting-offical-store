import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { jsonError } from "@/lib/security";

export async function POST(request:Request) {
  let admin;try{admin=await requireAdmin();}catch{return jsonError("FORBIDDEN","Admin access required.",403);}
  const form=await request.formData();const paymentId=String(form.get("paymentId")??"");
  if(!paymentId)return jsonError("INVALID_REQUEST","Payment ID required.",400);
  const db=createAdminClient();
  const {data:payment}=await db.from("topup_payments").select("id,order_id,status").eq("id",paymentId).maybeSingle();
  if(!payment||payment.status!=="verifying")return jsonError("PAYMENT_NOT_PENDING","Payment is not awaiting review.",409);
  const {error:pe}=await db.from("topup_payments").update({status:"approved",verified_at:new Date().toISOString(),verified_by:admin.id}).eq("id",paymentId).eq("status","verifying");
  if(pe)return jsonError("UPDATE_FAILED","Could not approve payment.",500);
  const {error:oe}=await db.from("topup_orders").update({status:"queued_manual",updated_at:new Date().toISOString()}).eq("id",payment.order_id).eq("status","verifying");
  if(oe)return jsonError("UPDATE_FAILED","Payment approved; order needs reconciliation.",500);
  return Response.redirect(new URL("/admin?payment=approved",request.url),303);
}
