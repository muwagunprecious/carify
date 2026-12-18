import { NextRequest,NextResponse } from "next/server";
import { joinWaitlist } from "../../../server/waitlist";
import { rateLimit } from "../../../lib/rate-limit";
export async function POST(req:NextRequest){
  const ip=req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const rl=rateLimit(`waitlist:${ip}`);
  if(!rl.allowed) return NextResponse.json({error:"Too many attempts. Please try again shortly."},{status:429,headers:{"Retry-After":String(rl.retryAfter)}});
  try { const result=await joinWaitlist(await req.json()); return result.ok?NextResponse.json(result,{status:201}):NextResponse.json({error:result.message},{status:result.status}); }
  catch { return NextResponse.json({error:"We couldn't save your details just now. Please try again."},{status:503}); }
}
