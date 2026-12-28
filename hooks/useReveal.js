"use client";

// Entrances on scroll, without an animation library. One shared observer
// watches every element that asks; the movement itself is CSS (see "Reveal"
// in globals.css).
//
// The rule that keeps the site fast: content is VISIBLE in the server HTML.
// Only once scripts are running is an element that is still below the screen
// put into its waiting state, so nothing a visitor is looking at ever waits
// for JavaScript, and with no JavaScript everything simply shows.

import { useEffect, useRef } from "react";

let observer;

function onChange(entries) {
  for (const { target, isIntersecting, boundingClientRect } of entries) {
    if (isIntersecting) {
      // Already on screen when first seen: leave it exactly as it is.
      if (target.dataset.reveal === "wait") target.dataset.reveal = "in";
      observer.unobserve(target);
    } else if (boundingClientRect.top > 0) {
      target.dataset.reveal = "wait";
    } else {
      // Already scrolled past.
      delete target.dataset.reveal;
      observer.unobserve(target);
    }
  }
}

export function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    observer ??= new IntersectionObserver(onChange, { rootMargin: "0px 0px -6% 0px" });
    observer.observe(el);
    return () => observer.unobserve(el);
  }, []);

  return ref;
}
