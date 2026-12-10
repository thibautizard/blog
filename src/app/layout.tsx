import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import {
  Anonymous_Pro,
  Gluten,
  Space_Grotesk,
  Swanky_and_Moo_Moo,
} from "next/font/google";
import { TailwindLandmark } from "src/components/tailwind-landmark";
import { site } from "src/lib/site";
import { cn } from "src/lib/utils";
import { Footer } from "../components/footer";
import { Header } from "../components/header";
import "./global.css";

export default function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props;
  return (
    <Html>
      <Body>
        <Header />
        <Main>{children}</Main>
        <FullScreenSeparator />
        <Footer />
        <Helpers />
        <Analytics />
      </Body>
    </Html>
  );
}

// 📦 ============================
const LANG = "fr";

function Html({ children }: { children: React.ReactNode }) {
  return (
    <html
      className={cn(fonts, "overflow-x-clip")}
      data-scroll-behavior="smooth"
      lang={LANG}
    >
      {children}
    </html>
  );
}

// 📦 ============================
function Body({ children }: { children: React.ReactNode }) {
  return (
    <body
      className={cn(
        "mx-auto min-h-screen",
        "w-[90vw] max-w-[72ch]",
        "flex flex-col gap-y-12 sm:gap-y-18",
        "py-4 sm:py-8"
      )}
    >
      {children}
    </body>
  );
}

// 📦 ============================
function Main({ children }: { children: React.ReactNode }) {
  return <main className="grow">{children}</main>;
}

// ― ============================
function FullScreenSeparator() {
  return (
    <div className="relative left-1/2 h-px w-screen -translate-x-1/2 bg-gray-100" />
  );
}

// 🔠 ============================
export const metadata: Metadata = {
  alternates: {
    types: {
      "application/rss+xml": [{ title: site.title, url: "/feed.xml" }],
    },
  },
  description: site.description,
  metadataBase: new URL(site.url),
  title: site.title,
};

// 🔧 ============================
function Helpers() {
  return <TailwindLandmark />;
}

// 🖊️ ============================
const swankyAndMooMoo = Swanky_and_Moo_Moo({
  adjustFontFallback: false, // Next.js has no metrics for this font
  fallback: ["cursive"],
  style: "normal",
  subsets: ["latin"],
  variable: "--font-swanky-and-moo-moo",
  weight: "400",
});

const gluten = Gluten({
  style: "normal",
  subsets: ["latin"],
  variable: "--font-gluten",
  weight: ["400", "500"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: "variable",
});

const anonymousPro = Anonymous_Pro({
  subsets: ["latin"],
  variable: "--font-anonymous-pro",
  weight: ["400", "700"],
});

const fonts = `${anonymousPro.variable} ${spaceGrotesk.variable} ${gluten.variable} ${swankyAndMooMoo.variable}`;
