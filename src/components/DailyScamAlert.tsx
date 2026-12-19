import React, { useEffect, useState, useCallback } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  PhoneCall,
  RefreshCw,
  ScanSearch,
  ShieldAlert,
  Volume2,
} from 'lucide-react';
import { DailyScamAlertData, Language } from '../types';
import { getTranslation, pickLang } from '../data/translations';
import { speakText } from '../utils/tts';

interface DailyScamAlertProps {
  seniorMode: boolean;
  lang: Language;
  onOpenChecker: () => void;
  onOpenSos: () => void;
}

function getSeverityMeta(severity: DailyScamAlertData['severity'], lang: Language) {
  switch (severity) {
    case 'CRITICAL':
      return {
        label: pickLang(lang, 'Critical Threat', 'ತೀವ್ರ ಬೆದರಿಕೆ', 'गंभीर खतरा'),
        badgeClass: 'bg-red-50 text-red-700 border-red-200',
        icon: AlertOctagon,
      };
    case 'HIGH':
      return {
        label: pickLang(lang, 'High Alert', 'ಹೆಚ್ಚಿನ ಎಚ್ಚರಿಕೆ', 'उच्च अलर्ट'),
        badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
        icon: ShieldAlert,
      };
    case 'ADVISORY':
    default:
      return {
        label: pickLang(lang, 'Cyber Advisory', 'ಸೈಬರ್ ಸಲಹೆ', 'साइबर सलाह'),
        badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
        icon: AlertTriangle,
      };
  }
}

