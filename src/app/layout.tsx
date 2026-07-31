import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daniel Tossou — Product Designer who ships",
  description:
    "Product Designer with 3+ years designing B2B & B2C products across fintech-adjacent, healthtech, and telecom.",
  metadataBase: new URL("https://danieltossou-portfolio.vercel.app"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}