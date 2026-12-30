import { createClient } from "@/lib/supabase/server";
export async function GET() {
  const supabase=await createClient();
  const {data,error}=await supabase.from("games").select("slug,name,enabled").eq("enabled",true).order("name");
  if(error)return Response.json({success:false,error:{code:"DATABASE_ERROR",message:"Could not load games"}},{status:500});
  return Response.json({success:true,games:data});
}
  
