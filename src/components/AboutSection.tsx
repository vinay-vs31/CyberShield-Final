import React from 'react';
import { teamMembers } from '../data/scamsData';
import { Mail, GraduationCap, Users, ShieldCheck, Code, Award, CheckCircle2, Layers } from 'lucide-react';
import { Language } from '../types';
import { pickLang } from '../data/translations';

interface AboutSectionProps {
  seniorMode: boolean;
  lang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ seniorMode, lang }) => {
  return (
    <div className="space-y-8">
      {/* Project Overview Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
          <GraduationCap className="w-4 h-4" />
          {pickLang(
            lang,
            'CSE Mini Project • Community Project',
            'CSE ಮಿನಿ ಪ್ರಾಜೆಕ್ಟ್ • ಸಮುದಾಯ ಯೋಜನೆ',
            'CSE मिनी प्रोजेक्ट • सामुदायिक परियोजना'
          )}
        </div>
        <h2 className="text-2xl md:text-3xl font-black text-slate-900">
          {pickLang(
            lang,
            'CyberShield: Cyber Safety and Digital Fraud Awareness Application',
            'ಸೈಬರ್ ಶೀಲ್ಡ್: ಸೈಬರ್ ಸುರಕ್ಷತೆ ಮತ್ತು ಡಿಜಿಟಲ್ ವಂಚನೆ ಜಾಗೃತಿ ಅಪ್ಲಿಕೇಶನ್',
            'CyberShield: साइबर सुरक्षा और डिजिटल धोखाधड़ी जागरूकता एप्लिकेशन'
          )}
        </h2>
        <p className="text-slate-600 text-sm leading-relaxed max-w-3xl">
          {pickLang(
            lang,
            'An interactive, accessibility-focused web application engineered to protect vulnerable demographics—specifically college students and senior citizens—from sophisticated cyber fraud such as OTP extortion, UPI QR deception, job scams, fake customer helplines, and digital arrest threats.',
            'ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಹಿರಿಯ ನಾಗರಿಕರನ್ನು OTP ವಂಚನೆ, UPI QR ಮೋಸ, ನಕಲಿ ಉದ್ಯೋಗ ಜಾಹೀರಾತುಗಳು, ನಕಲಿ ಕಸ್ಟಮರ್ ಕೇರ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಬೆದರಿಕೆಗಳಿಂದ ರಕ್ಷಿಸಲು ರೂಪಿಸಲಾದ ಸರಳ, ಸುಲಭವಾಗಿ ಬಳಸಬಹುದಾದ ವೆಬ್ ಅಪ್ಲಿಕೇಶನ್.',
            'कॉलेज छात्रों और वरिष्ठ नागरिकों को OTP ठगी, UPI QR धोखे, नकली नौकरी ऑफ़र, नकली कस्टमर केयर और डिजिटल अरेस्ट जैसी धमकियों से बचाने के लिए तैयार किया गया सुलभ वेब एप्लिकेशन।'
          )}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <span className="font-bold text-slate-500 uppercase block mb-1">
              {pickLang(lang, 'Target Beneficiaries', 'ಗುರಿ ಫಲಾನುಭವಿಗಳು', 'लक्षित उपयोगकर्ता')}
            </span>
            <p className="font-bold text-slate-900 text-sm">
              {pickLang(lang, 'Students & Senior Citizens', 'ವಿದ್ಯಾರ್ಥಿಗಳು & ಹಿರಿಯ ನಾಗರಿಕರು', 'छात्र और वरिष्ठ नागरिक')}
            </p>
            <p className="text-slate-600 mt-1">
              {pickLang(
                lang,
                'High-risk groups targeted by social engineering and financial traps.',
                'ಸೋಷಿಯಲ್ ಎಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ಹಣಕಾಸು ವಂಚನೆಗೆ ಗುರಿಯಾಗುವ ಸಮೂಹಗಳು.',
                'सोशल इंजीनियरिंग और वित्तीय जाल से अधिक प्रभावित होने वाले समूह।'
              )}
            </p>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <span className="font-bold text-slate-500 uppercase block mb-1">
              {pickLang(lang, 'Key Innovation', 'ಮುಖ್ಯ ವಿಶೇಷತೆ', 'मुख्य विशेषता')}
            </span>
            <p className="font-bold text-slate-900 text-sm">
              {pickLang(
                lang,
                'Heuristic Scam Detective & Simulators',
                'ಸ್ಕ್ಯಾಮ್ ಪತ್ತೆದಾರ & ಸಿಮ್ಯುಲೇಟರ್‌ಗಳು',
                'स्कैम जांचकर्ता और सिम्युलेटर'
              )}
            </p>
            <p className="text-slate-600 mt-1">
              {pickLang(
                lang,
                'Hands-on interactive QR trap sandbox and instant red-flag analyzer.',
                'ಪ್ರಾಯೋಗಿಕ QR ಕೋಡ್ ಸಿಮ್ಯುಲೇಟರ್ ಮತ್ತು ತ್ವರಿತ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆ ವಿಶ್ಲೇಷಕ.',
                'प्रायोगिक QR कोड सिम्युलेटर और त्वरित खतरे के संकेत विश्लेषक।'
              )}
            </p>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <span className="font-bold text-slate-500 uppercase block mb-1">
              {pickLang(lang, 'Emergency Guidance', 'ತುರ್ತು ಮಾರ್ಗದರ್ಶನ', 'आपातकालीन मार्गदर्शन')}
            </span>
            <p className="font-bold text-slate-900 text-sm">
              {pickLang(
                lang,
                '1930 & Golden Hour Reporting Guide',
                '1930 & ಗೋಲ್ಡನ್ ಅವರ್ ವರದಿ ಮಾರ್ಗದರ್ಶಿ',
                '1930 और गोल्डन ऑवर रिपोर्टिंग गाइड'
              )}
            </p>
            <p className="text-slate-600 mt-1">
              {pickLang(
                lang,
                'Direct guidance aligned with Indian National Cybercrime Reporting Portal (cybercrime.gov.in).',
                'ಭಾರತೀಯ ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ವರದಿ ಪೋರ್ಟಲ್ (cybercrime.gov.in) ಗೆ ಹೊಂದಿಕೆಯಾದ ಮಾರ್ಗದರ್ಶನ.',
                'राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल (cybercrime.gov.in) के अनुरूप मार्गदर्शन।'
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Team Members Showcase */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              {pickLang(lang, 'Project Development Team', 'ಪ್ರಾಜೆಕ್ಟ್ ಅಭಿವೃದ್ಧಿ ತಂಡ', 'प्रोजेक्ट विकास टीम')}
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              {pickLang(
                lang,
                'Department of Computer Science and Engineering',
                'ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ ಮತ್ತು ಇಂಜಿನಿಯರಿಂಗ್ ವಿಭಾಗ',
                'कंप्यूटर साइंस और इंजीनियरिंग विभाग'
              )}
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1 bg-slate-100 rounded-full text-slate-700">
            {pickLang(lang, '4 Core Contributors', '4 ಮುಖ್ಯ ಸದಸ್ಯರು', '4 मुख्य सदस्य')}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-black text-base flex items-center justify-center mb-4 shadow-sm">
                  {member.name.slice(0, 2).toUpperCase()}
                </div>

                <div className="text-[10px] font-black uppercase tracking-wider text-blue-600 bg-blue-50 inline-block px-2 py-0.5 rounded-full mb-1">
                  {member.role}
                </div>

                <h4 className="font-black text-slate-900 text-base">{member.name}</h4>
                <p className="text-xs font-mono font-bold text-slate-600 mt-0.5">USN: {member.usn}</p>
                <p className="text-[11px] text-slate-500 mt-1">{member.department}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100">
                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800 font-semibold truncate max-w-full"
                  title={member.email}
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{member.email}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* System Flow & Tech Stack */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Architecture flow */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h4 className="font-black text-slate-900 text-base flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-600" />
            {pickLang(lang, 'Basic Application Flow', 'ಮೂಲ ಅಪ್ಲಿಕೇಶನ್ ಹರಿವು', 'मूल एप्लिकेशन प्रवाह')}
          </h4>
          <div className="space-y-2 text-xs font-mono text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <p className="font-bold text-blue-700">
              {pickLang(lang, 'START ➔ Landing & Role Selection', 'ಪ್ರಾರಂಭ ➔ ಮುಖಪುಟ & ಮಾರ್ಗ ಆಯ್ಕೆ', 'प्रारंभ ➔ होम और मार्ग चयन')}
            </p>
            <p className="pl-4">
              {pickLang(lang, '├── 🔍 Scam Checker (Heuristic Threat Engine)', '├── 🔍 ಸಂದೇಶ ತಪಾಸಣೆ (ವಂಚನೆ ವಿಶ್ಲೇಷಣೆ)', '├── 🔍 संदेश जांचें (धोखाधड़ी विश्लेषण)')}
            </p>
            <p className="pl-4">
              {pickLang(lang, '├── 🛡️ Scam Directory (8 Threat Modules)', '├── 🛡️ ವಂಚನೆಗಳ ಪಟ್ಟಿ (8 ವಿಭಾಗಗಳು)', '├── 🛡️ घोटाले सूची (8 मॉड्यूल)')}
            </p>
            <p className="pl-4">
              {pickLang(lang, '├── 🎓 Interactive Classroom & QR Simulator', '├── 🎓 ಕಲಿಕಾ ಪಾಠಗಳು & QR ಸಿಮ್ಯುಲೇಟರ್', '├── 🎓 इंटरैक्टिव पाठ और QR सिम्युलेटर')}
            </p>
            <p className="pl-4">
              {pickLang(lang, '├── 🧠 Knowledge Quiz ➔ Score & Certificate', '├── 🧠 ಸುರಕ್ಷತಾ ರಸಪ್ರಶ್ನೆ ➔ ಅಂಕ & ಪ್ರಮಾಣಪತ್ರ', '├── 🧠 सुरक्षा क्विज़ ➔ स्कोर और प्रमाणपत्र')}
            </p>
            <p className="pl-4">
              {pickLang(lang, '├── 🚨 Emergency SOS (1930 & Golden Hour Guide)', '├── 🚨 ತುರ್ತು ಸಹಾಯ (1930 & ಗೋಲ್ಡನ್ ಅವರ್)', '├── 🚨 आपातकालीन मदद (1930 और गोल्डन ऑवर गाइड)')}
            </p>
            <p className="pl-4">
              {pickLang(lang, '└── 👴 Senior Citizen Mode (TTS + High Contrast)', '└── 👴 ಹಿರಿಯ ನಾಗರಿಕರ ಮೋಡ್ (ಧ್ವನಿ + ದೊಡ್ಡ ಅಕ್ಷರ)', '└── 👴 वरिष्ठ नागरिक मोड (ऑडियो + बड़े अक्षर)')}
            </p>
            <p className="font-bold text-emerald-700">
              {pickLang(lang, 'END ➔ Cyber-Resilient Citizen', 'ಅಂತ್ಯ ➔ ಸೈಬರ್-ಸುರಕ್ಷಿತ ನಾಗರಿಕ', 'अंत ➔ साइबर-सुरक्षित नागरिक')}
            </p>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h4 className="font-black text-slate-900 text-base flex items-center gap-2">
            <Code className="w-4 h-4 text-blue-600" />
            {pickLang(lang, 'Technology Architecture', 'ತಂತ್ರಜ್ಞಾನ ವಿನ್ಯಾಸ', 'तकनीकी संरचना')}
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>{pickLang(lang, 'Frontend Framework:', 'ಫ್ರಂಟ್‌ಎಂಡ್ ಫ್ರೇಮ್‌ವರ್ಕ್:', 'फ्रंटएंड फ्रेमवर्क:')}</strong> React 19 + TypeScript + Vite
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>{pickLang(lang, 'Design & Accessibility:', 'ವಿನ್ಯಾಸ & ಸುಲಭ ಲಭ್ಯತೆ:', 'डिज़ाइन और सुलभता:')}</strong>{' '}
                {pickLang(
                  lang,
                  'Tailwind CSS v4, Lucide Icons, WCAG high contrast Senior Mode',
                  'Tailwind CSS v4, Lucide ಐಕಾನ್‌ಗಳು, ಹಿರಿಯ ನಾಗರಿಕರಿಗಾಗಿ ದೊಡ್ಡ ಅಕ್ಷರ ಮೋಡ್',
                  'Tailwind CSS v4, Lucide आइकन, वरिष्ठ नागरिकों के लिए बड़े अक्षर मोड'
                )}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>{pickLang(lang, 'Voice Guidance:', 'ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ:', 'ऑडियो सहायता:')}</strong>{' '}
                {pickLang(
                  lang,
                  'Web Speech Synthesis API with multilingual voice support',
                  'ಬಹುಭಾಷಾ ಧ್ವನಿ ಬೆಂಬಲವಿರುವ Web Speech Synthesis API',
                  'बहुभाषी वॉइस सपोर्ट के साथ Web Speech Synthesis API'
                )}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>{pickLang(lang, 'Scam Analysis:', 'ವಂಚನೆ ವಿಶ್ಲೇಷಣೆ:', 'घोटाला विश्लेषण:')}</strong>{' '}
                {pickLang(
                  lang,
                  'Deterministic NLP heuristic pattern matching & regex token inspection',
                  'ಹ್ಯೂರಿಸ್ಟಿಕ್ ಪ್ಯಾಟರ್ನ್ ಮ್ಯಾಚಿಂಗ್ ಮತ್ತು regex ಟೋಕನ್ ಪರಿಶೀಲನೆ',
                  'ह्यूरिस्टिक पैटर्न मैचिंग और regex टोकन जांच'
                )}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>{pickLang(lang, 'Multilingual Support:', 'ಬಹುಭಾಷಾ ಬೆಂಬಲ:', 'बहुभाषी समर्थन:')}</strong>{' '}
                {pickLang(
                  lang,
                  'English, Kannada (ಕನ್ನಡ), and Hindi (हिन्दी)',
                  'ಇಂಗ್ಲಿಷ್, ಕನ್ನಡ ಮತ್ತು ಹಿಂದಿ (हिन्दी)',
                  'अंग्रेज़ी, कन्नड़ (ಕನ್ನಡ) और हिन्दी'
                )}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
