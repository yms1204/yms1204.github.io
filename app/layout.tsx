import type React from "react";
import type { Metadata } from "next";
import { Rethink_Sans } from "next/font/google";
import "../styles/globals.css";

const rethinkSans = Rethink_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rethink-sans",
});

export const metadata: Metadata = {
  title: "Yumin Song",
  description: "Yumin Homepage",
  icons: {
    icon: "/img/favicon.png",
    shortcut: "/img/favicon.png",
    apple: "/img/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={rethinkSans.variable}>
      <body className="font-sans" suppressHydrationWarning={true}>{children}</body>
    </html>
  );
}
