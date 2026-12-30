import { requireUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { jsonError } from "@/lib/security";

export async function GET(_request:Request,{params}:{params:Promise<{id:string}>}) {
  let user;try{user=await requireUser();}catch{return jsonError("UNAUTHORIZED","Please sign in.",401);}
  const {id}=await params;const db=createAdminClient();
  const {data,error}=await db.from("topup_orders").select("id,order_number,game,product_id,player_id,server_id,amount_paise,currency,status,created_at,updated_at").eq("id",id).eq("user_id",user.id).maybeSingle();
  if(error||!data)return jsonError("ORDER_NOT_FOUND","Order not found.",404);
  return Response.json({success:true,order:data});
}
