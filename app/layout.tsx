import "@fontsource-variable/manrope";
import "./globals.css";
import type { Metadata } from "next";
const title = "Charmil Sheladiya | WordPress & Shopify Developer";
const description = "WordPress, WooCommerce and Shopify developer with 1.5+ years of experience on live eCommerce and business websites.";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
