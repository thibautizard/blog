"use client";
import { cn } from "cn";
import { useScrambledText } from "./use-scrambled-text";

const DEFAULT_INTERVAL_DURATION_IN_MS = 65;

export function ScrambledText({
  children,
  intervalDurationInMs = DEFAULT_INTERVAL_DURATION_IN_MS,
  className,
}: {
  children: React.ReactNode;
  intervalDurationInMs?: number;
  className?: string;
}) {
  const { textRef } = useScrambledText({ intervalDurationInMs });
  return (
    <span className={cn("inline-block text-nowrap", className)} ref={textRef}>
      {children}
    </span>
  );
}
