import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { jsonError } from "@/lib/security";

export async function POST(request:Request,{params}:{params:Promise<{id:string}>}) {
  let admin;try{admin=await requireAdmin();}catch{return jsonError("FORBIDDEN","Admin access required.",403);}
  const {id}=await params;
  const body=await request.json().catch(()=>null);
  const status=body?.status;
  if(!["processing","delivered","failed"].includes(status))return jsonError("INVALID_REQUEST","Allowed statuses: processing, delivered, failed.",400);
  const db=createAdminClient();
  const {data:order}=await db.from("topup_orders").select("id,status").eq("id",id).maybeSingle();
  if(!order)return jsonError("ORDER_NOT_FOUND","Order not found.",404);
  if(!["queued_manual","processing"].includes(order.status))return jsonError("INVALID_TRANSITION","Order is not in manual fulfillment.",409);
  const {error}=await db.from("topup_orders").update({status,updated_at:new Date().toISOString()}).eq("id",id);
  if(error)return jsonError("UPDATE_FAILED","Could not update fulfillment status.",500);
  await db.from("topup_fulfillment_events").insert({order_id:id,event_type:status,details:{adminUserId:admin.id,source:"manual_admin"}});
  return Response.json({success:true,orderId:id,status});
}
