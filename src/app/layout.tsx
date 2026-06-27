import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. Leen Zreiqat | Graduation Celebration",
  description: "You're invited to celebrate Dr. Leen Zreiqat's graduation as Doctor of Dental Surgery. Join us on August 29, 2026 at 6:30 PM.",
  keywords: ["graduation", "celebration", "dental surgery", "Dr. Leen Zreiqat", "invitation"],
  authors: [{ name: "Leen Zreiqat" }],
  openGraph: {
    title: "Dr. Leen Zreiqat | Graduation Celebration",
    description: "You're invited to celebrate Dr. Leen Zreiqat's graduation as Doctor of Dental Surgery. Join us on August 29, 2026 at 6:30 PM.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Leen Zreiqat | Graduation Celebration",
    description: "You're invited to celebrate Dr. Leen Zreiqat's graduation as Doctor of Dental Surgery.",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}