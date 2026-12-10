export const CONSENT_COOKIE_NAME = "site_cookie_consent";
export const CONSENT_VERSION = 1;

export const DEFAULT_CONSENT = {
  version: CONSENT_VERSION,
  functional: true,
  statistics: false,
  marketing: false,
  updatedAt: null,
};

export function parseConsentCookie(rawValue) {
  if (!rawValue) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(rawValue));
    if (!parsed || typeof parsed !== "object") return null;
    if (parsed.version !== CONSENT_VERSION) return null;

    return {
      version: CONSENT_VERSION,
      functional: true,
      statistics: Boolean(parsed.statistics),
      marketing: Boolean(parsed.marketing),
      updatedAt: parsed.updatedAt || null,
    };
  } catch {
    return null;
  }
}

export function getClientConsent() {
  if (typeof document === "undefined") return null;
  const cookies = document.cookie ? document.cookie.split("; ") : [];
  const match = cookies.find((row) => row.startsWith(`${CONSENT_COOKIE_NAME}=`));
  if (!match) return null;
  const rawValue = match.split("=").slice(1).join("=");
  return parseConsentCookie(rawValue);
}

export function setClientConsent(preferences) {
  if (typeof document === "undefined") return null;

  const nextConsent = {
    version: CONSENT_VERSION,
    functional: true,
    statistics: Boolean(preferences.statistics),
    marketing: Boolean(preferences.marketing),
    updatedAt: new Date().toISOString(),
  };

  const maxAgeSeconds = 60 * 60 * 24 * 180; // 180 jours
  const isHttps = typeof window !== "undefined" && window.location.protocol === "https:";
  const encoded = encodeURIComponent(JSON.stringify(nextConsent));

  document.cookie = [
    `${CONSENT_COOKIE_NAME}=${encoded}`,
    `Max-Age=${maxAgeSeconds}`,
    "Path=/",
    "SameSite=Lax",
    isHttps ? "Secure" : "",
  ]
    .filter(Boolean)
    .join("; ");

  return nextConsent;
}