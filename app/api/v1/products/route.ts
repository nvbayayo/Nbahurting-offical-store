import { createClient } from "@/lib/supabase/server";
export async function GET(request:Request) {
  const url=new URL(request.url);const game=url.searchParams.get("game");
  const supabase=await createClient();
  let q=supabase.from("products").select("id,game,name,price_paise,currency,available").eq("available",true).order("sort_order");
  if(game)q=q.eq("game",game);
  const {data,error}=await q;
  if(error)return Response.json({success:false,error:{code:"DATABASE_ERROR",message:"Could not load products"}},{status:500});
  return Response.json({success:true,products:(data??[]).map(p=>({...p,price:p.price_paise}))});
}
