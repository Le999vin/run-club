import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans, DM_Mono } from "next/font/google";
import "@/styles/globals.css";
import { SmoothScroll } from "@/app/components/SmoothScroll";
import { Nav } from "@/app/components/Nav";
import { Footer } from "@/app/components/Footer";
import { JoinModalProvider } from "@/app/components/JoinModal";

/* ─── FONTS ─────────────────────────────────────────────────── */
const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-editorial",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const dmMono = DM_Mono({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-mono-custom",
  display: "swap",
});

/* ─── METADATA ───────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: "PACE — Running Club",
  description: "We run. We endure. We belong to the road.",
  openGraph: {
    title: "PACE — Running Club",
    description: "We run. We endure. We belong to the road.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body>
        <JoinModalProvider>
          <SmoothScroll>
            <Nav />
            <main style={{ paddingTop: "64px" }}>{children}</main>
            <Footer />
          </SmoothScroll>
        </JoinModalProvider>
      </body>
    </html>
  );
}
