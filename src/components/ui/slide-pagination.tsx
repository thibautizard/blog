/** biome-ignore-all lint/performance/noJsxPropsBind: imported component */
"use client";

import { cn } from "cn";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type React from "react";
import { useId, useState } from "react";
import { motionTransitions } from "../../lib/motion-tokens";

export interface SlidePaginationProps {
  className?: string;
  /** Default active page (uncontrolled) */
  defaultPage?: number;
  /** Page change callback */
  onChange?: (page: number) => void;
  /** Currently active page (controlled) */
  page?: number;
  /** Total number of pages */
  pageCount: number;
  /** Show previous / next buttons */
  showControls?: boolean;
  /** Visible sibling count (pages shown around the current one) */
  siblingCount?: number;
}

/**
 * SlidePagination — Active indicator slides between pages rather than
 * instantly switching. The active background uses framer-motion's shared
 * layoutId so the indicator visibly travels from one item to the next.
 *
 * Items collapse/expand via AnimatePresence so the visible set stays
 * focused on the current page and its siblings.
 */
export const SlidePagination: React.FC<SlidePaginationProps> = ({
  pageCount,
  page: controlledPage,
  defaultPage = 1,
  siblingCount = 1,
  onChange,
  showControls = true,
  className,
}) => {
  const [internalPage, setInternalPage] = useState<number>(
    Math.min(Math.max(1, defaultPage), pageCount)
  );
  const isControlled = controlledPage !== undefined;
  const current = isControlled ? controlledPage : internalPage;
  const layoutId = useId();

  const setCurrent = (next: number) => {
    const clamped = Math.min(Math.max(1, next), pageCount);
    if (!isControlled) setInternalPage(clamped);
    onChange?.(clamped);
  };

  // Build the page range with ellipsis.
  const range = (): (number | "…")[] => {
    const totalNumbers = siblingCount * 2 + 5; // siblings + first + last + current + 2 ellipsis
    if (pageCount <= totalNumbers) {
      return Array.from({ length: pageCount }, (_, i) => i + 1);
    }

    const left = Math.max(current - siblingCount, 1);
    const right = Math.min(current + siblingCount, pageCount);

    const showLeftEllipsis = left > 2;
    const showRightEllipsis = right < pageCount - 1;

    const items: (number | "…")[] = [];

    if (!showLeftEllipsis && showRightEllipsis) {
      const leftRange = Array.from(
        { length: 3 + siblingCount * 2 },
        (_, i) => i + 1
      );
      items.push(...leftRange, "…", pageCount);
    } else if (showLeftEllipsis && !showRightEllipsis) {
      const rightRange = Array.from(
        { length: 3 + siblingCount * 2 },
        (_, i) => pageCount - (3 + siblingCount * 2) + i + 1
      );
      items.push(1, "…", ...rightRange);
    } else if (showLeftEllipsis && showRightEllipsis) {
      items.push(
        1,
        "…",
        ...Array.from({ length: siblingCount * 2 + 1 }, (_, i) => left + i),
        "…",
        pageCount
      );
    }

    return items;
  };

  const pages = range();

  return (
    <nav
      aria-label="Pagination"
      className={cn("inline-flex items-center gap-1 select-none", className)}
    >
      {showControls && (
        <button
          aria-label="Previous page"
          className={cn(
            "focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)]",
            current <= 1 &&
              "cursor-not-allowed opacity-30 hover:bg-transparent hover:text-[var(--text-secondary)]"
          )}
          disabled={current <= 1}
          onClick={() => setCurrent(current - 1)}
          type="button"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
      )}

      <ul className="flex items-center gap-1">
        {pages.map((p, idx) => {
          if (p === "…") {
            return (
              <li
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center text-xs text-[var(--text-muted)]"
                key={`ellipsis-${idx}`}
              >
                …
              </li>
            );
          }

          const isActive = p === current;
          return (
            <li key={p}>
              <button
                aria-current={isActive ? "page" : undefined}
                aria-label={`Page ${p}`}
                className={cn(
                  "focus-ring relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-xs font-medium transition-colors",
                  isActive
                    ? "text-[var(--bg)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)]"
                )}
                onClick={() => setCurrent(p)}
                type="button"
              >
                {isActive && (
                  <motion.span
                    className="absolute inset-0 rounded-md border border-[var(--text-primary)] bg-[var(--text-primary)] bg-black shadow-xs"
                    layoutId={`slide-pagination-indicator-${layoutId}`}
                    transition={motionTransitions.springSnappy}
                  />
                )}
                <span className="relative z-10 text-white">{p}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {showControls && (
        <button
          aria-label="Next page"
          className={cn(
            "focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)]",
            current >= pageCount &&
              "cursor-not-allowed opacity-30 hover:bg-transparent hover:text-[var(--text-secondary)]"
          )}
          disabled={current >= pageCount}
          onClick={() => setCurrent(current + 1)}
          type="button"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      )}
    </nav>
  );
};
