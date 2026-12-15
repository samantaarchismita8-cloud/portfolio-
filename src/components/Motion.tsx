"use client";
import { useEffect } from "react";
import { animate, inView } from "motion";
export function Reveals() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stop = inView(
      "[data-reveal]",
      (entry) => {
        if (preference.matches) return;
        animate(
          entry,
          {
            opacity: [0.4, 1],
            transform: ["translateY(25px)", "translateY(0px)"],
          },
          { duration: 0.58, ease: [0.2, 0.75, 0.2, 1] },
        );
      },
      { margin: "0px 0px -4% 0px" },
    );
    return stop;
  }, []);
  return null;
}
