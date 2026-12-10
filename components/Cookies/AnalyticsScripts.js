"use client";

import Script from "next/script";
import { useConsent } from "./ConsentProvider";

export function AnalyticsScripts({ gaMeasurementId }) {
  const { consent, isReady } = useConsent();

  if (!isReady) return null;

  const canLoadStatistics = Boolean(consent?.statistics && gaMeasurementId);
  const canLoadMarketing = Boolean(consent?.marketing);

  return (
    <>
      {canLoadStatistics && (
        <>
          <Script
            id="ga4-script"
            src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaMeasurementId}');
            `}
          </Script>
        </>
      )}

      {canLoadMarketing && (
        <Script id="marketing-script" strategy="afterInteractive">
          {`
            // Script marketing chargé uniquement après consentement
          `}
        </Script>
      )}
    </>
  );
}