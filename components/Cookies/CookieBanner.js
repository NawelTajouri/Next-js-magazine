"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useConsent } from "./ConsentProvider";

export function CookieBanner() {
  const {
    consent,
    isReady,
    hasSavedConsent,
    isModalOpen,
    acceptAll,
    rejectAll,
    savePreferences,
    openPreferences,
    closePreferences,
  } = useConsent();

  const [statistics, setStatistics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    setStatistics(Boolean(consent?.statistics));
    setMarketing(Boolean(consent?.marketing));
  }, [consent, isModalOpen]);

  if (!isReady) return null;

  const showBanner = !hasSavedConsent && !isModalOpen;

  return (
    <>
      {showBanner && (
        <div
          role="dialog"
          aria-label="Gestion des cookies"
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-3xl rounded-lg border bg-white p-5 shadow-lg"
        >
          <p className="text-sm text-gray-800">
            Nous utilisons des cookies nécessaires et, avec votre accord, des cookies statistiques et
            marketing. Voir la{" "}
            <Link href="/politique-gestion-cookies" className="underline">
              Politique gestion cookies
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={acceptAll}
              className="rounded bg-black px-4 py-2 text-sm text-white"
            >
              Tout accepter
            </button>
            <button
              type="button"
              onClick={rejectAll}
              className="rounded border px-4 py-2 text-sm text-gray-800"
            >
              Tout refuser
            </button>
            <button
              type="button"
              onClick={openPreferences}
              className="rounded border px-4 py-2 text-sm text-gray-800"
            >
              Personnaliser
            </button>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Préférences des cookies"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
            <h2 className="text-lg font-semibold">Préférences des cookies</h2>

            <div className="mt-4 space-y-4 text-sm">
              <div className="flex items-start justify-between gap-4 border-b pb-3">
                <div>
                  <p className="font-medium">Cookies fonctionnels</p>
                  <p className="text-gray-600">Toujours actifs.</p>
                </div>
                <input type="checkbox" checked disabled aria-label="Cookies fonctionnels" />
              </div>

              <label className="flex items-start justify-between gap-4 border-b pb-3">
                <div>
                  <p className="font-medium">Statistiques</p>
                  <p className="text-gray-600">Mesure d&apos;audience.</p>
                </div>
                <input
                  type="checkbox"
                  checked={statistics}
                  onChange={(e) => setStatistics(e.target.checked)}
                />
              </label>

              <label className="flex items-start justify-between gap-4 pb-2">
                <div>
                  <p className="font-medium">Marketing</p>
                  <p className="text-gray-600">Publicité et suivi tiers.</p>
                </div>
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={rejectAll}
                className="rounded border px-3 py-2 text-sm"
              >
                Tout refuser
              </button>
              <button
                type="button"
                onClick={() => savePreferences({ functional: true, statistics, marketing })}
                className="rounded bg-black px-4 py-2 text-sm text-white"
              >
                Enregistrer
              </button>
              <button
                type="button"
                onClick={closePreferences}
                className="rounded border px-3 py-2 text-sm"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}