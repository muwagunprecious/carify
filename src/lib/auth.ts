import { SignJWT,jwtVerify } from "jose";
import { cookies } from "next/headers";
const key=()=>{const v=process.env.SESSION_SECRET;if(!v||v.length<32)throw new Error("SESSION_SECRET must contain at least 32 characters");return new TextEncoder().encode(v)};
export async function createSession(email:string){return new SignJWT({role:"admin",email}).setProtectedHeader({alg:"HS256"}).setIssuedAt().setExpirationTime("8h").sign(key())}
export async function isAdmin(){try{const c=await cookies(),t=c.get("carify_admin")?.value;if(!t)return false;const {payload}=await jwtVerify(t,key());return payload.role==="admin"&&payload.email===process.env.ADMIN_EMAIL}catch{return false}}
