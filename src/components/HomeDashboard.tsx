import React from 'react';
import { Shield, Search, KeyRound, QrCode, PhoneCall, AlertTriangle, ArrowRight, CheckCircle2, Users, GraduationCap, Sparkles, Volume2, Clock, Smartphone, ShieldAlert } from 'lucide-react';
import { Language } from '../types';
import { getTranslation, pickLang } from '../data/translations';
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
      titleHi: 'बिजली बिल कटने की धमकी वाला SMS',
      badge: pickLang(lang, 'Active Surge', 'ಹೆಚ್ಚುತ್ತಿರುವ ವಂಚನೆ', 'बढ़ता खतरा'),
      severity: 'high',
      desc: pickLang(
        lang,
        'Victims receiving SMS from personal 10-digit numbers claiming power will be cut at 9:30 PM unless a bill update APK is installed.',
        'ಸಾಮಾನ್ಯ 10-ಅಂಕಿಯ ಸಂಖ್ಯೆಯಿಂದ ಬಿಲ್ ಅಪ್‌ಡೇಟ್ APK ಹಾಕದಿದ್ದರೆ ರಾತ್ರಿ 9:30 ಕ್ಕೆ ವಿದ್ಯುತ್ ಕಡಿತಗೊಳ್ಳಲಿದೆ ಎಂದು ಬೆದರಿಕೆ SMS ಬರುತ್ತಿದೆ.',
        'निजी 10 अंकों के नंबर से SMS आता है कि बिल अपडेट APK इंस्टॉल न करने पर रात 9:30 बजे बिजली काट दी जाएगी।'
      ),
      advice: pickLang(
        lang,
        'Never call numbers in SMS. Check pending bills only on official BESCOM / Electricity apps.',
        'SMS ನಲ್ಲಿರುವ ನಂಬರ್‌ಗಳಿಗೆ ಕರೆ ಮಾಡಬೇಡಿ. ಅಧಿಕೃತ ವಿದ್ಯುತ್ ಇಲಾಖೆ ಆಪ್‌ನಲ್ಲಿ ಮಾತ್ರ ಬಿಲ್ ಪರಿಶೀಲಿಸಿ.',
        'SMS में दिए गए नंबर पर कॉल न करें। बकाया बिल केवल आधिकारिक बिजली ऐप पर ही जांचें।'
      )
    },
    {
      title: 'Digital Arrest by Fake Police/CBI',
      titleKn: 'ನಕಲಿ ಸಿಬಿಐ ಅಧಿಕಾರಿಗಳ ಹೆಸರಿನಲ್ಲಿ ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್',
      titleHi: 'नकली पुलिस/CBI द्वारा डिजिटल अरेस्ट',
      badge: pickLang(lang, 'Extortion Alert', 'ಸುಲಿಗೆ ಎಚ್ಚರಿಕೆ', 'वसूली अलर्ट'),
      severity: 'critical',
      desc: pickLang(
        lang,
        'Scammers video calling elderly citizens in fake police uniforms, claiming illegal parcels were sent in their name and demanding fund deposits.',
        'ನಕಲಿ ಪೊಲೀಸ್ ಸಮವಸ್ತ್ರದಲ್ಲಿ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ವಿಡಿಯೋ ಕರೆ ಮಾಡಿ, ನಿಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ಅಕ್ರಮ ಪಾರ್ಸೆಲ್ ಇದೆ ಎಂದು ಹೆದರಿಸಿ ಹಣ ಕೇಳುತ್ತಾರೆ.',
        'नकली पुलिस वर्दी में बुजुर्गों को वीडियो कॉल करके अवैध पार्सल का डर दिखाते हैं और पैसे जमा करने को कहते हैं।'
      ),
      advice: pickLang(
        lang,
        'Disconnect the video call. Police never arrest citizens over WhatsApp video calls.',
        'ವಿಡಿಯೋ ಕರೆಯನ್ನು ತಕ್ಷಣ ಕಟ್ ಮಾಡಿ. ಪೊಲೀಸರು WhatsApp ವಿಡಿಯೋ ಕಾಲ್ ಮೂಲಕ ಬಂಧಿಸುವುದಿಲ್ಲ.',
        'वीडियो कॉल काट दें। पुलिस कभी भी WhatsApp वीडियो कॉल पर गिरफ्तारी नहीं करती।'
      )
    },
    {
      title: 'Work-from-Home YouTube Like Task Scam',
      titleKn: 'ಯೂಟ್ಯೂಬ್ ಲೈಕ್ ಮಾಡಿ ಹಣ ಗಳಿಸಿ ಎಂಬ ನಕಲಿ ಉದ್ಯೋಗ',
      titleHi: 'वर्क-फ्रॉम-होम YouTube लाइक टास्क घोटाला',
      badge: pickLang(lang, 'Targeting Students', 'ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಎಚ್ಚರಿಕೆ', 'छात्रों को निशाना'),
      severity: 'high',
      desc: pickLang(
        lang,
        'College students lured with daily income of ₹3,000 for liking videos, followed by demands to deposit ₹5,000 in Telegram VIP schemes.',
        'ವಿಡಿಯೋ ಲೈಕ್ ಮಾಡಿ ದಿನಕ್ಕೆ ₹3,000 ಗಳಿಸಬಹುದು ಎಂದು ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಆಮಿಷವೊಡ್ಡಿ Telegram VIP ಯೋಜನೆಗಳಲ್ಲಿ ₹5,000 ಡೆಪಾಸಿಟ್ ಮಾಡಲು ಒತ್ತಾಯಿಸುತ್ತಾರೆ.',
        'छात्रों को वीडियो लाइक करके रोज ₹3,000 कमाने का लालच दिया जाता है और फिर Telegram VIP योजनाओं में ₹5,000 जमा करने को कहा जाता है।'
      ),
      advice: pickLang(
        lang,
        'Legitimate employers never demand registration fees or task deposits.',
        'ನಿಜವಾದ ಕಂಪನಿಗಳು ಎಂದಿಗೂ ನೋಂದಣಿ ಶುಲ್ಕ ಅಥವಾ ಟಾಸ್ಕ್ ಡೆಪಾಸಿಟ್ ಕೇಳುವುದಿಲ್ಲ.',
        'असली नियोक्ता कभी भी रजिस्ट्रेशन फीस या टास्क डिपॉजिट नहीं मांगते।'
      )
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
            {pickLang(
              lang,
              'CSE Mini Project • Community Project',
              'CSE ಮಿನಿ ಪ್ರಾಜೆಕ್ಟ್ • ಸಮುದಾಯ ಯೋಜನೆ',
              'CSE मिनी प्रोजेक्ट • सामुदायिक परियोजना'
            )}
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
                pickLang(
                  lang,
                  "Welcome to CyberShield. Protect yourself from online scams, OTP theft, and UPI fraud. Use the scam checker to analyze suspicious messages, or explore the 8 common scam guides.",
                  "ಸೈಬರ್ ಶೀಲ್ಡ್‌ಗೆ ಸ್ವಾಗತ. ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳು, ಒಟಿಪಿ ಕಳ್ಳತನ ಮತ್ತು ಯುಪಿಐ ಮೋಸಗಳಿಂದ ರಕ್ಷಿಸಿಕೊಳ್ಳಿ. ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಸಂದೇಶ ತಪಾಸಣೆ ಬಳಸಿ ಅಥವಾ 8 ಸಾಮಾನ್ಯ ವಂಚನೆಗಳ ಮಾರ್ಗದರ್ಶಿ ನೋಡಿ.",
                  "साइबर शील्ड में आपका स्वागत है। ऑनलाइन घोटालों, ओटीपी चोरी और यूपीआई धोखाधड़ी से सुरक्षित रहें। संदिग्ध संदेश जांचने के लिए स्कैम चेकर का उपयोग करें या 8 प्रमुख घोटालों की जानकारी पढ़ें।"
                ),
                lang
              )}
              className="p-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-slate-200 border border-white/10"
              title={t.listenAudio}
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
              <strong>{pickLang(lang, 'Emergency Helpline:', 'ತುರ್ತು ಸಹಾಯವಾಣಿ:', 'आपातकालीन हेल्पलाइन:')}</strong>{' '}
              {t.goldenHourBanner}
            </span>
          </div>

          <button
            onClick={() => setCurrentTab('sos')}
            className="text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1.5 cursor-pointer"
          >
            {pickLang(
              lang,
              'Open Golden Hour Emergency Action Plan',
              'ಗೋಲ್ಡನ್ ಅವರ್ ತುರ್ತು ಕ್ರಿಯಾ ಯೋಜನೆ ತೆರೆಯಿರಿ',
              'गोल्डन ऑवर आपातकालीन कार्य योजना खोलें'
            )}{' '}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Daily Scam Alert (AI-generated educational awareness briefing) */}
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
              {pickLang(lang, 'For College Students', 'ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ', 'कॉलेज छात्रों के लिए')}
            </span>
          </div>

          <div>
            <h3 className={`font-black text-slate-900 ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
              {pickLang(lang, 'Student Cyber Defense Hub', 'ವಿದ್ಯಾರ್ಥಿ ಸೈಬರ್ ರಕ್ಷಣಾ ಕೇಂದ್ರ', 'छात्र साइबर सुरक्षा केंद्र')}
            </h3>
            <p className="text-slate-600 text-xs md:text-sm mt-1 leading-relaxed">
              {pickLang(
                lang,
                'Targeted by part-time job lures, fake scholarship portals, Telegram task scams, and hostel Wi-Fi risks.',
                'ಪಾರ್ಟ್-ಟೈಮ್ ಉದ್ಯೋಗ ಆಮಿಷಗಳು, ನಕಲಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್‌ಗಳು, Telegram ಟಾಸ್ಕ್ ವಂಚನೆಗಳು ಮತ್ತು ಹಾಸ್ಟೆಲ್ Wi-Fi ಅಪಾಯಗಳ ಕುರಿತು ಜಾಗೃತಿ.',
                'पार्ट-टाइम नौकरी के झांसे, नकली छात्रवृत्ति पोर्टल, Telegram टास्क घोटालों और हॉस्टल Wi-Fi जोखिमों से सुरक्षा।'
              )}
            </p>
          </div>

          <ul className="space-y-2 text-xs text-slate-700">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
              <span>{pickLang(lang, 'Fake YouTube like & rating jobs (Prepaid task extortion)', 'ನಕಲಿ YouTube ಲೈಕ್ ಮತ್ತು ರೇಟಿಂಗ್ ಕೆಲಸಗಳು (ಪ್ರೀಪೇಯ್ಡ್ ಟಾಸ್ಕ್ ಸುಲಿಗೆ)', 'नकली YouTube लाइक और रेटिंग नौकरियां (प्रीपेड टास्क वसूली)')}</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
              <span>{pickLang(lang, 'Online exam registration and scholarship fee traps', 'ಆನ್‌ಲೈನ್ ಪರೀಕ್ಷಾ ನೋಂದಣಿ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ ಶುಲ್ಕ ಬಲೆಗಳು', 'ऑनलाइन परीक्षा पंजीकरण और छात्रवृत्ति शुल्क के जाल')}</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
              <span>{pickLang(lang, 'Instagram duplicate accounts asking friends for money', 'ಸ್ನೇಹಿತರ ಬಳಿ ಹಣ ಕೇಳುವ ನಕಲಿ Instagram ಖಾತೆಗಳು', 'दोस्तों से पैसे मांगने वाले नकली Instagram खाते')}</span>
            </li>
          </ul>

          <div className="pt-2">
            <button
              onClick={() => setCurrentTab('learn')}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              {pickLang(lang, 'Start Student Lessons', 'ವಿದ್ಯಾರ್ಥಿ ಪಾಠಗಳನ್ನು ಪ್ರಾರಂಭಿಸಿ', 'छात्र पाठ शुरू करें')} <ArrowRight className="w-3.5 h-3.5" />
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
              {pickLang(lang, 'For Senior Citizens', 'ಹಿರಿಯ ನಾಗರಿಕರಿಗಾಗಿ', 'वरिष्ठ नागरिकों के लिए')}
            </span>
          </div>

          <div>
            <h3 className={`font-black text-slate-900 ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
              {pickLang(lang, 'Senior Citizen Protection Zone', 'ಹಿರಿಯ ನಾಗರಿಕರ ರಕ್ಷಣಾ ವಲಯ', 'वरिष्ठ नागरिक सुरक्षा क्षेत्र')}
            </h3>
            <p className="text-slate-600 text-xs md:text-sm mt-1 leading-relaxed">
              {pickLang(
                lang,
                'Targeted by electricity cutoff panic, pension KYC calls, AnyDesk screen-sharing tricks, and digital arrest threats.',
                'ವಿದ್ಯುತ್ ಕಡಿತದ ಭಯ, ಪಿಂಚಣಿ KYC ಕರೆಗಳು, AnyDesk ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ತಂತ್ರಗಳು ಮತ್ತು ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಬೆದರಿಕೆಗಳಿಂದ ರಕ್ಷಣೆ.',
                'बिजली कटने के डर, पेंशन KYC कॉल, AnyDesk स्क्रीन-शेयरिंग चालों और डिजिटल अरेस्ट धमकियों से सुरक्षा।'
              )}
            </p>
          </div>

          <ul className="space-y-2 text-xs text-slate-700">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{pickLang(lang, 'Electricity disconnection & bill update SMS traps', 'ವಿದ್ಯುತ್ ಕಡಿತ ಮತ್ತು ಬಿಲ್ ಅಪ್‌ಡೇಟ್ SMS ಬಲೆಗಳು', 'बिजली कनेक्शन कटने और बिल अपडेट SMS के जाल')}</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{pickLang(lang, 'Fake bank managers demanding OTPs for pension & KYC', 'ಪಿಂಚಣಿ ಮತ್ತು KYC ಗಾಗಿ OTP ಕೇಳುವ ನಕಲಿ ಬ್ಯಾಂಕ್ ಮ್ಯಾನೇಜರ್‌ಗಳು', 'पेंशन और KYC के लिए OTP मांगने वाले नकली बैंक मैनेजर')}</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{pickLang(lang, 'AnyDesk & TeamViewer remote screen-sharing requests', 'AnyDesk ಮತ್ತು TeamViewer ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ವಿನಂತಿಗಳು', 'AnyDesk और TeamViewer रिमोट स्क्रीन-शेयरिंग अनुरोध')}</span>
            </li>
          </ul>

          <div className="pt-2">
            <button
              onClick={() => setCurrentTab('scams')}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              {pickLang(lang, 'Explore Senior Safe Practices', 'ಹಿರಿಯರ ಸುರಕ್ಷತಾ ಅಭ್ಯಾಸಗಳನ್ನು ನೋಡಿ', 'वरिष्ठ सुरक्षा उपाय देखें')} <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Common Scam Modus Operandi Feed */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <h3 className={`font-black text-slate-900 ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
                {pickLang(
                  lang,
                  'Common Scam Alerts & Modus Operandi',
                  'ಪ್ರಸ್ತುತ ನಡೆಯುತ್ತಿರುವ ಪ್ರಮುಖ ವಂಚನೆಗಳು',
                  'प्रमुख घोटाला अलर्ट और कार्यप्रणाली'
                )}
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {pickLang(
                lang,
                'Widespread fraud patterns reported for public awareness and education.',
                'ಸಾರ್ವಜನಿಕ ಜಾಗೃತಿ ಮತ್ತು ಶಿಕ್ಷಣಕ್ಕಾಗಿ ಸಾಮಾನ್ಯ ವಂಚನೆ ಮಾದರಿಗಳು.',
                'जन जागरूकता और शिक्षा के लिए सामान्य धोखाधड़ी के तरीके।'
              )}
            </p>
          </div>

          <button
            onClick={() => setCurrentTab('checker')}
            className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer self-start sm:self-center"
          >
            {pickLang(lang, 'Check a Suspicious Message', 'ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ', 'संदिग्ध संदेश जांचें')} <ArrowRight className="w-3.5 h-3.5" />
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
                  {pickLang(lang, alert.title, alert.titleKn, alert.titleHi)}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {alert.desc}
                </p>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200/80 text-[11px] text-slate-700">
                <strong className="text-emerald-700 font-bold">
                  {pickLang(lang, 'Action: ', 'ಕ್ರಮ: ', 'सलाह: ')}
                </strong>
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
          <h4 className="font-bold text-slate-900 text-sm">
            {pickLang(lang, '1. Never Share OTP', '1. OTP ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ', '1. OTP कभी साझा न करें')}
          </h4>
          <p className="text-[11px] text-slate-500 mt-1">
            {pickLang(lang, 'Banks never ask for OTPs over phone or chat.', 'ಬ್ಯಾಂಕ್‌ಗಳು ಎಂದಿಗೂ ಫೋನ್ ಅಥವಾ ಚಾಟ್‌ನಲ್ಲಿ OTP ಕೇಳುವುದಿಲ್ಲ.', 'बैंक कभी भी फोन या चैट पर OTP नहीं मांगते।')}
          </p>
        </div>

        <div
          onClick={() => setCurrentTab('learn')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform">
            <QrCode className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-900 text-sm">
            {pickLang(lang, '2. QR Codes Only Pay', '2. QR ಕೋಡ್ ಪಾವತಿಗೆ ಮಾತ್ರ', '2. QR कोड केवल भुगतान के लिए')}
          </h4>
          <p className="text-[11px] text-slate-500 mt-1">
            {pickLang(lang, 'Never scan or enter PIN to receive money.', 'ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಡಿ ಅಥವಾ PIN ಹಾಕಬೇಡಿ.', 'पैसे लेने के लिए कभी स्कैन न करें और PIN न डालें।')}
          </p>
        </div>

        <div
          onClick={() => setCurrentTab('tips')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform">
            <Smartphone className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-900 text-sm">
            {pickLang(lang, '3. No Screen Sharing', '3. ಸ್ಕ್ರೀನ್ ಶೇರಿಂಗ್ ಬೇಡ', '3. स्क्रीन शेयरिंग न करें')}
          </h4>
          <p className="text-[11px] text-slate-500 mt-1">
            {pickLang(lang, 'Never install AnyDesk on call from a stranger.', 'ಅಪರಿಚಿತರ ಕರೆಯ ಮೇಲೆ AnyDesk ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.', 'अजनबी के कहने पर AnyDesk इंस्टॉल न करें।')}
          </p>
        </div>

        <div
          onClick={() => setCurrentTab('sos')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform">
            <PhoneCall className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-900 text-sm">
            {pickLang(lang, '4. Dial 1930 Helpline', '4. 1930 ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ', '4. 1930 हेल्पलाइन पर कॉल करें')}
          </h4>
          <p className="text-[11px] text-slate-500 mt-1">
            {pickLang(
              lang,
              'Report immediately to improve freezing chances; report even after 2 hours.',
              'ಹಣ ತಡೆಹಿಡಿಯುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚಿಸಲು ತಕ್ಷಣ ವರದಿ ಮಾಡಿ; 2 ಗಂಟೆ ನಂತರವೂ ವರದಿ ಮಾಡಿ.',
              'फ्रीज की संभावना बढ़ाने हेतु तुरंत रिपोर्ट करें; 2 घंटे बाद भी रिपोर्ट करें।'
            )}
          </p>
        </div>
      </div>
    </div>
  );
};
