import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActions } from "@/components/MobileActions";
export const metadata: Metadata = { title: { default:"BrightCare Dental Studio | Confident Smiles Start Here", template:"%s | BrightCare Dental Studio" }, description:"Gentle, modern dental care for the whole family. Book your appointment with BrightCare Dental Studio today." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><Header /><main>{children}</main><Footer /><MobileActions /></body></html>; }
