import React, { useMemo } from 'react';
import { Award, Printer, Shield, X } from 'lucide-react';
import { Language } from '../types';
import { pickLang } from '../data/translations';

interface CertificateModalProps {
  userName: string;
  score: number;
  totalQuestions: number;
  lang?: Language;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  userName,
  score,
  totalQuestions,
  lang = 'en',
  onClose,
}) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  const locale = lang === 'kn' ? 'kn-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
  const certDate = new Date().toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  const certId = useMemo(() => Math.floor(100000 + Math.random() * 900000), []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 md:p-10 shadow-2xl relative border-8 border-slate-100 max-h-[95vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Printable Certificate Frame */}
        <div className="border-4 border-double border-amber-600/40 p-6 md:p-8 rounded-2xl bg-gradient-to-b from-amber-50/30 via-white to-amber-50/20 text-center relative overflow-hidden">
          {/* Watermark Logo */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
            <Shield className="w-96 h-96 text-blue-900" />
          </div>

          {/* Header */}
          <div className="space-y-2">
            <div className="w-16 h-16 bg-gradient-to-tr from-blue-700 to-indigo-800 text-white rounded-2xl flex items-center justify-center mx-auto shadow-md">
              <Shield className="w-9 h-9" />
            </div>
            <p className="text-xs uppercase font-extrabold tracking-[0.25em] text-blue-900">
              {pickLang(
                lang,
                'CyberShield Digital Literacy Community Initiative',
                'ಸೈಬರ್ ಶೀಲ್ಡ್ ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತಾ ಸಮುದಾಯ ಯೋಜನೆ',
                'CyberShield डिजिटल साक्षरता सामुदायिक पहल'
              )}
            </p>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight font-serif">
              {pickLang(
                lang,
                'CERTIFICATE OF CYBER AWARENESS',
                'ಸೈಬರ್ ಜಾಗೃತಿ ಪ್ರಮಾಣಪತ್ರ',
                'साइबर जागरूकता प्रमाणपत्र'
              )}
            </h2>
            <p className="text-xs text-slate-500 italic">
              {pickLang(
                lang,
                'Recognizing proactive digital safety and online fraud vigilance',
                'ಸಕ್ರಿಯ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆ ಮತ್ತು ಆನ್‌ಲೈನ್ ವಂಚನೆ ಜಾಗೃತಿಯನ್ನು ಗುರುತಿಸುತ್ತಾ',
                'सक्रिय डिजिटल सुरक्षा और ऑनलाइन धोखाधड़ी सतर्कता के सम्मान में'
              )}
            </p>
          </div>

          {/* Body */}
          <div className="my-8 space-y-4">
            <p className="text-xs text-slate-600">
              {pickLang(lang, 'This is proudly awarded to', 'ಈ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಹೆಮ್ಮೆಯಿಂದ ನೀಡಲಾಗುತ್ತಿದೆ', 'यह सम्मानपूर्वक प्रदान किया जाता है')}
            </p>
            <h3 className="text-2xl md:text-3xl font-black text-blue-950 underline decoration-amber-400 underline-offset-8">
              {userName || pickLang(lang, 'Citizen Cyber Guardian', 'ನಾಗರಿಕ ಸೈಬರ್ ರಕ್ಷಕ', 'नागरिक साइबर रक्षक')}
            </h3>
            <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed pt-2">
              {pickLang(
                lang,
                'for successfully completing the CyberShield Fraud Detection and Digital Safety Evaluation with a score of',
                'ಸೈಬರ್ ಶೀಲ್ಡ್ ವಂಚನೆ ಪತ್ತೆ ಮತ್ತು ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಮೌಲ್ಯಮಾಪನವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಪೂರ್ಣಗೊಳಿಸಿದ ಅಂಕ:',
                'CyberShield धोखाधड़ी पहचान और डिजिटल सुरक्षा मूल्यांकन को सफलतापूर्वक पूर्ण करने पर प्राप्त स्कोर:'
              )}{' '}
              <strong className="text-emerald-700 font-bold">{score}/{totalQuestions} ({percentage}%)</strong>
              {pickLang(
                lang,
                ', demonstrating proficiency in detecting OTP phishing, UPI QR scams, fake customer care traps, and emergency reporting.',
                ' — OTP ಫಿಶಿಂಗ್, UPI QR ವಂಚನೆ, ನಕಲಿ ಕಸ್ಟಮರ್ ಕೇರ್ ಬಲೆಗಳು ಮತ್ತು ತುರ್ತು ವರದಿ ಮಾಡುವ ಅರಿವನ್ನು ಪ್ರದರ್ಶಿಸಿದ್ದಾರೆ.',
                ' — OTP फ़िशिंग, UPI QR घोटाले, नकली कस्टमर केयर जाल और आपातकालीन रिपोर्टिंग की समझ प्रदर्शित की।'
              )}
            </p>
          </div>

          {/* Certificate Badge and Signatures */}
          <div className="grid grid-cols-3 items-end pt-6 border-t border-amber-200 text-left">
            <div>
              <p className="text-[11px] font-bold text-slate-700">
                {pickLang(lang, 'Date of Issue:', 'ನೀಡಿದ ದಿನಾಂಕ:', 'जारी करने की तिथि:')}
              </p>
              <p className="text-xs font-semibold text-slate-900">{certDate}</p>
              <p className="text-[10px] text-slate-400 mt-1">ID: CS-2026-{certId}</p>
            </div>

            <div className="flex justify-center">
              <div className="w-20 h-20 rounded-full border-2 border-amber-500 bg-amber-50 flex flex-col items-center justify-center text-amber-800 shadow-inner">
                <Award className="w-8 h-8 text-amber-600" />
                <span className="text-[9px] font-black uppercase tracking-wider mt-0.5">
                  {pickLang(lang, 'VERIFIED', 'ಪರಿಶೀಲಿತ', 'सत्यापित')}
                </span>
              </div>
            </div>

            <div className="text-right">
              <p className="text-xs font-serif italic text-blue-950 font-bold">CyberShield CSE Project</p>
              <p className="text-[10px] text-slate-600">
                {pickLang(lang, 'Dept. of Computer Science & Engg.', 'ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ & ಇಂಜಿ. ವಿಭಾಗ', 'कंप्यूटर साइंस एवं इंजी. विभाग')}
              </p>
              <p className="text-[10px] font-bold text-emerald-700">
                {pickLang(lang, 'Community Project Initiative', 'ಸಮುದಾಯ ಯೋಜನೆ', 'सामुदायिक परियोजना')}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-end gap-3 mt-6">
          <button
            onClick={handlePrint}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" /> {pickLang(lang, 'Print / Save as PDF', 'ಪ್ರಿಂಟ್ / PDF ಉಳಿಸಿ', 'प्रिंट / PDF सेव करें')}
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-all"
          >
            {pickLang(lang, 'Close', 'ಮುಚ್ಚಿ', 'बंद करें')}
          </button>
        </div>
      </div>
    </div>
  );
};