export const DailyScamAlert: React.FC<DailyScamAlertProps> = ({
  seniorMode,
  lang,
  onOpenChecker,
  onOpenSos,
}) => {
  const [alertData, setAlertData] = useState<DailyScamAlertData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const t = getTranslation(lang);

  const loadAlert = useCallback(
    async (forceRefresh = false) => {
      if (forceRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setErrorMsg(null);

      try {
        const params = new URLSearchParams({ lang });
        if (forceRefresh) params.set('refresh', 'true');

        const response = await fetch(`/api/daily-scam-alert?${params.toString()}`);
        const payload = await response.json();

        if (!response.ok) {
          throw new Error(
            payload?.error ||
              pickLang(
                lang,
                'Could not load the daily scam awareness alert.',
                'ದೈನಂದಿನ ಸೈಬರ್ ವಂಚನೆ ಜಾಗೃತಿ ಎಚ್ಚರಿಕೆಯನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
                'दैनिक साइबर धोखाधड़ी जागरूकता अलर्ट लोड नहीं हो सका।'
              )
          );
        }

        setAlertData(payload.alert as DailyScamAlertData);
      } catch (err: unknown) {
        const msg =
          err instanceof Error
            ? err.message
            : pickLang(
                lang,
                'Unable to fetch the daily cyber safety awareness alert.',
                'ದೈನಂದಿನ ಸೈಬರ್ ಸುರಕ್ಷತಾ ಜಾಗೃತಿ ಎಚ್ಚರಿಕೆಯನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
                'दैनिक साइबर सुरक्षा जागरूकता अलर्ट प्राप्त करने में असमर्थ।'
              );
        setErrorMsg(msg);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [lang]
  );

  useEffect(() => {
    loadAlert(false);
  }, [loadAlert]);

  const sectionLabel = pickLang(
    lang,
    'Daily Scam Alert',
    'ದೈನಂದಿನ ಸೈಬರ್ ವಂಚನೆ ಎಚ್ಚರಿಕೆ',
    'दैनिक साइबर धोखाधड़ी अलर्ट'
  );

  if (loading) {
    return (
      <section
        aria-label={sectionLabel}
        className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 space-y-5 animate-pulse"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-2">
            <div className="h-3.5 w-48 bg-slate-200 rounded" />
            <div className="h-7 w-72 bg-slate-200 rounded" />
          </div>
          <div className="h-9 w-28 bg-slate-100 rounded-xl" />
        </div>
        <div className="h-4 w-full bg-slate-100 rounded" />
        <div className="h-4 w-4/5 bg-slate-100 rounded" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="h-24 bg-slate-100 rounded-xl" />
          <div className="h-24 bg-slate-100 rounded-xl" />
        </div>
      </section>
    );
  }

  if (errorMsg && !alertData) {
    return (
      <section
        aria-label={sectionLabel}
        className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-slate-900">
              {pickLang(
                lang,
                'Daily Scam Alert Unavailable',
                'ದೈನಂದಿನ ವಂಚನೆ ಎಚ್ಚರಿಕೆ ಲಭ್ಯವಿಲ್ಲ',
                'दैनिक स्कैम अलर्ट उपलब्ध नहीं है'
              )}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed max-w-xl">
              {errorMsg}
            </p>
            <p className="text-[11px] text-slate-500">
              {t.aiDisclaimer}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => loadAlert(true)}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-2 whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          {pickLang(lang, 'Retry Alert', 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ', 'पुनः प्रयास करें')}
        </button>
      </section>
    );
  }

  if (!alertData) return null;

  const meta = getSeverityMeta(alertData.severity, lang);
  const SeverityIcon = meta.icon;

  return (
    <section
      aria-label={sectionLabel}
      className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 space-y-6"
    >
      {/* Top Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-bold text-slate-800">{sectionLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{alertData.alertDate}</span>
            <span aria-hidden="true">·</span>
            <span>{alertData.threatCategory}</span>
            <span aria-hidden="true">·</span>
            <span>{alertData.targetAudience}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-bold whitespace-nowrap shrink-0 ${meta.badgeClass}`}
            >
              <SeverityIcon className="w-3.5 h-3.5" />
              {meta.label}
            </span>

            <h3
              className={`font-extrabold text-slate-900 tracking-tight ${
                seniorMode ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'
              }`}
              style={{ textWrap: 'balance' }}
            >
              {alertData.threatTitle}
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              speakText(
                `${sectionLabel}: ${alertData.threatTitle}. ${alertData.summary}. ${pickLang(lang, 'Warning signs', 'ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು', 'चेतावनी संकेत')}: ${alertData.warningSigns.join('. ')}. ${pickLang(lang, 'How to stay safe', 'ಸುರಕ್ಷಿತವಾಗಿರುವುದು ಹೇಗೆ', 'सुरक्षित कैसे रहें')}: ${alertData.protectionSteps.join('. ')}. ${t.aiDisclaimer}`,
                lang
              )
            }
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5 text-blue-600" />
            {pickLang(lang, 'Listen Alert', 'ಎಚ್ಚರಿಕೆ ಆಲಿಸಿ', 'अलर्ट सुनें')}
          </button>

          <button
            type="button"
            disabled={refreshing}
            onClick={() => loadAlert(true)}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-60 text-slate-800 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            {refreshing
              ? pickLang(lang, 'Updating...', 'ನವೀಕರಿಸಲಾಗುತ್ತಿದೆ...', 'अपडेट हो रहा है...')
              : pickLang(lang, 'Refresh', 'ನವೀಕರಿಸಿ', 'रिफ्रेश करें')}
          </button>
        </div>
      </div>

      {/* Inline error notice if refresh failed while cached alert is shown */}
      {errorMsg && (
        <p className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5">
          {errorMsg}
        </p>
      )}

      {/* Summary & Sample Lure */}
      <div className="space-y-4">
        <p
          className={`text-slate-700 leading-relaxed max-w-4xl ${
            seniorMode ? 'text-base font-medium text-slate-900' : 'text-sm'
          }`}
        >
          {alertData.summary}
        </p>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block">
            {pickLang(lang, 'Example Scammer Lure', 'ವಂಚಕರ ಉದಾಹರಣೆ ಸಂದೇಶ', 'धोखाधड़ी संदेश का उदाहरण')}
          </span>
          <p
            className={`font-mono text-slate-900 leading-relaxed ${
              seniorMode ? 'text-sm' : 'text-xs'
            }`}
          >
            &ldquo;{alertData.sampleLure}&rdquo;
          </p>
        </div>
      </div>

      {/* Two-column Warning Signs & Protection Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2 border-t border-slate-100">
        <div className="space-y-3">
          <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            {pickLang(lang, 'Warning Signs to Watch For', 'ಗಮನಿಸಬೇಕಾದ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು', 'ध्यान देने योग्य चेतावनी संकेत')}
          </h4>
          <ul className="space-y-2">
            {alertData.warningSigns.map((sign, idx) => (
              <li
                key={idx}
                className={`text-slate-700 flex items-start gap-2.5 ${
                  seniorMode ? 'text-sm font-medium text-slate-900' : 'text-xs'
                }`}
              >
                <span className="text-red-600 font-bold font-mono tabular-nums shrink-0">
                  {idx + 1}.
                </span>
                <span className="leading-relaxed">{sign}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            {pickLang(lang, 'How to Stay Protected', 'ಸುರಕ್ಷಿತವಾಗಿರುವುದು ಹೇಗೆ', 'सुरक्षित कैसे रहें')}
          </h4>
          <ul className="space-y-2">
            {alertData.protectionSteps.map((step, idx) => (
              <li
                key={idx}
                className={`text-slate-700 flex items-start gap-2.5 ${
                  seniorMode ? 'text-sm font-medium text-slate-900' : 'text-xs'
                }`}
              >
                <span className="text-emerald-600 font-bold shrink-0">✓</span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Disclaimer & Quick Actions */}
      <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
          {alertData.sources.length > 0 && (
            <>
              <span className="font-semibold text-slate-700">
                {pickLang(lang, 'Sources:', 'ಮೂಲಗಳು:', 'स्रोत:')}
              </span>
              {alertData.sources.map((src, idx) => (
                <a
                  key={idx}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline inline-flex items-center gap-1 truncate max-w-[220px]"
                >
                  <span className="truncate">{src.title}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              ))}
            </>
          )}
          <span className="text-slate-500 italic">{t.aiDisclaimer}</span>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSos}
            className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5 text-red-600" />
            {pickLang(lang, '1930 SOS Guide', '1930 SOS ಮಾರ್ಗದರ್ಶಿ', '1930 SOS गाइड')}
          </button>

          <button
            type="button"
            onClick={onOpenChecker}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ScanSearch className="w-3.5 h-3.5" />
            {pickLang(lang, 'Check a Suspicious Message', 'ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ', 'संदिग्ध संदेश जांचें')}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
