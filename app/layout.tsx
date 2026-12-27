import type { Metadata } from "next";
import { cookies } from "next/headers";
import localFont from "next/font/local";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import AnnouncementBar from "@/components/AnnouncementBar";
import CookieConsent from "@/components/CookieConsent";

const assistant = localFont({ src: [
  {
    path: "../public/workspace/assets/Assistant-Regular-DVxZuzxb.woff2",
    weight: "400",
    style: "normal"
  },
  {
    path: "../public/workspace/assets/Assistant-Medium-DrcxCXg3.woff2",
    weight: "500",
    style: "normal"
  },
  {
    path: "../public/workspace/assets/Assistant-SemiBold-SCI4bEL9.woff2",
    weight: "600",
    style: "normal"
  },
  {
    path: "../public/workspace/assets/Assistant-Bold-gm-uSS1B.woff2",
    weight: "700",
    style: "normal"
  }
], variable: "--font-quoril", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.quoril.in"),
  title: "Quoril — The productivity OS for deep work",
  description:
    "Quoril unifies tasks, focus tracking, app analytics, and digital wellbeing into one offline-first desktop command center. Join the waitlist.",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.ico",
    apple: "/icon.png",
  },
  keywords: [
    "productivity",
    "focus timer",
    "kanban",
    "deep work",
    "time tracking",
    "screen time",
    "pomodoro",
  ],
  openGraph: {
    title: "Quoril — The productivity OS for deep work",
    description:
      "Tasks, focus, analytics & digital wellbeing in one native desktop app. Join the waitlist.",
    type: "website",
    siteName: "Quoril",
  },
  twitter: {
    card: "summary_large_image",
    title: "Quoril — The productivity OS for deep work",
    description:
      "Tasks, focus, analytics & digital wellbeing in one native desktop app.",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Admin panel is served at a secret slug rewritten to /admin; the
  // middleware marks it with the `qadmin` cookie so we can strip the
  // public chrome here on the server (no hydration flash).
  const isAdmin = (await cookies()).get("qadmin")?.value === "1";

  return (
    <html
      lang="en"
      className={`${assistant.variable}`}
    >
      <body className="font-sans antialiased">
        <AnnouncementBar />
        <SiteChrome isAdmin={isAdmin}>{children}</SiteChrome>
        <CookieConsent />
      </body>
    </html>
  );
}
