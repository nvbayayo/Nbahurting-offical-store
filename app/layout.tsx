import type { Metadata } from "next";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "NBAHURTING OFFICIAL | Gaming Store",
  description: "Gaming recharge storefront and order tracking.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteNav />
        {children}
        <footer className="mx-auto max-w-6xl px-5 py-10 text-sm muted">
          © {new Date().getFullYear()} NBAHURTING OFFICIAL. Game top-ups are subject to supplier availability.
        </footer>
      </body>
    </html>
  );
}
