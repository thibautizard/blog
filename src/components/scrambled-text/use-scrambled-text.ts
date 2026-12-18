import { useEffect, useRef } from "react";

const ALPHABET = "abcdefghijklmnopqrstuvwxyz!@#$%&*?";
const DEFAULT_INTERVAL_DURATION_IN_MS = 65;

const WHITE_CHARACTER_REGEX = /\s+/u;

export function useScrambledText({
  intervalDurationInMs = DEFAULT_INTERVAL_DURATION_IN_MS,
}: {
  intervalDurationInMs?: number;
}) {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const text = textRef.current;
    if (!text) return;

    let intervalId: ReturnType<typeof setInterval> | undefined;

    const onHover = () => {
      if (intervalId !== undefined) return;

      const originalText = text.textContent;
      text.style.width = `${text.offsetWidth}px`;
      text.textContent = "";
      let iterationCount = 0;

      const tick = () => {
        text.textContent = originalText.slice(0, iterationCount);
        iterationCount += 1;

        const initialLength = text.textContent.length;

        while (
          text.textContent.length <
          Math.min(initialLength + 3, originalText.length)
        ) {
          const initialSymbolToReplace = originalText.slice(
            text.textContent.length,
            text.textContent.length + 1
          );
          if (WHITE_CHARACTER_REGEX.test(initialSymbolToReplace)) {
            text.textContent += initialSymbolToReplace;
          } else {
            const randomIndex = Math.floor(Math.random() * ALPHABET.length);
            const randomSymbol = ALPHABET.slice(randomIndex, randomIndex + 1);
            text.textContent += randomSymbol;
          }
        }

        if (iterationCount === originalText.length + 1) {
          clearInterval(intervalId);
          intervalId = undefined;
        }
      };

      intervalId = setInterval(tick, intervalDurationInMs);
      tick();
    };

    text.addEventListener("mouseenter", onHover);
    return () => {
      text.removeEventListener("mouseenter", onHover);
      clearInterval(intervalId);
    };
  }, []);

  return { textRef };
}
