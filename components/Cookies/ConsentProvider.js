"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

const COOKIE_NAME = "site_cookie_consent";
const CONSENT_VERSION = 1;

const ConsentContext = createContext(null);

function readConsent() {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${COOKIE_NAME}=`));
  if (!match) return null;

  try {
    const parsed = JSON.parse(decodeURIComponent(match.split("=").slice(1).join("=")));
    if (!parsed || parsed.version !== CONSENT_VERSION) return null;
    return {
      version: CONSENT_VERSION,
      functional: true,
      statistics: Boolean(parsed.statistics),
      marketing: Boolean(parsed.marketing),
    };
  } catch {
    return null;
  }
}

function writeConsent(prefs) {
  if (typeof document === "undefined") return null;
  const next = {
    version: CONSENT_VERSION,
    functional: true,
    statistics: Boolean(prefs.statistics),
    marketing: Boolean(prefs.marketing),
  };
  const maxAge = 60 * 60 * 24 * 180;
  const isHttps = typeof window !== "undefined" && window.location.protocol === "https:";

  document.cookie = [
    `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(next))}`,
    `Max-Age=${maxAge}`,
    "Path=/",
    "SameSite=Lax",
    isHttps ? "Secure" : "",
  ]
    .filter(Boolean)
    .join("; ");

  return next;
}

function syncGtagConsent(consent) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("consent", "update", {
    analytics_storage: consent.statistics ? "granted" : "denied",
    ad_storage: consent.marketing ? "granted" : "denied",
    ad_user_data: consent.marketing ? "granted" : "denied",
    ad_personalization: consent.marketing ? "granted" : "denied",
  });
}

export function ConsentProvider({ children }) {
  const [consent, setConsent] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const saved = readConsent();
    setConsent(saved);
    setIsReady(true);
    if (saved) syncGtagConsent(saved);
  }, []);

  const applyConsent = useCallback((prefs) => {
    const saved = writeConsent(prefs);
    setConsent(saved);
    setIsModalOpen(false);
    syncGtagConsent(saved);
  }, []);

  const acceptAll = useCallback(
    () => applyConsent({ functional: true, statistics: true, marketing: true }),
    [applyConsent]
  );

  const rejectAll = useCallback(
    () => applyConsent({ functional: true, statistics: false, marketing: false }),
    [applyConsent]
  );

  const savePreferences = useCallback(
    (prefs) => applyConsent(prefs),
    [applyConsent]
  );

  const openPreferences = useCallback(() => setIsModalOpen(true), []);
  const closePreferences = useCallback(() => setIsModalOpen(false), []);

  return (
    <ConsentContext.Provider
      value={{
        consent,
        isReady,
        hasSavedConsent: isReady && Boolean(consent),
        isModalOpen,
        acceptAll,
        rejectAll,
        savePreferences,
        openPreferences,
        closePreferences,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error("useConsent doit être utilisé dans ConsentProvider");
  }
  return ctx;
}