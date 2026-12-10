import Image from "next/image";
import Link from "next/link";
import shiba from "public/assets/shiba.svg";

export function Header() {
  return (
    <Container>
      <LogoLink />
      <Contact />
    </Container>
  );
}

function Container({ children }: { children: React.ReactNode }) {
  return <div className={"flex items-center justify-between"}>{children}</div>;
}

// 🔗 ===========================
function Contact() {
  return (
    <Link className="font-medium underline underline-offset-2" href="/contact">
      Contact
    </Link>
  );
}

// 🐕🆎 ===========================
function LogoLink() {
  return (
    <Link className="flex items-center gap-x-4 select-none" href="/posts">
      <ShibaLogo />
      <FrenchDev />
    </Link>
  );
}

// 🐕
function ShibaLogo() {
  return <Image alt="" preload src={shiba} width={50} />;
}

// 🆎
function FrenchDev() {
  return (
    <h1 className="flex items-center gap-3 text-4xl uppercase select-none">
      frenchdev
    </h1>
  );
}
