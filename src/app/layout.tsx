import type { Metadata } from "next";
import "../../styles/global.css";

export const metadata: Metadata = {
  title: "RealVibe AI — Premium Motion Graphics",
  description:
    "Generate premium 9:16 motion graphics reels from script lines using Remotion.",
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
