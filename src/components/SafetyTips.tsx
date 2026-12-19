import React from 'react';
import { Lock, Key, QrCode, Shield, Smartphone, Users, GraduationCap, Volume2, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { speakText } from '../utils/tts';

interface SafetyTipsProps {
  seniorMode: boolean;
  lang: Language;
}

export const SafetyTips: React.FC<SafetyTipsProps> = ({ seniorMode, lang }) => {
  const tipsCategories = [
    {
      id: 'otp',
      title: '1. The 4 OTP Commandments',
      titleKn: '೧. ಒಟಿಪಿ (OTP) ಭದ್ರತೆಯ ಮುಖ್ಯ ನಿಯಮಗಳು',
      icon: Key,
      color: 'blue',
      tips: [
        'An OTP is like a digital signature on a blank cheque — never speak it aloud to anyone.',
        'Banks, RBI, TRAI, and Police NEVER call customers to ask for OTP numbers.',
        'Read the SMS carefully: Every bank SMS explicitly says "Do not share this OTP with anyone".',
        'If someone says "Say OTP to cancel the fraudulent transaction" — they are lying to steal your funds!'
      ]
    },
    {
      id: 'upi',
      title: '2. UPI & Digital Payments Golden Rules',
      titleKn: '೨. ಯುಪಿಐ ಮತ್ತು ಡಿಜಿಟಲ್ ಪಾವತಿಗಳ ನಿಯಮಗಳು',
      icon: QrCode,
      color: 'emerald',
      tips: [
        'To RECEIVE money into your bank, you NEVER need to enter your UPI PIN.',
        'Scanning a QR code always means PAYING out money, never receiving cashback or advances.',
        'Do not click "Approve" on unknown Collect Requests in PhonePe, GPay, or Paytm.',
        'Keep separate bank accounts: Keep primary savings in an account without UPI activated, and use a secondary account with smaller balance for daily UPI payments.'
      ]
    },
    {
      id: 'password',
      title: '3. Strong Passwords & 2FA',
      titleKn: '೩. ಬಲವಾದ ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತು ಸುರಕ್ಷತೆ',
      icon: Lock,
      color: 'purple',
      tips: [
        'Do not use easily guessable passwords like your name, birth year, or "123456".',
        'Use passphrases of 3-4 random words (e.g., "MangoTreeCoffeeSky99#").',
        'Never write banking PINs on the back of your ATM card or in phone contacts.',
        'Enable 2-Step Verification on WhatsApp, Google, and Instagram accounts.'
      ]
    },
    {
      id: 'social',
      title: '4. Social Media & Privacy Defense',
      titleKn: '೪. ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ ಗೌಪ್ಯತೆ ರಕ್ಷಣೆ',
      icon: Users,
      color: 'amber',
      tips: [
        'Lock your Facebook and Instagram profiles so strangers cannot copy photos to impersonate you.',
        'If a friend or relative messages on Instagram asking for emergency money, CALL THEM on voice call first.',
        'Beware of fake job ads or Telegram groups promising quick money for liking YouTube videos.',
        'Never post pictures of your airline boarding pass, Aadhaar card, or exam hall tickets online.'
      ]
    },
    {
      id: 'seniors',
      title: '5. Senior Citizen Special Guidelines',
      titleKn: '೫. ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ವಿಶೇಷ ಸುರಕ್ಷತಾ ಸಲಹೆಗಳು',
      icon: Shield,
      color: 'rose',
      tips: [
        'Rule of 10 Minutes: Never take any financial decision in a hurry while on a phone call.',
        'If a caller mentions "Police", "Arrest", "Customs", or "Electricity Cutoff", immediately hang up and inform your children or trusted neighbor.',
        'Do not install AnyDesk or TeamViewer on your phone at anyone\'s instruction.',
        'Visit your home branch physically if you have any questions about pension or KYC.'
      ]
    },
    {
      id: 'students',
      title: '6. Student Campus Digital Hygiene',
      titleKn: '೬. ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಡಿಜಿಟಲ್ ಸಲಹೆಗಳು',
      icon: GraduationCap,
      color: 'indigo',
      tips: [
        'Avoid doing net banking or typing sensitive passwords on public, open college Wi-Fi networks.',
        'Do not download modified or cracked APKs (e.g., GB WhatsApp, free streaming apps) as they harbor spyware.',
        'Be wary of unverified scholarship and exam portal links circulating on college WhatsApp groups.',
        'Remember: Genuine companies will never demand registration fees or training deposits to give you an internship.'
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Shield className="w-3.5 h-3.5" />
              Cyber Hygiene Handbook
            </div>
            <h2 className={`font-black text-slate-900 ${seniorMode ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}>
              {lang === 'kn' ? 'ಸೈಬರ್ ಸುರಕ್ಷತೆಯ ಸುವರ್ಣ ನಿಯಮಗಳು' : 'The Golden Rules of Everyday Cyber Safety'}
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-2xl">
              Easy-to-remember safety rules curated for daily digital interactions across banking, messaging, mobile apps, and social platforms.
            </p>
          </div>

          <button
            onClick={() => speakText(
              "Here are the core cyber safety tips: Never share your OTP, never enter UPI PIN to receive money, do not install remote apps, and report scams immediately to 1930.",
              lang
            )}
            className="px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold rounded-xl flex items-center gap-2 transition-all self-start"
          >
            <Volume2 className="w-4 h-4" />
            Listen Summary
          </button>
        </div>
      </div>

      {/* Grid of Tip Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tipsCategories.map((cat) => {
          const IconComp = cat.icon;
          return (
            <div
              key={cat.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800 font-bold">
                    <IconComp className="w-5 h-5 text-blue-600" />
                  </div>
                  <button
                    onClick={() => speakText(`${cat.title}. ${cat.tips.join('. ')}`, lang)}
                    className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors"
                    title="Read Aloud"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <h3 className={`font-black text-slate-900 mb-3 ${seniorMode ? 'text-xl' : 'text-base'}`}>
                  {lang === 'kn' ? cat.titleKn : cat.title}
                </h3>

                <ul className="space-y-2.5">
                  {cat.tips.map((tip, idx) => (
                    <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className={`leading-relaxed ${seniorMode ? 'text-sm font-medium text-slate-900' : ''}`}>
                        {tip}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
