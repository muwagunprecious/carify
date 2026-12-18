import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"Carify — Know Its Story",description:"Discover verified cars, explore available vehicle history, and hire independent inspectors before you buy.",metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000")};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
