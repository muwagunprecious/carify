import { z } from "zod";
export const waitlistSchema = z.object({
  full_name: z.string().trim().min(2).max(150),
  email: z.string().trim().email().max(255).transform(v => v.toLowerCase()),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  user_type: z.enum(["Car Buyer","Car Dealer","Vehicle Inspector","Car Enthusiast","Other"]),
  primary_interest: z.enum(["Find Verified Cars","Check Car History","Hire a Car Inspector","List Cars as a Dealer","Become a Carify Inspector","General Updates"]),
  city: z.string().trim().max(100).optional(), state: z.string().trim().max(100).optional(),
  country: z.string().trim().min(2).max(100).default("Nigeria"), consent: z.literal(true),
  website: z.string().max(0).optional()
}).superRefine((v, ctx) => { if (v.phone && !/^\+?[0-9 ()-]{7,30}$/.test(v.phone)) ctx.addIssue({code:"custom",path:["phone"],message:"Enter a valid phone number."}); });
