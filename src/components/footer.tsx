import { cn } from "cn";
import Image from "next/image";
import Script from "next/script";
import shiba from "public/assets/shiba.svg";
import { ScrambledText } from "./scrambled-text";
export function Footer() {
  return (
    <Container>
      <Presentation />
      <Separator />
      <LastRow />
    </Container>
  );
}

// 📦
function Container({ children }: { children: React.ReactNode }) {
  return <div className={cn("space-y-6")}>{children}</div>;
}

// 👨‍🦰
function Presentation() {
  return (
    <div className="flex flex-wrap items-start justify-between gap-6">
      <div className="max-w-[35ch] space-y-2">
        <a className="flex items-center gap-x-2.5" href="/">
          <ShibaLogo />
          <h3 className="text-2xl">
            <ScrambledText className="capitalize">French Dev</ScrambledText>
          </h3>
        </a>
        <p className="text-muted-foreground leading-tight">
          ~ Blog technique de Thibaut Izard, développeur en voie de remplacement
          et colocataire de 2 shibas <span className="text-xs">🐕🐕</span>
        </p>
      </div>
    </div>
  );
}

// ⭐ https://developers.google.com/search/docs/appearance/favorites
function GoogleFavoritesButton() {
  return (
    <>
      <Script
        src="https://news.google.com/swg/js/v1/publisher.js"
        strategy="afterInteractive"
      />
      <div className="zoom-[0.85]">
        <div data-lang="fr" google-favorites-btn="" />
      </div>
    </>
  );
}

// 🐕
function ShibaLogo() {
  return <Image alt="" className="-mt-1.5" preload src={shiba} width={40} />;
}

// ―
function Separator() {
  return <div className="h-px bg-gray-100" />;
}

// 📦⬇️
function LastRow() {
  return (
    <div className="text-muted-foreground flex items-baseline justify-between font-mono text-sm">
      <div>
        <Copyright />
      </div>
      <div className="flex items-center gap-x-4">
        <RssLink />
        <GoogleFavoritesButton />
      </div>
    </div>
  );
}

// ©️
function Copyright() {
  const year = new Date().getFullYear();
  return (
    <div className="flex items-center justify-between capitalize">
      <ScrambledText>© {year} French Dev</ScrambledText>
    </div>
  );
}

// 📡
function RssLink() {
  return (
    <a
      className="hover:text-foreground transition-colors hover:font-bold"
      href="/feed.xml"
      type="application/rss+xml"
    >
      RSS
    </a>
  );
}
