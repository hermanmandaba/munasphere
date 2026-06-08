import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "munas'phere — Agence de Communication & Marketing Digital",
  description:
    "munas'phere, agence de conseil en communication et marketing digital. Stratégie de marque, création de contenu, community management et publicité digitale.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-ink text-snow font-body overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
