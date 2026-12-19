import React, { useState } from 'react';
import { PhoneCall, AlertCircle, ShieldAlert, CheckCircle2, Copy, Check, Clock, ExternalLink, Volume2, LifeBuoy } from 'lucide-react';
import { Language } from '../types';
import { speakText } from '../utils/tts';
import { getTranslation, pickLang } from '../data/translations';

interface EmergencyHelpProps {
  seniorMode: boolean;
  lang: Language;
}

export const EmergencyHelp: React.FC<EmergencyHelpProps> = ({ seniorMode, lang }) => {
  const t = getTranslation(lang);
  const [copiedNumber, setCopiedNumber] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState<'upi_loss' | 'otp_leak' | 'remote_app' | 'digital_arrest'>('upi_loss');

  const handleCopy1930 = () => {
    navigator.clipboard.writeText('1930');
    setCopiedNumber(true);
    setTimeout(() => setCopiedNumber(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Red Alert Banner: The 1930 Helpline */}
      <div className="bg-gradient-to-r from-red-600 to-rose-700 text-white rounded-3xl p-6 md:p-8 shadow-lg shadow-red-500/20 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 text-white text-xs font-black uppercase tracking-wider backdrop-blur-xs">
              <ShieldAlert className="w-4 h-4 text-amber-300" />
              {pickLang(
                lang,
                'National Cybercrime Rapid Response',
                'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ತುರ್ತು ಸಹಾಯ',
                'राष्ट्रीय साइबर अपराध त्वरित प्रतिक्रिया'
              )}
            </div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight">
              {pickLang(
                lang,
                'Emergency Cyber Helpline: Dial 1930',
                'ತುರ್ತು ಸೈಬರ್ ಸಹಾಯವಾಣಿ: 1930',
                'आपातकालीन साइबर हेल्पलाइन: 1930 डायल करें'
              )}
            </h2>
            <p className="text-red-100 text-sm max-w-2xl leading-relaxed">
              {t.goldenHourDesc}{' '}
              {pickLang(
                lang,
                'Operated 24x7 by the Ministry of Home Affairs (I4C) in coordination with participating banks and law enforcement.',
                'ಗೃಹ ಸಚಿವಾಲಯದ (I4C) 24x7 ಉಚಿತ ಸಹಾಯವಾಣಿಯನ್ನು ಬ್ಯಾಂಕುಗಳು ಮತ್ತು ಪೊಲೀಸರ ಸಮನ್ವಯದೊಂದಿಗೆ ನಡೆಸಲಾಗುತ್ತದೆ.',
                'गृह मंत्रालय (I4C) द्वारा बैंकों और कानून प्रवर्तन एजेंसियों के समन्वय से 24x7 संचालित निःशुल्क हेल्पलाइन।'
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleCopy1930}
              className="px-6 py-3.5 bg-white text-red-700 hover:bg-red-50 font-black rounded-2xl text-base flex items-center gap-2 shadow-lg transition-all cursor-pointer"
            >
              <PhoneCall className="w-5 h-5 text-red-600" />
              {copiedNumber
                ? pickLang(lang, 'Copied 1930', '1930 ಕಾಪಿ ಆಯಿತು', '1930 कॉपी हुआ')
                : pickLang(lang, 'Dial / Copy 1930', 'ಕರೆ / ಕಾಪಿ 1930', 'डायल / कॉपी 1930')}
            </button>

            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 bg-red-900/60 hover:bg-red-900/80 text-white font-bold rounded-2xl text-xs flex items-center gap-1.5 border border-red-400/40 transition-all"
            >
              cybercrime.gov.in <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => speakText(
                `${t.goldenHourDesc} ${pickLang(
                  lang,
                  'Also inform your bank immediately and file a complaint on cybercrime.gov.in.',
                  'ತಕ್ಷಣ ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ಗೂ ಮಾಹಿತಿ ನೀಡಿ ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ.',
                  'तुरंत अपने बैंक को भी सूचित करें और cybercrime.gov.in पर शिकायत दर्ज करें।'
                )}`,
                lang
              )}
              className="p-3.5 bg-white/20 hover:bg-white/30 text-white rounded-2xl transition-all"
              title={pickLang(lang, 'Listen Audio', 'ಧ್ವನಿ ಆಲಿಸಿ', 'ऑडियो सुनें')}
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* The Golden Hour Rule Explanation */}
      <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start gap-5">
        <div className="w-14 h-14 bg-amber-500 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-md shadow-amber-500/20">
          <Clock className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-black text-amber-950">
              {pickLang(
                lang,
                'The "Golden Hour" Protocol (First 2 Hours)',
                'ಏನಿದು "ಗೋಲ್ಡನ್ ಅವರ್" (ಮೊದಲ 2 ಗಂಟೆಗಳು)?',
                '"गोल्डन ऑवर" प्रोटोकॉल (पहले 2 घंटे)'
              )}
            </h3>
            <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-900">
              {pickLang(lang, 'Crucial', 'ಅತಿ ಮುಖ್ಯ', 'महत्वपूर्ण')}
            </span>
          </div>
          <p className="text-xs text-amber-900 leading-relaxed font-medium">
            <strong>{t.goldenHourBanner}</strong>{' '}
            {pickLang(
              lang,
              'When cybercriminals steal money via UPI or Net Banking, they often move funds rapidly across intermediate accounts before withdrawal. Early reporting helps authorities and banks attempt to put a hold on suspicious transfers. However, recovery is not guaranteed, and you should still report fraud even after two hours by calling 1930 or filing a complaint on cybercrime.gov.in.',
              'ವಂಚಕರು UPI ಅಥವಾ ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಮೂಲಕ ಕದ್ದ ಹಣವನ್ನು ಬೇಗನೆ ಬೇರೆ ಖಾತೆಗಳಿಗೆ ವರ್ಗಾಯಿಸುತ್ತಾರೆ. ಬೇಗನೆ ದೂರು ನೀಡುವುದರಿಂದ ಪೊಲೀಸರು ಮತ್ತು ಬ್ಯಾಂಕುಗಳು ಅನುಮಾನಾಸ್ಪದ ವರ್ಗಾವಣೆಯನ್ನು ತಡೆಹಿಡಿಯಲು ಪ್ರಯತ್ನಿಸಬಹುದು. ಆದರೆ ಹಣ ಮರಳಿ ಸಿಗುವುದು ಖಚಿತವಲ್ಲ, ಮತ್ತು ಎರಡು ಗಂಟೆಗಳು ಕಳೆದ ನಂತರವೂ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಬೇಕು.',
              'साइबर अपराधी UPI या नेट बैंकिंग से चोरी किए गए पैसे को तेजी से अलग-अलग खातों में ट्रांसफर करते हैं। जल्दी रिपोर्ट करने से पुलिस और बैंक संदिग्ध लेनदेन को रोकने की कोशिश कर सकते हैं। हालाँकि, वसूली की गारंटी नहीं होती है, और दो घंटे बीत जाने के बाद भी आपको 1930 पर कॉल करके या cybercrime.gov.in पर धोखाधड़ी की रिपोर्ट अवश्य करनी चाहिए।'
            )}
          </p>
        </div>
      </div>

      {/* Incident Triage Wizard */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
        <div>
          <h3 className={`font-black text-slate-900 ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
            {pickLang(
              lang,
              'Incident Triage: What just happened to you?',
              'ನಿಮ್ಮೊಂದಿಗೆ ಏನು ಸಂಭವಿಸಿದೆ? ತಕ್ಷಣದ ಪರಿಹಾರ ಮಾರ್ಗಸೂಚಿ:',
              'घटना की जांच: आपके साथ अभी क्या हुआ?'
            )}
          </h3>
          <p className="text-slate-600 text-xs mt-1">
            {pickLang(
              lang,
              'Select your scenario below for step-by-step containment instructions.',
              'ಹಂತ-ಹಂತದ ಸುರಕ್ಷತಾ ಕ್ರಮಗಳಿಗಾಗಿ ಕೆಳಗಿನ ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.',
              'चरण-दर-चरण बचाव निर्देशों के लिए नीचे अपनी स्थिति चुनें।'
            )}
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            onClick={() => setSelectedIncident('upi_loss')}
            className={`p-3.5 rounded-xl border text-left font-bold text-xs transition-all ${
              selectedIncident === 'upi_loss'
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            {pickLang(lang, '💸 Transferred Money via UPI', '💸 UPI ಮೂಲಕ ಹಣ ಕಳುಹಿಸಿದ್ದೀರಿ', '💸 UPI से पैसे ट्रांसफर किए')}
          </button>

          <button
            onClick={() => setSelectedIncident('otp_leak')}
            className={`p-3.5 rounded-xl border text-left font-bold text-xs transition-all ${
              selectedIncident === 'otp_leak'
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            {pickLang(lang, '🔑 Shared Bank OTP / Password', '🔑 ಬ್ಯಾಂಕ್ OTP / ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಂಡಿದ್ದೀರಿ', '🔑 बैंक OTP / पासवर्ड साझा किया')}
          </button>

          <button
            onClick={() => setSelectedIncident('remote_app')}
            className={`p-3.5 rounded-xl border text-left font-bold text-xs transition-all ${
              selectedIncident === 'remote_app'
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            {pickLang(lang, '📱 Installed AnyDesk / Unknown APK', '📱 AnyDesk / ಅಪರಿಚಿತ APK ಇನ್‌ಸ್ಟಾಲ್ ಆಗಿದೆ', '📱 AnyDesk / अनजान APK इंस्टॉल किया')}
          </button>

          <button
            onClick={() => setSelectedIncident('digital_arrest')}
            className={`p-3.5 rounded-xl border text-left font-bold text-xs transition-all ${
              selectedIncident === 'digital_arrest'
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            {pickLang(lang, '👮 Police / Digital Arrest Threat', '👮 ಪೊಲೀಸ್ / ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಬೆದರಿಕೆ', '👮 पुलिस / डिजिटल अरेस्ट धमकी')}
          </button>
        </div>

        {/* Action Checklist for Active Scenario */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
          {selectedIncident === 'upi_loss' && (
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                {pickLang(
                  lang,
                  'Action Plan: You Sent Money via UPI to a Scammer',
                  'ಕಾರ್ಯಯೋಜನೆ: ನೀವು ವಂಚಕರಿಗೆ UPI ಮೂಲಕ ಹಣ ಕಳುಹಿಸಿದ್ದೀರಿ',
                  'कार्य योजना: आपने ठग को UPI से पैसे भेज दिए हैं'
                )}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-red-600">
                    {pickLang(lang, 'Minute 0 - 15', 'ನಿಮಿಷ 0 - 15', 'मिनट 0 - 15')}
                  </span>
                  <p className="font-bold text-xs text-slate-900">
                    {pickLang(lang, 'Step 1: Note UPI Ref / UTR', 'ಹಂತ 1: UPI ರೆಫರೆನ್ಸ್ / UTR ಬರೆದುಕೊಳ್ಳಿ', 'चरण 1: UPI Ref / UTR नोट करें')}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {pickLang(
                      lang,
                      'Open GPay/PhonePe/Paytm transaction history and copy the 12-digit UTR / UPI Reference Number.',
                      'GPay/PhonePe/Paytm ವಹಿವಾಟು ಇತಿಹಾಸ ತೆರೆದು 12-ಅಂಕಿಯ UTR / UPI ರೆಫರೆನ್ಸ್ ಸಂಖ್ಯೆಯನ್ನು ಕಾಪಿ ಮಾಡಿ.',
                      'GPay/PhonePe/Paytm ट्रांज़ैक्शन हिस्ट्री खोलें और 12-अंकों का UTR / UPI रेफरेंस नंबर कॉपी करें।'
                    )}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-amber-600">
                    {pickLang(lang, 'Minute 15 - 30', 'ನಿಮಿಷ 15 - 30', 'मिनट 15 - 30')}
                  </span>
                  <p className="font-bold text-xs text-slate-900">
                    {pickLang(lang, 'Step 2: Dial 1930', 'ಹಂತ 2: 1930 ಗೆ ಕರೆ ಮಾಡಿ', 'चरण 2: 1930 डायल करें')}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {pickLang(
                      lang,
                      'Share your Bank Name, Account Number, UTR Number, and fraudster UPI ID to improve the chances of freezing and recovering stolen funds (even if more than 2 hours have passed).',
                      'ಕದ್ದ ಹಣವನ್ನು ತಡೆಹಿಡಿಯುವ ಮತ್ತು ಮರಳಿ ಪಡೆಯುವ ಸಾಧ್ಯತೆಗಳನ್ನು ಹೆಚ್ಚಿಸಲು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಹೆಸರು, ಖಾತೆ ಸಂಖ್ಯೆ, UTR ಸಂಖ್ಯೆ ಮತ್ತು ವಂಚಕರ UPI ID ನೀಡಿ (2 ಗಂಟೆ ಕಳೆದಿದ್ದರೂ ದೂರು ನೀಡಿ).',
                      'चोरी हुए धन को फ्रीज करने और वापस पाने की संभावना बढ़ाने के लिए अपना बैंक नाम, खाता नंबर, UTR नंबर और ठग की UPI ID दें (2 घंटे बीत जाने पर भी रिपोर्ट करें)।'
                    )}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-emerald-600">
                    {pickLang(lang, 'Within 24 Hours', '24 ಗಂಟೆಗಳ ಒಳಗೆ', '24 घंटे के भीतर')}
                  </span>
                  <p className="font-bold text-xs text-slate-900">
                    {pickLang(lang, 'Step 3: File on cybercrime.gov.in', 'ಹಂತ 3: cybercrime.gov.in ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಿ', 'चरण 3: cybercrime.gov.in पर शिकायत दर्ज करें')}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {pickLang(
                      lang,
                      'File a formal cyber complaint with transaction screenshots to obtain an official acknowledgment for your bank.',
                      'ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ಗಾಗಿ ಅಧಿಕೃತ ಸ್ವೀಕೃತಿ ಪಡೆಯಲು ವಹಿವಾಟಿನ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳೊಂದಿಗೆ ದೂರು ದಾಖಲಿಸಿ.',
                      'अपने बैंक के लिए आधिकारिक पावती प्राप्त करने हेतु लेनदेन स्क्रीनशॉट के साथ औपचारिक साइबर शिकायत दर्ज करें।'
                    )}
                  </p>
                </div>
              </div>
            </div>
          )}

          {selectedIncident === 'otp_leak' && (
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                {pickLang(
                  lang,
                  'Action Plan: You Accidentally Shared an OTP or Password',
                  'ಕಾರ್ಯಯೋಜನೆ: ನೀವು ತಪ್ಪಾಗಿ OTP ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಂಡಿದ್ದೀರಿ',
                  'कार्य योजना: आपने गलती से OTP या पासवर्ड साझा कर दिया'
                )}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-red-600">
                    {pickLang(lang, 'Immediate', 'ತಕ್ಷಣವೇ', 'तुरंत')}
                  </span>
                  <p className="font-bold text-xs text-slate-900">
                    {pickLang(lang, 'Step 1: Call Bank Card Helpline', 'ಹಂತ 1: ಬ್ಯಾಂಕ್ ಕಾರ್ಡ್ ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ', 'चरण 1: बैंक कार्ड हेल्पलाइन पर कॉल करें')}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {pickLang(
                      lang,
                      "Call your bank's toll-free number (printed on ATM card) and request immediate BLOCK on Debit Card and Net Banking.",
                      'ನಿಮ್ಮ ATM ಕಾರ್ಡ್‌ನ ಹಿಂಭಾಗದಲ್ಲಿರುವ ಬ್ಯಾಂಕ್ ಟೋಲ್-ಫ್ರೀ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಮತ್ತು ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ತಕ್ಷಣ ಬ್ಲಾಕ್ ಮಾಡಿಸಿ.',
                      'अपने ATM कार्ड पर छपे बैंक के टोल-फ्री नंबर पर कॉल करें और डेबिट कार्ड व नेट बैंकिंग तुरंत ब्लॉक करने को कहें।'
                    )}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-amber-600">
                    {pickLang(lang, 'Immediate', 'ತಕ್ಷಣವೇ', 'तुरंत')}
                  </span>
                  <p className="font-bold text-xs text-slate-900">
                    {pickLang(lang, 'Step 2: Change Passwords', 'ಹಂತ 2: ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಬದಲಾಯಿಸಿ', 'चरण 2: पासवर्ड बदलें')}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {pickLang(
                      lang,
                      'From a separate clean device, change your UPI PIN, banking login password, and email password.',
                      'ಮತ್ತೊಂದು ಸುರಕ್ಷಿತ ಸಾಧನದಿಂದ ನಿಮ್ಮ UPI PIN, ಬ್ಯಾಂಕಿಂಗ್ ಲಾಗಿನ್ ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತು ಇಮೇಲ್ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ.',
                      'किसी दूसरे सुरक्षित डिवाइस से अपना UPI PIN, बैंकिंग लॉगिन पासवर्ड और ईमेल पासवर्ड बदलें।'
                    )}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-emerald-600">
                    {pickLang(lang, 'Follow-up', 'ನಂತರದ ಕ್ರಮ', 'आगे की कार्रवाई')}
                  </span>
                  <p className="font-bold text-xs text-slate-900">
                    {pickLang(lang, 'Step 3: Check Account Statement', 'ಹಂತ 3: ಖಾತೆ ವಿವರ ಪರಿಶೀಲಿಸಿ', 'चरण 3: खाता विवरण जांचें')}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {pickLang(
                      lang,
                      'Visit your nearest branch to inspect unauthorized mandates, standing instructions, or pending debits.',
                      'ಅನಧಿಕೃತ ಮ್ಯಾಂಡೇಟ್‌ಗಳು ಅಥವಾ ಕಡಿತಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ನಿಮ್ಮ ಹತ್ತಿರದ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ.',
                      'अनधिकृत मैंडेट, स्टैंडिंग इंस्ट्रक्शन या पेंडिंग डेबिट की जांच के लिए अपनी नजदीकी बैंक शाखा जाएँ।'
                    )}
                  </p>
                </div>
              </div>
            </div>
          )}

          {selectedIncident === 'remote_app' && (
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                {pickLang(
                  lang,
                  'Action Plan: You Installed AnyDesk / TeamViewer / Unknown APK',
                  'ಕಾರ್ಯಯೋಜನೆ: ನೀವು AnyDesk / TeamViewer / ಅಪರಿಚಿತ APK ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿದ್ದೀರಿ',
                  'कार्य योजना: आपने AnyDesk / TeamViewer / अनजान APK इंस्टॉल कर लिया'
                )}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-red-600">
                    {pickLang(lang, 'Step 1: Sever Connectivity', 'ಹಂತ 1: ಇಂಟರ್ನೆಟ್ ಕಡಿತಗೊಳಿಸಿ', 'चरण 1: कनेक्टिविटी बंद करें')}
                  </span>
                  <p className="font-bold text-xs text-slate-900">
                    {pickLang(lang, 'Turn On Airplane Mode', 'ಏರ್‌ಪ್ಲೇನ್ ಮೋಡ್ ಆನ್ ಮಾಡಿ', 'एयरप्लेन मोड चालू करें')}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {pickLang(
                      lang,
                      "Immediately switch off Mobile Data and Wi-Fi. This instantly cuts the scammer's live screen feed.",
                      'ತಕ್ಷಣ ಮೊಬೈಲ್ ಡೇಟಾ ಮತ್ತು Wi-Fi ಆಫ್ ಮಾಡಿ. ಇದರಿಂದ ವಂಚಕರಿಗೆ ನಿಮ್ಮ ಪರದೆ ಕಾಣುವುದು ತಕ್ಷಣ ನಿಲ್ಲುತ್ತದೆ.',
                      'तुरंत मोबाइल डेटा और Wi-Fi बंद करें। इससे ठग का आपकी स्क्रीन तक लाइव एक्सेस तुरंत कट जाता है।'
                    )}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-amber-600">
                    {pickLang(lang, 'Step 2: Uninstall App', 'ಹಂತ 2: ಆಪ್ ಅಳಿಸಿ', 'चरण 2: ऐप अनइंस्टॉल करें')}
                  </span>
                  <p className="font-bold text-xs text-slate-900">
                    {pickLang(lang, 'Remove Remote Software', 'ರಿಮೋಟ್ ಆಪ್ ತೆಗೆದುಹಾಕಿ', 'रिमोट सॉफ्टवेयर हटाएँ')}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {pickLang(
                      lang,
                      'Go to Settings > Apps, locate AnyDesk / QuickSupport / suspicious APK and tap "Uninstall".',
                      'Settings > Apps ಗೆ ಹೋಗಿ AnyDesk / QuickSupport / ಅನುಮಾನಾಸ್ಪದ APK ಹುಡುಕಿ "Uninstall" ಒತ್ತಿ.',
                      'Settings > Apps में जाएँ, AnyDesk / QuickSupport / संदिग्ध APK खोजें और "Uninstall" दबाएँ।'
                    )}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-emerald-600">
                    {pickLang(lang, 'Step 3: Verify Banking Apps', 'ಹಂತ 3: ಬ್ಯಾಂಕಿಂಗ್ ಆಪ್ ಪರಿಶೀಲಿಸಿ', 'चरण 3: बैंकिंग ऐप जांचें')}
                  </span>
                  <p className="font-bold text-xs text-slate-900">
                    {pickLang(lang, 'Reset UPI & Biometrics', 'UPI PIN ಮರುಹೊಂದಿಸಿ', 'UPI और बायोमेट्रिक्स रीसेट करें')}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {pickLang(
                      lang,
                      'Once safe, reset UPI PINs on all payment apps and verify no new devices are linked.',
                      'ಸುರಕ್ಷಿತವಾದ ನಂತರ ಎಲ್ಲಾ ಪಾವತಿ ಆಪ್‌ಗಳಲ್ಲಿ UPI PIN ಬದಲಾಯಿಸಿ ಮತ್ತು ಹೊಸ ಸಾಧನಗಳು ಲಿಂಕ್ ಆಗಿಲ್ಲವೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
                      'सुरक्षित होने पर सभी पेमेंट ऐप के UPI PIN रीसेट करें और जांचें कि कोई नया डिवाइस लिंक न हो।'
                    )}
                  </p>
                </div>
              </div>
            </div>
          )}

          {selectedIncident === 'digital_arrest' && (
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                {pickLang(
                  lang,
                  'Action Plan: Fake Police / CBI / Digital Arrest Video Call',
                  'ಕಾರ್ಯಯೋಜನೆ: ನಕಲಿ ಪೊಲೀಸ್ / CBI / ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ವಿಡಿಯೋ ಕರೆ',
                  'कार्य योजना: नकली पुलिस / CBI / डिजिटल अरेस्ट वीडियो कॉल'
                )}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-red-600">
                    {pickLang(lang, 'Immediate', 'ತಕ್ಷಣವೇ', 'तुरंत')}
                  </span>
                  <p className="font-bold text-xs text-slate-900">
                    {pickLang(lang, 'Step 1: Hang Up The Call', 'ಹಂತ 1: ಕರೆಯನ್ನು ಕಟ್ ಮಾಡಿ', 'चरण 1: कॉल काट दें')}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {pickLang(
                      lang,
                      'Disconnect immediately! There is no legal provision for arrest over Skype or WhatsApp video call in India.',
                      'ತಕ್ಷಣ ಕರೆ ಕಡಿತಗೊಳಿಸಿ! ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ Skype ಅಥವಾ WhatsApp ವಿಡಿಯೋ ಕರೆ ಮೂಲಕ ಬಂಧಿಸುವ ವ್ಯವಸ್ಥೆ ಇಲ್ಲ.',
                      'तुरंत कॉल काट दें! भारत में Skype या WhatsApp वीडियो कॉल पर गिरफ्तारी का कोई कानूनी प्रावधान नहीं है।'
                    )}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-amber-600">
                    {pickLang(lang, 'DO NOT SEND', 'ಕಳುಹಿಸಬೇಡಿ', 'न भेजें')}
                  </span>
                  <p className="font-bold text-xs text-slate-900">
                    {pickLang(lang, 'Step 2: Never Transfer Money', 'ಹಂತ 2: ಎಂದಿಗೂ ಹಣ ವರ್ಗಾಯಿಸಬೇಡಿ', 'चरण 2: कभी पैसे ट्रांसफर न करें')}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {pickLang(
                      lang,
                      'No judge or police officer will ever ask you to deposit money into a "verification account" or "RBI locker".',
                      'ಯಾವುದೇ ನ್ಯಾಯಾಧೀಶರು ಅಥವಾ ಪೊಲೀಸ್ ಅಧಿಕಾರಿ ಹಣವನ್ನು "ಪರಿಶೀಲನಾ ಖಾತೆ" ಅಥವಾ "RBI ಲಾಕರ್"ಗೆ ಹಾಕಲು ಕೇಳುವುದಿಲ್ಲ.',
                      'कोई भी जज या पुलिस अधिकारी आपसे "वेरिफिकेशन खाते" या "RBI लॉकर" में पैसे जमा करने को नहीं कहेगा।'
                    )}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-emerald-600">
                    {pickLang(lang, 'Report', 'ವರದಿ ಮಾಡಿ', 'रिपोर्ट करें')}
                  </span>
                  <p className="font-bold text-xs text-slate-900">
                    {pickLang(lang, 'Step 3: Report on Chakshu Portal', 'ಹಂತ 3: ಚಕ್ಷು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೂರು ನೀಡಿ', 'चरण 3: चक्षु पोर्टल पर रिपोर्ट करें')}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {pickLang(
                      lang,
                      "Report the scammer's phone number on the government Chakshu portal (sancharsaathi.gov.in) so authorities can take action.",
                      'ಅಧಿಕಾರಿಗಳು ಕ್ರಮ ಕೈಗೊಳ್ಳಲು ಸರ್ಕಾರದ ಚಕ್ಷು ಪೋರ್ಟಲ್ (sancharsaathi.gov.in) ನಲ್ಲಿ ವಂಚಕರ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ವರದಿ ಮಾಡಿ.',
                      'ठग के फोन नंबर की रिपोर्ट सरकारी चक्षु पोर्टल (sancharsaathi.gov.in) पर करें ताकि अधिकारी कार्रवाई कर सकें।'
                    )}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Evidence Checklist for Filing Cyber Complaint */}
        <div className="border-t border-slate-100 pt-6">
          <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 mb-3">
            {pickLang(
              lang,
              'Checklist: Documents to keep ready when filing a 1930 / cybercrime.gov.in complaint:',
              'ಪರಿಶೀಲನಾ ಪಟ್ಟಿ: 1930 / cybercrime.gov.in ದೂರು ಸಲ್ಲಿಸಲು ಸಿದ್ಧವಿರಬೇಕಾದ ದಾಖಲೆಗಳು:',
              'चेकलिस्ट: 1930 / cybercrime.gov.in शिकायत दर्ज करते समय तैयार रखने योग्य दस्तावेज़:'
            )}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs text-slate-700">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-start gap-2">
              <span className="text-blue-600 font-bold">✔</span>
              <span>
                {pickLang(
                  lang,
                  '12-digit UTR / UPI Transaction Reference IDs',
                  '12-ಅಂಕಿಯ UTR / UPI ವಹಿವಾಟು ರೆಫರೆನ್ಸ್ ಸಂಖ್ಯೆಗಳು',
                  '12-अंकों की UTR / UPI ट्रांज़ैक्शन रेफरेंस ID'
                )}
              </span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-start gap-2">
              <span className="text-blue-600 font-bold">✔</span>
              <span>
                {pickLang(
                  lang,
                  'Screenshots of SMS / WhatsApp chats with Scammer',
                  'ವಂಚಕರೊಂದಿಗಿನ SMS / WhatsApp ಚಾಟ್ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು',
                  'ठग के साथ SMS / WhatsApp चैट के स्क्रीनशॉट'
                )}
              </span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-start gap-2">
              <span className="text-blue-600 font-bold">✔</span>
              <span>
                {pickLang(
                  lang,
                  'Bank Account statement showing debit entry',
                  'ಹಣ ಕಡಿತವಾದ ಬ್ಯಾಂಕ್ ಖಾತೆ ಸ್ಟೇಟ್‌ಮೆಂಟ್',
                  'डेबिट प्रविष्टि दिखाने वाला बैंक खाता विवरण'
                )}
              </span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-start gap-2">
              <span className="text-blue-600 font-bold">✔</span>
              <span>
                {pickLang(
                  lang,
                  "Scammer's Phone Number, UPI ID, or Website URL",
                  'ವಂಚಕರ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ, UPI ID ಅಥವಾ ವೆಬ್‌ಸೈಟ್ URL',
                  'ठग का फोन नंबर, UPI ID या वेबसाइट URL'
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
