import React from 'react';
import { Shield, Search, KeyRound, QrCode, PhoneCall, AlertTriangle, ArrowRight, CheckCircle2, Users, GraduationCap, Sparkles, Volume2, Clock, Smartphone, ShieldAlert } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../data/translations';
import { speakText } from '../utils/tts';
import { DailyScamAlert } from './DailyScamAlert';

interface HomeDashboardProps {
  setCurrentTab: (tab: string) => void;
  seniorMode: boolean;
  lang: Language;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  setCurrentTab,
  seniorMode,
  lang,
}) => {
  const t = getTranslation(lang);

  const recentAlerts = [
    {
      title: 'Electricity Bill Cutoff Threat SMS',
      titleKn: 'ಕರೆಂಟ್ ಬಿಲ್ ಪಾವತಿಯಾಗಿಲ್ಲ ಎಂಬ ಬೆದರಿಕೆ ಸಂದೇಶ',
      badge: 'Active Surge',
      severity: 'high',
      desc: 'Victims receiving SMS from personal 10-digit numbers claiming power will be cut at 9:30 PM unless a bill update APK is installed.',
      advice: 'Never call numbers in SMS. Check pending bills only on official BESCOM / Electricity apps.'
    },
    {
      title: 'Digital Arrest by Fake Police/CBI',
      titleKn: 'ನಕಲಿ ಸಿಬಿಐ ಅಧಿಕಾರಿಗಳ ಹೆಸರಿನಲ್ಲಿ ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್',
      badge: 'Extortion Alert',
      severity: 'critical',
      desc: 'Scammers video calling elderly citizens in fake police uniforms, claiming illegal parcels were sent in their name and demanding fund deposits.',
      advice: 'Disconnect the video call. Police never arrest citizens over WhatsApp video calls.'
    },
    {
      title: 'Work-from-Home YouTube Like Task Scam',
      titleKn: 'ಯೂಟ್ಯೂಬ್ ಲೈಕ್ ಮಾಡಿ ಹಣ ಗಳಿಸಿ ಎಂಬ ನಕಲಿ ಉದ್ಯೋಗ',
      badge: 'Targeting Students',
      severity: 'high',
      desc: 'College students lured with daily income of ₹3,000 for liking videos, followed by demands to deposit ₹5,000 in Telegram VIP schemes.',
      advice: 'Legitimate employers never demand registration fees or task deposits.'
    }
  ];

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-8 md:p-12 border border-slate-800 shadow-xl">
        {/* Subtle grid background */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/30 backdrop-blur-md">
            <Shield className="w-4 h-4 text-blue-400" />
            CSE Mini Project • Digital India Cyber Safety
          </div>

          <h2 className={`font-black tracking-tight leading-tight ${seniorMode ? 'text-3xl md:text-5xl' : 'text-3xl md:text-4xl'}`}>
            {t.heroTitle}
          </h2>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl">
            {t.heroSubtitle}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setCurrentTab('checker')}
              className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl text-sm flex items-center gap-2 shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
            >
              <Search className="w-4 h-4" />
              {t.checkMessageBtn}
            </button>

            <button
              onClick={() => setCurrentTab('scams')}
              className="px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl text-sm flex items-center gap-2 border border-white/20 backdrop-blur-md transition-all cursor-pointer"
            >
              <KeyRound className="w-4 h-4 text-amber-300" />
              {t.exploreScamsBtn}
            </button>

            <button
              onClick={() => setCurrentTab('quiz')}
              className="px-5 py-3.5 bg-emerald-600/80 hover:bg-emerald-600 text-white font-bold rounded-2xl text-sm flex items-center gap-2 transition-all cursor-pointer"
            >
              <GraduationCap className="w-4 h-4" />
              {t.takeQuizBtn}
            </button>

            <button
              onClick={() => speakText(
                "Welcome to CyberShield. Protect yourself from online scams, OTP theft, and UPI fraud. Use the scam checker to analyze suspicious messages, or explore the 8 common scam guides.",
                lang
              )}
              className="p-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-slate-200 border border-white/10"
              title="Listen Audio"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick 1930 SOS Ribbon inside Hero */}
        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3 text-red-300">
            <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-red-400 shrink-0">
              <PhoneCall className="w-4 h-4" />
            </div>
            <span>
              <strong>Emergency Helpline:</strong> Dial <strong>1930</strong> for immediate cyber fraud reporting
            </span>
          </div>

          <button
            onClick={() => setCurrentTab('sos')}
            className="text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1.5 cursor-pointer"
          >
            Open Golden Hour Emergency Action Plan <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Live Daily Scam Alert (Gemini API) */}
      <DailyScamAlert
        seniorMode={seniorMode}
        lang={lang}
        onOpenChecker={() => setCurrentTab('checker')}
        onOpenSos={() => setCurrentTab('sos')}
      />

      {/* Role Pathway Selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Student Pathway */}
        <div className="bg-gradient-to-br from-purple-50 to-indigo-50/50 border border-purple-200 rounded-3xl p-6 md:p-8 space-y-4 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center font-bold shadow-md shadow-purple-500/20">
              <GraduationCap className="w-6 h-6" />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 bg-purple-100 text-purple-800 rounded-full">
              For College Students
            </span>
          </div>

          <div>
            <h3 className={`font-black text-slate-900 ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
              Student Cyber Defense Hub
            </h3>
            <p className="text-slate-600 text-xs md:text-sm mt-1 leading-relaxed">
              Targeted by part-time job lures, fake scholarship portals, Telegram task scams, and hostel Wi-Fi risks.
            </p>
          </div>

          <ul className="space-y-2 text-xs text-slate-700">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
              <span>Fake YouTube like & rating jobs (Prepaid task extortion)</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
              <span>Online exam registration and scholarship fee traps</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
              <span>Instagram duplicate accounts asking friends for money</span>
            </li>
          </ul>

          <div className="pt-2">
            <button
              onClick={() => setCurrentTab('learn')}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              Start Student Lessons <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Senior Citizen Pathway */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50/50 border border-amber-200 rounded-3xl p-6 md:p-8 space-y-4 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="w-12 h-12 rounded-2xl bg-amber-600 text-white flex items-center justify-center font-bold shadow-md shadow-amber-500/20">
              <Users className="w-6 h-6" />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 bg-amber-100 text-amber-800 rounded-full">
              For Senior Citizens
            </span>
          </div>

          <div>
            <h3 className={`font-black text-slate-900 ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
              Senior Citizen Protection Zone
            </h3>
            <p className="text-slate-600 text-xs md:text-sm mt-1 leading-relaxed">
              Targeted by electricity cutoff panic, pension KYC calls, AnyDesk screen-sharing tricks, and digital arrest threats.
            </p>
          </div>

          <ul className="space-y-2 text-xs text-slate-700">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Electricity disconnection & bill update SMS traps</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Fake bank managers demanding OTPs for pension & KYC</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
              <span>AnyDesk & TeamViewer remote screen-sharing requests</span>
            </li>
          </ul>

          <div className="pt-2">
            <button
              onClick={() => setCurrentTab('scams')}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              Explore Senior Safe Practices <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Live Scam Modus Operandi Feed */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <h3 className={`font-black text-slate-900 ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
                {lang === 'kn' ? 'ಪ್ರಸ್ತುತ ನಡೆಯುತ್ತಿರುವ ಪ್ರಮುಖ ವಂಚನೆಗಳು' : 'Active Scam Alerts & Modus Operandi'}
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Current widespread fraud schemes identified across India in 2026.
            </p>
          </div>

          <button
            onClick={() => setCurrentTab('checker')}
            className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer self-start sm:self-center"
          >
            Check a Suspicious Message <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentAlerts.map((alert, idx) => (
            <div
              key={idx}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-slate-300 transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-100 text-red-800">
                    {alert.badge}
                  </span>
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                </div>
                <h4 className="font-black text-slate-900 text-sm">
                  {lang === 'kn' ? alert.titleKn : alert.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {alert.desc}
                </p>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200/80 text-[11px] text-slate-700">
                <strong className="text-emerald-700 font-bold">Action: </strong>
                {alert.advice}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* The 4 Pillars Summary Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div
          onClick={() => setCurrentTab('scams')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform">
            <KeyRound className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-900 text-sm">1. Never Share OTP</h4>
          <p className="text-[11px] text-slate-500 mt-1">Banks never ask for OTPs over phone or chat.</p>
        </div>

        <div
          onClick={() => setCurrentTab('learn')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform">
            <QrCode className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-900 text-sm">2. QR Codes Only Pay</h4>
          <p className="text-[11px] text-slate-500 mt-1">Never scan or enter PIN to receive money.</p>
        </div>

        <div
          onClick={() => setCurrentTab('tips')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform">
            <Smartphone className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-900 text-sm">3. No Screen Sharing</h4>
          <p className="text-[11px] text-slate-500 mt-1">Never install AnyDesk on call from a stranger.</p>
        </div>

        <div
          onClick={() => setCurrentTab('sos')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform">
            <PhoneCall className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-900 text-sm">4. Dial 1930 Helpline</h4>
          <p className="text-[11px] text-slate-500 mt-1">Report within 2 hours to freeze stolen money.</p>
        </div>
      </div>
    </div>
  );
};
