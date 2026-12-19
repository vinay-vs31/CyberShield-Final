import React from 'react';
import { teamMembers } from '../data/scamsData';
import { Mail, GraduationCap, Users, ShieldCheck, Code, Award, CheckCircle2, Layers } from 'lucide-react';
import { Language } from '../types';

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
          CSE Mini Project • Community Project
        </div>
        <h2 className="text-2xl md:text-3xl font-black text-slate-900">
          CyberShield: Cyber Safety and Digital Fraud Awareness Application
        </h2>
        <p className="text-slate-600 text-sm leading-relaxed max-w-3xl">
          An interactive, accessibility-focused web application engineered to protect vulnerable demographics—specifically college students and senior citizens—from sophisticated cyber fraud such as OTP extortion, UPI QR deception, job scams, fake customer helplines, and digital arrest threats.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <span className="font-bold text-slate-500 uppercase block mb-1">Target Beneficiaries</span>
            <p className="font-bold text-slate-900 text-sm">Students & Senior Citizens</p>
            <p className="text-slate-600 mt-1">High-risk groups targeted by social engineering and financial traps.</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <span className="font-bold text-slate-500 uppercase block mb-1">Key Innovation</span>
            <p className="font-bold text-slate-900 text-sm">Heuristic Scam Detective & Simulators</p>
            <p className="text-slate-600 mt-1">Hands-on interactive QR trap sandbox and instant red-flag analyzer.</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <span className="font-bold text-slate-500 uppercase block mb-1">Emergency Integration</span>
            <p className="font-bold text-slate-900 text-sm">1930 & Golden Hour Rapid Triage</p>
            <p className="text-slate-600 mt-1">Direct guidance aligned with Indian National Cybercrime Reporting Portal.</p>
          </div>
        </div>
      </div>

      {/* Team Members Showcase */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              Project Development Team
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Department of Computer Science and Engineering
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1 bg-slate-100 rounded-full text-slate-700">
            4 Core Contributors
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
            Basic Application Flow
          </h4>
          <div className="space-y-2 text-xs font-mono text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <p className="font-bold text-blue-700">START ➔ Landing & Role Selection</p>
            <p className="pl-4">├── 🔍 Scam Checker (Heuristic Threat Engine)</p>
            <p className="pl-4">├── 🛡️ Scam Directory (8 Threat Modules)</p>
            <p className="pl-4">├── 🎓 Interactive Classroom & QR Simulator</p>
            <p className="pl-4">├── 🧠 Knowledge Quiz ➔ Score & Certificate</p>
            <p className="pl-4">├── 🚨 Emergency SOS (1930 & Golden Hour Protocol)</p>
            <p className="pl-4">└── 👴 Senior Citizen Mode (TTS + High Contrast)</p>
            <p className="font-bold text-emerald-700">END ➔ Cyber-Resilient Citizen</p>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h4 className="font-black text-slate-900 text-base flex items-center gap-2">
            <Code className="w-4 h-4 text-blue-600" />
            Technology Architecture
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Frontend Framework:</strong> React 19 + TypeScript + Vite</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Design & Accessibility:</strong> Tailwind CSS v4, Lucide Icons, WCAG high contrast Senior Mode</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Voice Guidance:</strong> Web Speech Synthesis API with multilingual voice support</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Scam Analysis:</strong> Deterministic NLP heuristic pattern matching & regex token inspection</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Multilingual Support:</strong> English, Kannada (ಕನ್ನಡ), and Hindi</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
