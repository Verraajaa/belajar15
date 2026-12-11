import Navbar from "@/components/Navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Perpustakaan Digital",
  description: "Website perpustakaan digital untuk menjelajahi berbagai koleksi buku.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return(
    <html lang="id">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
};
