import React, { useState } from 'react';
import { Lock, ShieldCheck, X, Eye, EyeOff, KeyRound, Globe } from 'lucide-react';
import {
  buildApiUrl,
  clearAdminSession,
  getAdminSession,
  setAdminSession,
} from '../utils/realtimeRoomClient';
import { Language } from '../types/bingo';
import { getAdminTranslations } from '../utils/adminTranslations';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  isDark: boolean;
  isAdminAuthenticated: boolean;
  onLogout: () => void;
  language?: Language;
  onChangeLanguage?: (lang: Language) => void;
}

const readStoredAdminLang = (): Language => {
  if (typeof window !== 'undefined') {
    const s =
      localStorage.getItem('ezi_selected_language') ||
      localStorage.getItem('ezi_fast_language') ||
      localStorage.getItem('ezi_regular_language');
    if (s === 'am' || s === 'ti' || s === 'om' || s === 'en') return s;
  }
  return 'am';
};

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  isDark,
  isAdminAuthenticated,
  onLogout,
  language,
  onChangeLanguage,
}) => {
  const [pinOrPass, setPinOrPass] = useState('');
  const [setupPin, setSetupPin] = useState('');
  const [username, setUsername] = useState('');
  const [localLang, setLocalLang] = useState<Language>(language ?? readStoredAdminLang());
  const [usePinMode, setUsePinMode] = useState(() => {
    if (typeof window === 'undefined') return true;
    const h = window.location.hash.toLowerCase();
    const p = window.location.pathname.toLowerCase();
    return !(h.includes('agent') || p.includes('/agent'));
  });
  const [requiresSetup, setRequiresSetup] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  React.useEffect(() => {
    if (language) setLocalLang(language);
  }, [language]);

  React.useEffect(() => {
    if (!isOpen || typeof window === 'undefined') return;
    const h = window.location.hash.toLowerCase();
    const p = window.location.pathname.toLowerCase();
    if (h.includes('agent') || p.includes('/agent')) {
      setUsePinMode(false);
    }
    if (!isAdminAuthenticated) {
      fetch(buildApiUrl('/api/admin/setup-status'), { cache: 'no-store' })
        .then((r) => r.json())
        .then((data) => {
          if (data?.ok) {
            setRequiresSetup(Boolean(data.requiresSetup));
          }
        })
        .catch(() => {});
    }
  }, [isOpen, isAdminAuthenticated]);

  if (!isOpen) return null;

  const activeLang = language ?? localLang;
  const at = getAdminTranslations(activeLang);

  const handleSelectLanguage = (next: Language) => {
    setLocalLang(next);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('ezi_selected_language', next);
        localStorage.setItem('ezi_fast_language', next);
        localStorage.setItem('ezi_regular_language', next);
      } catch {}
    }
    onChangeLanguage?.(next);
  };

  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const cleanUser = username.trim();
    const cleanPass = pinOrPass.trim();
    const cleanPin = setupPin.trim();
    if (cleanUser.length < 3 || cleanPass.length < 4) {
      setErrorMsg(at.loginModal.errSetupShort);
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch(buildApiUrl('/api/admin/claim-initial'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: cleanUser,
          password: cleanPass,
          ...(cleanPin ? { pin: cleanPin } : {}),
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok && data?.adminToken) {
        setAdminSession(data);
        setRequiresSetup(false);
        onSuccess();
        setPinOrPass('');
        setSetupPin('');
        setUsername('');
        setShowPass(false);
        onClose();
      } else {
        setErrorMsg(data?.error || at.loginModal.errInvalidCred);
      }
    } catch {
      setErrorMsg(at.common.serverConnError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const cleanInput = pinOrPass.trim();
    if (!cleanInput) {
      setErrorMsg(at.loginModal.errEmptyCred);
      return;
    }
    if (!usePinMode && !username.trim()) {
      setErrorMsg(at.loginModal.errEmptyUser);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(buildApiUrl('/api/admin/verify-pin'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: usePinMode ? 'pin' : 'password',
          username: usePinMode ? undefined : username.trim(),
          pin: cleanInput,
          password: cleanInput,
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok && data?.adminToken) {
        setAdminSession(data);
        onSuccess();
        setPinOrPass('');
        setUsername('');
        setShowPass(false);
        onClose();
      } else {
        setErrorMsg(data?.error || at.loginModal.errInvalidCred);
      }
    } catch {
      setErrorMsg(at.common.serverConnError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[260000] flex items-center justify-center p-3 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className={`w-full max-w-sm rounded-3xl border shadow-2xl p-5 sm:p-6 relative space-y-4 ${
          isDark
            ? 'bg-slate-900 border-slate-700/80 text-white shadow-amber-500/10'
            : 'bg-white border-slate-200 text-slate-900 shadow-slate-400/20'
        }`}
      >
        {/* Top-left Language Switcher */}
        <div className="absolute top-4 left-4 flex items-center gap-1">
          <Globe className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <select
            value={activeLang}
            onChange={(e) => handleSelectLanguage(e.target.value as Language)}
            aria-label={at.header.selectLanguage}
            className={`text-[10px] font-black rounded-lg px-1.5 py-1 border focus:outline-none cursor-pointer ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-amber-300'
                : 'bg-slate-100 border-slate-300 text-slate-800'
            }`}
          >
            {at.langOptions.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.flag} {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className={`absolute top-4 right-4 p-1.5 rounded-full transition-colors cursor-pointer ${
            isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
          }`}
          title={at.common.close}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2 pt-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 flex items-center justify-center mx-auto shadow-md">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-black tracking-tight">
              {requiresSetup && !isAdminAuthenticated ? at.loginModal.setupTitle : at.loginModal.title}
            </h3>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {requiresSetup && !isAdminAuthenticated ? at.loginModal.setupSubtitle : at.loginModal.subtitle}
            </p>
          </div>
        </div>

        {isAdminAuthenticated ? (
          <div className="space-y-4 text-center py-2">
            <div className="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span>
                {getAdminSession()?.role === 'agent'
                  ? at.loginModal.loggedInAsAgent(getAdminSession()?.name || 'Agent')
                  : at.loginModal.loggedInAsSuperAdmin}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onSuccess();
                  onClose();
                }}
                className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer shadow-xs"
              >
                {at.loginModal.goToPanel}
              </button>
              <button
                type="button"
                onClick={() => {
                  clearAdminSession();
                  onLogout();
                  onClose();
                }}
                className="py-2.5 px-4 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/40 font-bold text-xs cursor-pointer"
              >
                {at.loginModal.lockAndExit}
              </button>
            </div>
          </div>
        ) : requiresSetup ? (
          <form onSubmit={handleSetupSubmit} className="space-y-3" autoComplete="off">
            <div>
              <label className="block text-[11px] font-bold text-slate-400 mb-1">
                {at.loginModal.usernameLabel}
              </label>
              <input
                type="text"
                autoComplete="off"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={at.loginModal.usernamePlaceholder}
                className={`w-full px-3 py-2 rounded-xl text-xs font-semibold border focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                  isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                }`}
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 mb-1">
                {at.loginModal.passwordLabel}
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={pinOrPass}
                  onChange={(e) => setPinOrPass(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full px-3.5 py-2.5 pr-10 rounded-xl text-sm font-mono-tabular border focus:outline-none focus:ring-2 focus:ring-amber-500 tracking-wider ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  title={showPass ? at.common.hide : at.common.show}
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 mb-1">
                {at.loginModal.setupPinOptionalLabel}
              </label>
              <input
                type="password"
                autoComplete="new-password"
                inputMode="numeric"
                value={setupPin}
                onChange={(e) => setSetupPin(e.target.value)}
                placeholder="••••"
                className={`w-full px-3.5 py-2 rounded-xl text-xs font-mono-tabular border focus:outline-none focus:ring-2 focus:ring-amber-500 tracking-wider ${
                  isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                }`}
              />
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 text-xs font-bold">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all active:scale-97 disabled:opacity-60"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isSubmitting ? at.loginModal.verifying : at.loginModal.setupSubmitBtn}</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5" autoComplete="off">
            {/* Mode switch: PIN vs Username/Password */}
            <div className="flex p-0.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs">
              <button
                type="button"
                onClick={() => {
                  setUsePinMode(true);
                  setErrorMsg(null);
                }}
                className={`flex-1 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  usePinMode
                    ? 'bg-amber-500 text-slate-950 shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {at.loginModal.quickPinTab}
              </button>
              <button
                type="button"
                onClick={() => {
                  setUsePinMode(false);
                  setErrorMsg(null);
                }}
                className={`flex-1 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  !usePinMode
                    ? 'bg-amber-500 text-slate-950 shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {at.loginModal.userPassTab}
              </button>
            </div>

            {!usePinMode && (
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">
                  {at.loginModal.usernameLabel}
                </label>
                <input
                  type="text"
                  autoComplete="off"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={at.loginModal.usernamePlaceholder}
                  className={`w-full px-3 py-2 rounded-xl text-xs font-semibold border focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                  }`}
                />
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold text-slate-400 mb-1">
                {usePinMode ? at.loginModal.pinLabel : at.loginModal.passwordLabel}
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  autoComplete="new-password"
                  inputMode={usePinMode ? 'numeric' : 'text'}
                  required
                  value={pinOrPass}
                  onChange={(e) => setPinOrPass(e.target.value)}
                  placeholder={usePinMode ? '••••' : '••••••••'}
                  className={`w-full px-3.5 py-2.5 pr-10 rounded-xl text-sm font-mono-tabular border focus:outline-none focus:ring-2 focus:ring-amber-500 tracking-wider ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  title={showPass ? at.common.hide : at.common.show}
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 text-xs font-bold">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all active:scale-97 disabled:opacity-60"
            >
              <KeyRound className="w-4 h-4" />
              <span>{isSubmitting ? at.loginModal.verifying : at.loginModal.verifyAndSignIn}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
