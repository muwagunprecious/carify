import { prisma } from "../lib/prisma";
import { waitlistSchema } from "../lib/validation";
import { Prisma } from "@prisma/client";
export async function joinWaitlist(input:unknown) {
  const parsed=waitlistSchema.safeParse(input);
  if(!parsed.success) return {ok:false as const,status:400,message:parsed.error.issues[0]?.message ?? "Please check your details."};
  const d=parsed.data;
  const referenceCode=`CAR-${crypto.randomUUID().slice(0,6).toUpperCase()}`;
  try {
    const record=await prisma.waitlist.create({data:{referenceCode,fullName:d.full_name,email:d.email,phone:d.phone||null,userType:({"Car Buyer":"BUYER","Car Dealer":"DEALER","Vehicle Inspector":"INSPECTOR","Car Enthusiast":"ENTHUSIAST","Other":"OTHER"} as const)[d.user_type],primaryInterest:d.primary_interest,city:d.city||null,state:d.state||null,country:d.country,consent:true,consentTimestamp:new Date(),activities:{create:{activityType:"signup"}}},select:{referenceCode:true}});
    return {ok:true as const,reference:record.referenceCode};
  } catch(e) {
    if(e instanceof Prisma.PrismaClientKnownRequestError && e.code==="P2002") return {ok:false as const,status:409,message:"That email is already on the waitlist. Thanks for your interest!"};
    throw e;
  }
}
