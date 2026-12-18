import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Sticko — Studio Stiker WhatsApp Gratis untuk Android",
  description:
    "Buat, kurasi, dan sinkronkan stiker WhatsApp statis, animasi GIF, audio MP4, hingga teks Brat 1:1 dalam satu aplikasi Android gratis buatan pkri.",
  icons: {
    icon: [{ url: "/brand/sticko-v2-mark.png", type: "image/png" }],
    shortcut: [{ url: "/brand/sticko-v2-mark.png", type: "image/png" }],
    apple: [{ url: "/brand/sticko-v2-mark.png", type: "image/png" }],
  },
  openGraph: {
    title: "Sticko — Studio Stiker WhatsApp untuk Android",
    description:
      "4 format stiker (Statis, Animasi, Audio, Brat), paket kurasi developer, 16 kategori bawaan, Backup ZIP lokal, dan 1-ketuk sinkron ke WhatsApp.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/brand/sticko-v2.png",
        width: 1024,
        height: 1024,
        alt: "Ikon aplikasi Sticko",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${bricolage.variable} ${plusJakartaSans.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#FFFFFF] font-sans text-[#09090B] selection:bg-[#C8F900] selection:text-[#09090B]">
        {children}
      </body>
    </html>
  );
}
