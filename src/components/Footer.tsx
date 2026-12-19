import React from 'react';
import { Shield, PhoneCall, ExternalLink, Heart, GraduationCap, Users } from 'lucide-react';
import { Language } from '../types';
import { pickLang } from '../data/translations';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentTab, lang }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-12 pb-8 border-t border-slate-800 text-xs mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Brand */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2 text-white">
              <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center font-bold">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="font-black text-lg tracking-tight">CyberShield</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              {pickLang(
                lang,
                'Cyber Safety and Digital Fraud Awareness Application. Empowering students, senior citizens, and general consumers with threat recognition tools.',
                'ಸೈಬರ್ ಸುರಕ್ಷತೆ ಮತ್ತು ಡಿಜಿಟಲ್ ವಂಚನೆ ಜಾಗೃತಿ ಅಪ್ಲಿಕೇಶನ್. ವಿದ್ಯಾರ್ಥಿಗಳು, ಹಿರಿಯ ನಾಗರಿಕರು ಮತ್ತು ಸಾರ್ವಜನಿಕರಿಗೆ ವಂಚನೆ ಗುರುತಿಸುವ ಸಾಧನಗಳನ್ನು ನೀಡುತ್ತದೆ.',
                'साइबर सुरक्षा और डिजिटल धोखाधड़ी जागरूकता एप्लिकेशन। छात्रों, वरिष्ठ नागरिकों और आम लोगों को धोखाधड़ी पहचानने के साधनों से सशक्त बनाना।'
              )}
            </p>
            <div className="pt-1">
              <button
                onClick={() => setCurrentTab('sos')}
                className="px-3 py-1.5 bg-red-600/20 text-red-400 border border-red-500/30 rounded-lg text-[11px] font-bold flex items-center gap-1.5 hover:bg-red-600/30 transition-colors"
              >
                <PhoneCall className="w-3 h-3" />
                {pickLang(lang, 'Helpline: 1930', 'ಸಹಾಯವಾಣಿ: 1930', 'हेल्पलाइन: 1930')}
              </button>
            </div>
          </div>

          {/* Col 2: Official Indian Portals */}
          <div className="space-y-2">
            <p className="font-bold text-white uppercase text-[11px] tracking-wider">
              {pickLang(lang, 'Official Cyber Portals', 'ಅಧಿಕೃತ ಸೈಬರ್ ಪೋರ್ಟಲ್‌ಗಳು', 'आधिकारिक साइबर पोर्टल')}
            </p>
            <ul className="space-y-2 text-[11px]">
              <li>
                <a
                  href="https://cybercrime.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 flex items-center gap-1 transition-colors"
                >
                  {pickLang(lang, 'National Cyber Crime Portal', 'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ಪೋರ್ಟಲ್', 'राष्ट्रीय साइबर अपराध पोर्टल')} <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://sancharsaathi.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 flex items-center gap-1 transition-colors"
                >
                  {pickLang(lang, 'Chakshu Portal (Report Fraud Calls)', 'ಚಕ್ಷು ಪೋರ್ಟಲ್ (ವಂಚನೆ ಕರೆ ವರದಿ)', 'चक्षु पोर्टल (फर्जी कॉल रिपोर्ट)')} <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://rbikehtahai.rbi.org.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 flex items-center gap-1 transition-colors"
                >
                  {pickLang(lang, 'RBI Kehta Hai (Financial Literacy)', 'RBI ಹೇಳುತ್ತದೆ (ಹಣಕಾಸು ಜಾಗೃತಿ)', 'RBI कहता है (वित्तीय साक्षरता)')} <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://cert-in.org.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 flex items-center gap-1 transition-colors"
                >
                  {pickLang(lang, 'CERT-In Security Advisories', 'CERT-In ಭದ್ರತಾ ಸಲಹೆಗಳು', 'CERT-In सुरक्षा सलाह')} <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="space-y-2">
            <p className="font-bold text-white uppercase text-[11px] tracking-wider">
              {pickLang(lang, 'Quick Features', 'ತ್ವರಿತ ವೈಶಿಷ್ಟ್ಯಗಳು', 'त्वरित सुविधाएं')}
            </p>
            <ul className="space-y-1.5 text-[11px]">
              <li>
                <button onClick={() => setCurrentTab('checker')} className="hover:text-white transition-colors">
                  {pickLang(lang, 'Scam Checker (Message & Link Check)', 'ಸಂದೇಶ ತಪಾಸಣೆ (ಸಂದೇಶ ಮತ್ತು ಲಿಂಕ್)', 'स्कैम चेकर (संदेश और लिंक जांच)')}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('scams')} className="hover:text-white transition-colors">
                  {pickLang(lang, '8 Common Scams Directory', '8 ಸಾಮಾನ್ಯ ವಂಚನೆಗಳ ಪಟ್ಟಿ', '8 प्रमुख घोटालों की सूची')}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('learn')} className="hover:text-white transition-colors">
                  {pickLang(lang, 'UPI QR Trap Simulator', 'UPI QR ಬಲೆ ಸಿಮ್ಯುಲೇಟರ್', 'UPI QR जाल सिम्युलेटर')}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('quiz')} className="hover:text-white transition-colors">
                  {pickLang(lang, 'Cyber Safety Quiz & Certificate', 'ಸೈಬರ್ ಸುರಕ್ಷತಾ ರಸಪ್ರಶ್ನೆ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರ', 'साइबर सुरक्षा क्विज और प्रमाणपत्र')}
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('sos')} className="hover:text-white transition-colors text-red-400 font-bold">
                  {pickLang(lang, 'Emergency Golden Hour Action Plan', 'ತುರ್ತು ಗೋಲ್ಡನ್ ಅವರ್ ಕ್ರಿಯಾ ಯೋಜನೆ', 'आपातकालीन गोल्डन ऑवर कार्य योजना')}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Project & Team Attribution */}
          <div className="space-y-2">
            <p className="font-bold text-white uppercase text-[11px] tracking-wider flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
              {pickLang(lang, 'CSE Mini Project Team', 'CSE ಮಿನಿ ಪ್ರಾಜೆಕ್ಟ್ ತಂಡ', 'CSE मिनी प्रोजेक्ट टीम')}
            </p>
            <div className="space-y-1 text-[11px]">
              <p className="font-semibold text-slate-300">Dept. of Computer Science & Engineering</p>
              <div className="pt-1 space-y-0.5 text-[10px] text-slate-400">
                <p>• Revanth BR (4PM25CS130)</p>
                <p>• Vinay S (4PM25CS177)</p>
                <p>• Veereshkumar (4PM25CS175)</p>
                <p>• Raghuvardhan (4PM25CS124)</p>
              </div>
            </div>
            <button
              onClick={() => setCurrentTab('about')}
              className="text-xs text-blue-400 hover:text-blue-300 font-bold inline-block pt-1"
            >
              {pickLang(lang, 'View Full Team Profiles ➔', 'ತಂಡದ ಸಂಪೂರ್ಣ ವಿವರ ನೋಡಿ ➔', 'पूरी टीम का विवरण देखें ➔')}
            </button>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-slate-400">
          <p>
            {pickLang(
              lang,
              '© 2026 CyberShield. Educational Community Project.',
              '© 2026 CyberShield. ಶೈಕ್ಷಣಿಕ ಸಮುದಾಯ ಯೋಜನೆ (Community Project).',
              '© 2026 CyberShield. शैक्षिक सामुदायिक परियोजना (Community Project)।'
            )}
          </p>
          <p className="flex items-center gap-1">
            {pickLang(
              lang,
              'Built with 🛡️ for students & senior citizens across India.',
              'ಭಾರತದ ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಹಿರಿಯ ನಾಗರಿಕರಿಗಾಗಿ 🛡️ ನಿರ್ಮಿಸಲಾಗಿದೆ.',
              'भारत भर के छात्रों और वरिष्ठ नागरिकों के लिए 🛡️ के साथ निर्मित।'
            )}
          </p>
        </div>
      </div>
    </footer>
  );
};
