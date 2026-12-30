import { NextRequest } from "next/server";
import { requireUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { createOrderSchema } from "@/lib/validation";
import { jsonError } from "@/lib/security";

export async function POST(request:NextRequest) {
  let user;
  try { user=await requireUser(); } catch { return jsonError("UNAUTHORIZED","Please sign in.",401); }
  const key=request.headers.get("Idempotency-Key");
  if(!key||key.length>100)return jsonError("IDEMPOTENCY_KEY_REQUIRED","A valid Idempotency-Key header is required.",400);
  const body=await request.json().catch(()=>null);const parsed=createOrderSchema.safeParse(body);
  if(!parsed.success)return jsonError("INVALID_REQUEST","Check product and player details.",400);
  const db=createAdminClient();
  const {data:existing}=await db.from("topup_orders").select("*").eq("user_id",user.id).eq("idempotency_key",key).maybeSingle();
  if(existing)return Response.json({success:true,order:existing});
  const {data:product,error:productError}=await db.from("products").select("id,game,price_paise,available").eq("id",parsed.data.productId).single();
  if(productError||!product||!product.available)return jsonError("PRODUCT_UNAVAILABLE","This package is not available.",422);
  const {data:order,error}=await db.from("topup_orders").insert({
    user_id:user.id,product_id:product.id,game:product.game,
    player_id:parsed.data.playerId,server_id:parsed.data.serverId??null,
    amount_paise:product.price_paise,currency:"INR",status:"pending_payment",
    idempotency_key:key,supplier_name:null,supplier_order_id:null
  }).select("id,order_number,amount_paise,currency,status,created_at").single();
  if(error) {
    if(error.code==="23505")return jsonError("DUPLICATE_REQUEST","This request was already processed.",409);
    return jsonError("ORDER_CREATE_FAILED","Unable to create order.",500);
  }
  return Response.json({success:true,order:{...order,supplier:"disabled"}},{status:201});
}

export async function GET() {
  let user;
  try { user=await requireUser(); } catch { return jsonError("UNAUTHORIZED","Please sign in.",401); }
  const db=createAdminClient();
  const {data,error}=await db.from("topup_orders").select("id,order_number,game,product_id,amount_paise,currency,status,created_at").eq("user_id",user.id).order("created_at",{ascending:false}).limit(100);
  if(error)return jsonError("DATABASE_ERROR","Unable to load orders.",500);
  return Response.json({success:true,orders:data});
}
