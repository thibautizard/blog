"use client";
import { cn } from "cn";
import { useEffect, useRef } from "react";

const ALPHABET = "abcdefghijklmnopqrstuvwxyz!@#$%&*?";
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
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const text = textRef.current;
    if (!text) return;

    let intervalId: ReturnType<typeof setInterval> | undefined;

    const onHover = () => {
      // Lock: ignore hovers while an animation is running
      if (intervalId !== undefined) return;

      const originalText = text.textContent;
      text.style.width = `${text.offsetWidth}px`;
      text.textContent = "";
      let iterationCount = 0;

      intervalId = setInterval(() => {
        text.textContent = originalText.slice(0, iterationCount + 1);
        iterationCount += 1;

        const initialLength = text.textContent.length;

        while (
          text.textContent.length <
          Math.min(initialLength + 3, originalText.length)
        ) {
          const randomIndex = Math.floor(Math.random() * ALPHABET.length);
          text.textContent += ALPHABET.slice(randomIndex, randomIndex + 1);
        }

        if (iterationCount === originalText.length) {
          clearInterval(intervalId);
          intervalId = undefined;
        }
      }, intervalDurationInMs);
    };

    text.addEventListener("mouseenter", onHover);
    return () => {
      text.removeEventListener("mouseenter", onHover);
      clearInterval(intervalId);
    };
  }, []);

  return (
    <span className={cn("inline-block text-nowrap", className)} ref={textRef}>
      {children}
    </span>
  );
}
