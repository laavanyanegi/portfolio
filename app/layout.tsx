import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Pixelify_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import RoomLoader from "@/components/canvas/RoomLoader";
import RoomSlot from "@/components/canvas/RoomSlot";
import Chrome from "@/components/ui/Chrome";
import IdCardOverlay from "@/components/ui/IdCardOverlay";
import PaintWarmUp from "@/components/ui/PaintWarmUp";
import ThemeInit from "@/components/ui/ThemeInit";
import { visibleProjects } from "@/content/projects";
import { site } from "@/content/site";

const pixel = Pixelify_Sans({ variable: "--font-pixel", subsets: ["latin"] });
const body = Inter({ variable: "--font-body", subsets: ["latin"] });
const mono = IBM_Plex_Mono({ variable: "--font-plex", subsets: ["latin"], weight: ["400", "500"] });

// each page adds its own title, description and address; the share image is app/opengraph-image.jpg
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image", creator: site.twitter },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${pixel.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="data-theme"
          themes={["day", "night"]}
          defaultTheme="day"
          enableSystem={false}
          storageKey="theme"
        >
          <ThemeInit />
          <RoomSlot />
          <RoomLoader />
          <Chrome />
          <main id="main">{children}</main>
          <IdCardOverlay />
          <PaintWarmUp picture={visibleProjects.find((p) => p.thumbnail)?.thumbnail} />
        </ThemeProvider>
        {/* Vercel Web Analytics (page views only, no cookies). Speed Insights is left off to stay within the free plan. */}
        <Analytics />
      </body>
    </html>
  );
}
