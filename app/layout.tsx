import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MIKO — Отбасыға арналған жайлы мекен",
  description:
    "MIKO — семейное кафе в Астане. 6 локаций. Завтраки, обеды, ужины, детское меню.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${dmSans.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
