"use client";
import Link from "next/link";
import { ScrambledText } from "./scrambled-text";

export function ContactLink() {
  return (
    <Link href="/contact">
      <ScrambledText
        className="text-left font-medium underline underline-offset-2 first-letter:uppercase"
        intervalDurationInMs={75}
      >
        Contact
      </ScrambledText>
    </Link>
  );
}
