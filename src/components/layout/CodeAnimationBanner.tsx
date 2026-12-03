"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

const STORAGE_KEY = "animate-code:hide-code-animation-banner";
const HREF =
  "https://www.manyaitools.com/ai/code-animation?utm_source=animate-code&utm_medium=banner&utm_campaign=cross-promo";

/**
 * Slim, dismissible pointer to Code Animation on Many AI Tools.
 * Dismissal is stored locally; the banner stays gone on later visits.
 */
export function CodeAnimationBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) !== "1") setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* private mode */
    }
  };

  if (!visible) return null;

  return (
    <div className="flex shrink-0 items-center gap-3 border-b border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 sm:px-4">
      <span className="inline-flex shrink-0 items-center rounded-full bg-blue-600 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
        New
      </span>
      <p className="min-w-0 flex-1 leading-snug">
        <a
          href={HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-gray-800 underline-offset-2 hover:text-blue-700 hover:underline"
        >
          Code Animation on Many AI Tools
        </a>
        <span className="text-gray-600">
          : turn code into MP4 videos, free
        </span>
      </p>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss banner"
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
