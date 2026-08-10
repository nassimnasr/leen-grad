import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. Leen Zraiqat | Graduation Celebration",
  description: "You're invited to celebrate Dr. Leen Zraiqat's graduation as Doctor of Dental Surgery. Join us on August 29, 2026 at 7:00 PM.",
  keywords: ["graduation", "celebration", "dental surgery", "Dr. Leen Zraiqat", "invitation"],
  authors: [{ name: "Leen Zraiqat" }],
  openGraph: {
    title: "Dr. Leen Zraiqat | Graduation Celebration",
    description: "You're invited to celebrate Dr. Leen Zraiqat's graduation as Doctor of Dental Surgery. Join us on August 29, 2026 at 7:00 PM.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Leen Zraiqat | Graduation Celebration",
    description: "You're invited to celebrate Dr. Leen Zraiqat's graduation as Doctor of Dental Surgery.",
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