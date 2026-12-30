import { requireUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { paymentSchema } from "@/lib/validation";
import { jsonError } from "@/lib/security";

export async function POST(request:Request) {
  let user;try{user=await requireUser();}catch{return jsonError("UNAUTHORIZED","Please sign in.",401);}
  const parsed=paymentSchema.safeParse(await request.json().catch(()=>null));
  if(!parsed.success)return jsonError("INVALID_REQUEST","Invalid order ID or UTR.",400);
  const db=createAdminClient();
  const {data:order}=await db.from("topup_orders").select("id,status,user_id").eq("id",parsed.data.orderId).eq("user_id",user.id).maybeSingle();
  if(!order)return jsonError("ORDER_NOT_FOUND","Order not found.",404);
  if(order.status!=="pending_payment")return jsonError("ORDER_NOT_PAYABLE","Order is not awaiting payment.",409);
  const {error}=await db.from("topup_payments").insert({order_id:order.id,utr:parsed.data.utr,status:"verifying"});
  if(error?.code==="23505")return jsonError("DUPLICATE_UTR","This UTR has already been submitted.",409);
  if(error)return jsonError("PAYMENT_SUBMISSION_FAILED","Unable to submit payment proof.",500);
  const {error:updateError}=await db.from("topup_orders").update({status:"verifying",updated_at:new Date().toISOString()}).eq("id",order.id).eq("status","pending_payment");
  if(updateError)return jsonError("PAYMENT_SUBMISSION_FAILED","Payment proof saved but order update needs admin review.",500);
  return Response.json({success:true,paymentStatus:"verifying",message:"Payment proof submitted for manual verification."},{status:202});
}
