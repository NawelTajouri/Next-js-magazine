"use client";

import { useConsent } from "./ConsentProvider";

export function ManageCookiesButton({ children = "Gérer mes cookies", className = "" }) {
  const { openPreferences } = useConsent();

  return (
    <button type="button" onClick={openPreferences} className={className}>
      {children}
    </button>
  );
}