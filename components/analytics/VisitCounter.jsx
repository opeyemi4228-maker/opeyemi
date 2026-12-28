"use client";

// Tells /api/visit which page was opened, once per page. No cookie, no
// identifier, nothing third party. sendBeacon runs in the background after
// the page is up, so it never slows a visitor down.

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Module scope: true until the first page of this load has been counted.
let first = true;
let last = null;

function optedOut() {
  if (navigator.webdriver || navigator.globalPrivacyControl || navigator.doNotTrack === "1") return true;
  try {
    return localStorage.getItem("oto-owner") === "1";
  } catch {
    return false;
  }
}

export default function VisitCounter() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === last) return;
    last = pathname;
    const visit = { path: pathname };
    if (first) {
      visit.first = true;
      visit.referrer = document.referrer;
      visit.utm = new URLSearchParams(window.location.search).get("utm_source") ?? "";
    }
    first = false;
    if (optedOut()) return;
    navigator.sendBeacon?.("/api/visit", JSON.stringify(visit));
  }, [pathname]);

  return null;
}
