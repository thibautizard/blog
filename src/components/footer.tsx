import { cn } from "cn";
import Image from "next/image";
import shiba from "public/assets/shiba.svg";

export function Footer() {
  return (
    <Container>
      <Presentation />
      <Separator />
      <Copyright />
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
    <div>
      <div className="max-w-[35ch] space-y-2">
        <a className="flex items-center gap-x-2.5" href="/">
          <ShibaLogo />
          <h3 className="text-2xl">French Dev</h3>
        </a>
        <p className="text-muted-foreground">
          Blog technique de Thibaut Izard, développeur fullstack
        </p>
      </div>
    </div>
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

// ©️
function Copyright() {
  const year = new Date().getFullYear();
  return (
    <div className="text-muted-foreground flex items-center justify-between font-mono text-sm">
      <span>© {year} FrenchDev</span>
      <RssLink />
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
