
"use client";

import { useState } from "react";

type Consent = {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
};

export function CookieConsent() {
  const [visible, setVisible] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [preferences, setPreferences] = useState<Consent>({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  function saveConsent(consent: Consent) {
    // Temporary behaviour: no localStorage persistence.
    setPreferences(consent);
    setVisible(false);
    setSettingsOpen(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-[590px] sm:bottom-6">
      <div className="overflow-hidden rounded-2xl border border-[#D8D6CC] bg-[#F8F8F3] text-[#183A29] shadow-[0_24px_80px_rgba(0,0,0,0.22)]">

        {/* Top accent */}
        <div className="h-[3px] bg-[#A68B5B]" />

        <div className="p-5 sm:p-7">

          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DCD8CA] bg-[#EAE9DF] text-[#806C43]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3a9 9 0 1 0 9 9c0-.6-.5-1-1.1-1A4.5 4.5 0 0 1 15.5 6.5c0-.6-.4-1.1-1-1.1A9 9 0 0 0 12 3Z" />
                  <circle cx="8" cy="11" r="1" />
                  <circle cx="12" cy="15" r="1" />
                  <circle cx="15" cy="10" r="1" />
                </svg>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#927B4C]">
                  Privacy & preferences
                </p>

                <h2 className="mt-1 text-lg font-semibold tracking-tight sm:text-xl">
                  Your privacy matters.
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={rejectOptional}
              aria-label="Close cookie notice"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#718074] transition hover:bg-[#E8E9E0] hover:text-[#183A29]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="m18 6-12 12M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Description */}
          <p className="mt-4 max-w-[490px] text-[13px] leading-[1.8] text-[#647166]">
            LCFE uses cookies to maintain essential website functionality,
            understand how visitors interact with the exchange and improve
            your browsing experience. You can choose which optional cookies
            to allow.
          </p>

          {/* Preferences */}
          {settingsOpen && (
            <div className="mt-5 divide-y divide-[#E2E2D9] border-y border-[#E2E2D9]">
              <Preference
                title="Essential cookies"
                description="Required for the website to function properly."
                checked
                disabled
                onChange={() => {}}
              />

              <Preference
                title="Analytics cookies"
                description="Help us understand traffic and improve website performance."
                checked={preferences.analytics}
                onChange={(checked) =>
                  setPreferences((current) => ({
                    ...current,
                    analytics: checked,
                  }))
                }
              />

              <Preference
                title="Marketing cookies"
                description="Support relevant communications and marketing activities."
                checked={preferences.marketing}
                onChange={(checked) =>
                  setPreferences((current) => ({
                    ...current,
                    marketing: checked,
                  }))
                }
              />
            </div>
          )}

          {/* Actions */}
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() =>
                saveConsent({
                  necessary: true,
                  analytics: true,
                  marketing: true,
                })
              }
              className="rounded-lg bg-[#173F2B] px-4 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#24583B]"
            >
              Accept all
            </button>

            <button
              type="button"
              onClick={() =>
                saveConsent({
                  necessary: true,
                  analytics: false,
                  marketing: false,
                })
              }
              className="rounded-lg border border-[#CFD4C9] bg-transparent px-4 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#294735] transition hover:border-[#173F2B] hover:bg-[#EDEFE8]"
            >
              Reject optional
            </button>
          </div>

          {/* Footer links */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setSettingsOpen((current) => !current)}
              className="text-xs font-semibold text-[#806C43] underline decoration-[#C7B991] underline-offset-4 transition hover:text-[#173F2B]"
            >
              {settingsOpen ? "Hide preferences" : "Customise cookies"}
            </button>

            {settingsOpen && (
              <button
                type="button"
                onClick={() => saveConsent(preferences)}
                className="text-xs font-semibold text-[#173F2B] transition hover:text-[#806C43]"
              >
                Save preferences
              </button>
            )}

            <a
              href="/privacy-policy"
              className="text-xs text-[#788277] transition hover:text-[#173F2B]"
            >
              Privacy policy
            </a>
          </div>
        </div>

        {/* Bottom identification */}
        <div className="flex items-center justify-between border-t border-[#E2E2D9] bg-[#F0F0E9] px-5 py-3 sm:px-7">
          <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#7D897D]">
            Lagos Commodities & Futures Exchange
          </span>
          <span className="text-[9px] font-semibold tracking-wider text-[#A18B5E]">
            LCFE
          </span>
        </div>
      </div>
    </div>
  );
}

function rejectOptional() {
  // Temporary close behaviour.
}

function Preference({
  title,
  description,
  checked,
  disabled,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-4">
      <span>
        <span className="block text-[13px] font-semibold text-[#294735]">
          {title}
        </span>
        <span className="mt-1 block text-xs leading-5 text-[#788277]">
          {description}
        </span>
      </span>

      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4 shrink-0 cursor-pointer accent-[#173F2B] disabled:cursor-not-allowed"
      />
    </label>
  );
}
