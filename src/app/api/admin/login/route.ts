import {NextRequest,NextResponse} from "next/server";
import bcrypt from "bcryptjs";
import {createSession} from "../../../../lib/auth";
import {rateLimit} from "../../../../lib/rate-limit";
export async function POST(req:NextRequest){
 const ip=req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()??"unknown";const rl=rateLimit(`admin:${ip}`,5,15*60_000);if(!rl.allowed)return NextResponse.json({error:"Too many login attempts. Try again later."},{status:429});
 try{const {email,password}=await req.json();const stored=process.env.ADMIN_PASSWORD_HASH;if(!stored||!process.env.ADMIN_EMAIL)return NextResponse.json({error:"Admin access is not configured."},{status:503});const valid=typeof email==="string"&&typeof password==="string"&&email.toLowerCase()===process.env.ADMIN_EMAIL.toLowerCase()&&await bcrypt.compare(password,stored);if(!valid)return NextResponse.json({error:"Email or password is incorrect."},{status:401});const token=await createSession(process.env.ADMIN_EMAIL);const res=NextResponse.json({ok:true});res.cookies.set("carify_admin",token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/",maxAge:8*60*60});return res}catch{return NextResponse.json({error:"Unable to sign in."},{status:400})}
}
