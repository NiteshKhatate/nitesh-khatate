import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nitesh Khatate | Senior Fullstack Developer",
  description: "The selected work, experience, and toolkit of Nitesh Nitin Khatate, Senior Fullstack Developer.",
  openGraph: {
    title: "Nitesh Khatate | Senior Fullstack Developer",
    description: "The selected work, experience, and toolkit of Nitesh Nitin Khatate.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en"><body>{children}</body></html>
  );
}
