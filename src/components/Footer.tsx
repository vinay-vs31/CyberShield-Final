import React from 'react';
import { Shield, PhoneCall, ExternalLink, Heart, GraduationCap, Users } from 'lucide-react';
import { Language } from '../types';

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
              Cyber Safety and Digital Fraud Awareness Application. Empowering students, senior citizens, and general consumers with threat recognition tools.
            </p>
            <div className="pt-1">
              <button
                onClick={() => setCurrentTab('sos')}
                className="px-3 py-1.5 bg-red-600/20 text-red-400 border border-red-500/30 rounded-lg text-[11px] font-bold flex items-center gap-1.5 hover:bg-red-600/30 transition-colors"
              >
                <PhoneCall className="w-3 h-3" />
                Helpline: 1930
              </button>
            </div>
          </div>

          {/* Col 2: Official Indian Portals */}
          <div className="space-y-2">
            <p className="font-bold text-white uppercase text-[11px] tracking-wider">
              Official Cyber Portals
            </p>
            <ul className="space-y-2 text-[11px]">
              <li>
                <a
                  href="https://cybercrime.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 flex items-center gap-1 transition-colors"
                >
                  National Cyber Crime Portal <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://sancharsaathi.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 flex items-center gap-1 transition-colors"
                >
                  Chakshu Portal (Report Fraud Calls) <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://rbikehtahai.rbi.org.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 flex items-center gap-1 transition-colors"
                >
                  RBI Kehta Hai (Financial Literacy) <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://cert-in.org.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 flex items-center gap-1 transition-colors"
                >
                  CERT-In Security Advisories <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="space-y-2">
            <p className="font-bold text-white uppercase text-[11px] tracking-wider">
              Quick Features
            </p>
            <ul className="space-y-1.5 text-[11px]">
              <li>
                <button onClick={() => setCurrentTab('checker')} className="hover:text-white transition-colors">
                  Scam Checker (Message & Link Check)
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('scams')} className="hover:text-white transition-colors">
                  8 Common Scams Directory
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('learn')} className="hover:text-white transition-colors">
                  UPI QR Trap Simulator
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('quiz')} className="hover:text-white transition-colors">
                  Cyber Safety Quiz & Certificate
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('sos')} className="hover:text-white transition-colors text-red-400 font-bold">
                  Emergency Golden Hour Action Plan
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Project & Team Attribution */}
          <div className="space-y-2">
            <p className="font-bold text-white uppercase text-[11px] tracking-wider flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
              CSE Mini Project Team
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
              View Full Team Profiles ➔
            </button>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-slate-400">
          <p>© 2026 CyberShield. Educational Community Project.</p>
          <p className="flex items-center gap-1">
            Built with 🛡️ for students & senior citizens across India.
          </p>
        </div>
      </div>
    </footer>
  );
};
