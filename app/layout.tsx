import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "henry-invoice — Simple invoicing for freelancers",
  description: "Create professional invoices, share public view links, collect Stripe payments, and export PDFs. Starting at $9/mo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
