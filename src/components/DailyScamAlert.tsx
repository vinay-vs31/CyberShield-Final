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
import { speakText } from '../utils/tts';

interface DailyScamAlertProps {
  seniorMode: boolean;
  lang: Language;
  onOpenChecker: () => void;
  onOpenSos: () => void;
}

function getSeverityMeta(severity: DailyScamAlertData['severity']) {
  switch (severity) {
    case 'CRITICAL':
      return {
        label: 'Critical Threat',
        badgeClass: 'bg-red-50 text-red-700 border-red-200',
        icon: AlertOctagon,
      };
    case 'HIGH':
      return {
        label: 'High Alert',
        badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
        icon: ShieldAlert,
      };
    case 'ADVISORY':
    default:
      return {
        label: 'Cyber Advisory',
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
            payload?.error || 'Could not load today’s trending scam alert.'
          );
        }

        setAlertData(payload.alert as DailyScamAlertData);
      } catch (err: unknown) {
        const msg =
          err instanceof Error
            ? err.message
            : 'Unable to fetch the daily cyber threat alert.';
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

  const sectionLabel =
    lang === 'kn'
      ? 'ದೈನಂದಿನ ಸೈಬರ್ ವಂಚನೆ ಎಚ್ಚರಿಕೆ'
      : lang === 'hi'
      ? 'दैनिक साइबर धोखाधड़ी अलर्ट'
      : 'Daily Scam Alert';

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
              {sectionLabel} Unavailable
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed max-w-xl">
              {errorMsg}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => loadAlert(true)}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-2 whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Retry Alert
        </button>
      </section>
    );
  }

  if (!alertData) return null;

  const meta = getSeverityMeta(alertData.severity);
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
                `${sectionLabel}: ${alertData.threatTitle}. ${alertData.summary}. Warning signs: ${alertData.warningSigns.join('. ')}. How to stay safe: ${alertData.protectionSteps.join('. ')}`,
                lang
              )
            }
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5 text-blue-600" />
            Listen Alert
          </button>

          <button
            type="button"
            disabled={refreshing}
            onClick={() => loadAlert(true)}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-60 text-slate-800 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            {refreshing ? 'Updating...' : 'Refresh'}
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
            Example Scammer Lure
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
            Warning Signs to Watch For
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
            How to Stay Protected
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

      {/* Grounded Sources & Quick Actions */}
      <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
          {alertData.sources.length > 0 ? (
            <>
              <span className="font-semibold text-slate-700">Sources:</span>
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
          ) : (
            <span>Powered by Gemini AI Cyber Threat Briefing</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSos}
            className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5 text-red-600" />
            1930 SOS Guide
          </button>

          <button
            type="button"
            onClick={onOpenChecker}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ScanSearch className="w-3.5 h-3.5" />
            Check a Suspicious Message
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
