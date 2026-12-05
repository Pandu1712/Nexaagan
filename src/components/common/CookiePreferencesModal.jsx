import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, Cookie, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const STORAGE_KEY = 'nexaagen_cookie_preferences';

const defaultPreferences = {
  necessary: true,
  analytics: true,
  functional: true,
};

export default function CookiePreferencesModal({ isOpen, onClose }) {
  const [prefs, setPrefs] = useState(defaultPreferences);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setPrefs({
          necessary: true,
          analytics: Boolean(parsed.analytics),
          functional: Boolean(parsed.functional),
        });
      }
    } catch {
      // Ignore storage read errors
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const persistAndClose = (nextPrefs) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...nextPrefs, updatedAt: new Date().toISOString() })
      );
    } catch {
      // Ignore storage write errors
    }
    setPrefs(nextPrefs);
    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 550);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#240046]/65 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-preferences-title"
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-[#FDF8EC] border border-[#D4AF37]/60 shadow-2xl overflow-hidden text-[#2E1047]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#3B0764] text-[#FDF8EC] px-6 py-4 flex items-center justify-between border-b border-[#D4AF37]/40">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#F3E2B8] to-[#D4AF37] text-[#240046] flex items-center justify-center shadow-sm">
              <Cookie className="w-4 h-4" />
            </div>
            <div>
              <h3 id="cookie-preferences-title" className="text-base font-heading font-bold text-[#FDF8EC]">
                Cookie Preferences
              </h3>
              <p className="text-[11px] text-[#F5E7C6]">
                Manage your privacy and cookie settings
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#F5E7C6] hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close Cookie Preferences"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed">
            NEXAAGEN uses cookies to ensure essential website functionality and improve your browsing experience. Learn more in our{' '}
            <Link to="/privacy-policy" onClick={onClose} className="font-semibold text-[#3B0764] underline hover:text-[#B8860B]">
              Privacy Policy
            </Link>.
          </p>

          <div className="space-y-3">
            {/* Strictly Necessary */}
            <div className="p-3.5 rounded-2xl bg-[#F3EAF3] border border-[#D4AF37]/35 flex items-start justify-between gap-4">
              <div className="space-y-0.5">
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#3B0764]" />
                  <span className="text-xs sm:text-sm font-bold text-[#3B0764]">Strictly Necessary Cookies</span>
                </div>
                <p className="text-[11px] sm:text-xs text-[#4C2A69]">
                  Required for core navigation, security, and form submissions.
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#3B0764] text-[#F5E7C6] whitespace-nowrap">
                Always Active
              </span>
            </div>

            {/* Analytics */}
            <label className="p-3.5 rounded-2xl bg-[#F3EAF3] border border-[#D4AF37]/35 flex items-start justify-between gap-4 cursor-pointer hover:border-[#D4AF37] transition-colors">
              <div className="space-y-0.5">
                <span className="text-xs sm:text-sm font-bold text-[#3B0764] block">
                  Analytics &amp; Performance
                </span>
                <p className="text-[11px] sm:text-xs text-[#4C2A69]">
                  Helps us understand site traffic and improve service page performance.
                </p>
              </div>
              <input
                type="checkbox"
                checked={prefs.analytics}
                onChange={(e) => setPrefs((p) => ({ ...p, analytics: e.target.checked }))}
                className="mt-1 h-4 w-4 accent-[#3B0764] rounded cursor-pointer"
              />
            </label>

            {/* Functional */}
            <label className="p-3.5 rounded-2xl bg-[#F3EAF3] border border-[#D4AF37]/35 flex items-start justify-between gap-4 cursor-pointer hover:border-[#D4AF37] transition-colors">
              <div className="space-y-0.5">
                <span className="text-xs sm:text-sm font-bold text-[#3B0764] block">
                  Functional &amp; Preferences
                </span>
                <p className="text-[11px] sm:text-xs text-[#4C2A69]">
                  Remembers your interface and regional preferences across visits.
                </p>
              </div>
              <input
                type="checkbox"
                checked={prefs.functional}
                onChange={(e) => setPrefs((p) => ({ ...p, functional: e.target.checked }))}
                className="mt-1 h-4 w-4 accent-[#3B0764] rounded cursor-pointer"
              />
            </label>
          </div>

          {savedNotice && (
            <div className="flex items-center space-x-2 text-xs font-bold text-[#3B0764] bg-[#F5E7C6] border border-[#D4AF37] px-3.5 py-2 rounded-xl">
              <Check className="w-4 h-4" />
              <span>Preferences saved.</span>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-[#F3EAF3] border-t border-[#D4AF37]/40 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => persistAndClose({ necessary: true, analytics: false, functional: false })}
            className="px-4 py-2 rounded-xl text-xs font-bold text-[#3B0764] border border-[#3B0764]/35 hover:bg-white/60 transition-colors"
          >
            Reject Non-Essential
          </button>
          <button
            type="button"
            onClick={() => persistAndClose(prefs)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-[#3B0764] text-[#F5E7C6] hover:bg-[#240046] transition-colors shadow-sm"
          >
            Save Preferences
          </button>
          <button
            type="button"
            onClick={() => persistAndClose({ necessary: true, analytics: true, functional: true })}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#B8860B] text-[#240046] border border-[#B8860B]/60 shadow-sm transition-all"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
