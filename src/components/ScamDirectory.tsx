import React, { useState } from 'react';
import { scamsList } from '../data/scamsData';
import { ScamInfo, Language } from '../types';
import { Shield, ChevronDown, ChevronUp, AlertCircle, CheckCircle, Volume2, Users, GraduationCap } from 'lucide-react';
import { speakText } from '../utils/tts';

interface ScamDirectoryProps {
  seniorMode: boolean;
  lang: Language;
}

export const ScamDirectory: React.FC<ScamDirectoryProps> = ({ seniorMode, lang }) => {
  const [filter, setFilter] = useState<'all' | 'students' | 'seniors'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(scamsList[0].id);

  const filteredScams = scamsList.filter((scam) => {
    if (filter === 'all') return true;
    if (filter === 'students') return scam.targetAudience === 'students' || scam.targetAudience === 'everyone';
    if (filter === 'seniors') return scam.targetAudience === 'seniors' || scam.targetAudience === 'everyone';
    return true;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getTitle = (scam: ScamInfo) => {
    if (lang === 'kn') return scam.titleKn;
    if (lang === 'hi') return scam.titleHi;
    return scam.title;
  };

  const getDesc = (scam: ScamInfo) => {
    if (lang === 'kn') return scam.shortDescKn;
    if (lang === 'hi') return scam.shortDescHi;
    return scam.shortDesc;
  };

  const getHowItWorks = (scam: ScamInfo) => {
    if (lang === 'kn') return scam.howItWorksKn;
    if (lang === 'hi') return scam.howItWorksHi;
    return scam.howItWorks;
  };

  const getWarningSigns = (scam: ScamInfo) => {
    if (lang === 'kn') return scam.warningSignsKn;
    if (lang === 'hi') return scam.warningSignsHi;
    return scam.warningSigns;
  };

  const getPreventionTips = (scam: ScamInfo) => {
    if (lang === 'kn') return scam.preventionTipsKn;
    if (lang === 'hi') return scam.preventionTipsHi;
    return scam.preventionTips;
  };

  return (
    <div className="space-y-6">
      {/* Directory Header & Filter */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Shield className="w-3.5 h-3.5" />
              Scam Awareness Compendium
            </div>
            <h2 className={`font-black text-slate-900 ${seniorMode ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}>
              {lang === 'kn' ? '೮ ಪ್ರಮುಖ ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳ ಸಮಗ್ರ ಮಾಹಿತಿ' : '8 Common Online Scams You Must Know'}
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-2xl">
              Study the exact psychological tricks, warning flags, and prevention strategies for the most prevalent cyber fraud schemes targeting Indian citizens.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === 'all'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              All Scams (8)
            </button>
            <button
              onClick={() => setFilter('seniors')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === 'seniors'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              For Senior Citizens
            </button>
            <button
              onClick={() => setFilter('students')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === 'students'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              For Students
            </button>
          </div>
        </div>
      </div>

      {/* Scams List Accordion Cards */}
      <div className="space-y-4">
        {filteredScams.map((scam) => {
          const isExpanded = expandedId === scam.id;
          return (
            <div
              key={scam.id}
              className={`bg-white rounded-2xl border transition-all overflow-hidden ${
                isExpanded ? 'border-blue-400 shadow-md ring-1 ring-blue-100' : 'border-slate-200 shadow-xs'
              }`}
            >
              {/* Card Header */}
              <div
                onClick={() => toggleExpand(scam.id)}
                className="p-5 md:p-6 cursor-pointer flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 font-bold ${
                      scam.severity === 'critical'
                        ? 'bg-red-100 text-red-600'
                        : scam.severity === 'high'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-blue-100 text-blue-600'
                    }`}
                  >
                    <Shield className="w-6 h-6" />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {scam.category}
                      </span>
                      <span
                        className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          scam.targetAudience === 'seniors'
                            ? 'bg-amber-100 text-amber-800'
                            : scam.targetAudience === 'students'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-slate-100 text-slate-800'
                        }`}
                      >
                        {scam.targetAudience === 'seniors'
                          ? '👴 Senior Focus'
                          : scam.targetAudience === 'students'
                          ? '🎓 Student Target'
                          : '🌐 Universal'}
                      </span>
                    </div>

                    <h3 className={`font-black text-slate-900 ${seniorMode ? 'text-xl md:text-2xl' : 'text-lg'}`}>
                      {getTitle(scam)}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2 md:line-clamp-none">
                      {getDesc(scam)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      speakText(`${getTitle(scam)}. ${getDesc(scam)}. Warning: ${getWarningSigns(scam)[0]}`, lang);
                    }}
                    className="p-2 rounded-xl text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    title="Read Aloud"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>

                  <div className="p-2 text-slate-400">
                    {isExpanded ? <ChevronUp className="w-5 h-5 text-blue-600" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </div>
              </div>

              {/* Expanded Card Body */}
              {isExpanded && (
                <div className="p-5 md:p-6 pt-0 border-t border-slate-100 bg-slate-50/50 space-y-6">
                  {/* Real World Message Simulation */}
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-2">
                      <span>Real Scammer Message Template</span>
                      <span className="text-red-600 font-bold">Sender: {scam.realExample.sender}</span>
                    </div>
                    <p className="text-xs font-mono bg-red-50/60 p-3 rounded-lg border border-red-200 text-red-950 leading-relaxed">
                      "{scam.realExample.message}"
                    </p>
                    <p className="text-[11px] text-slate-600 mt-2 italic">
                      💡 <strong>Deception Insight:</strong> {scam.realExample.explanation}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* How it works */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-blue-600" />
                        How Fraudsters Operate
                      </h4>
                      <ul className="space-y-2">
                        {getHowItWorks(scam).map((step, idx) => (
                          <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                            <span className="font-bold text-blue-600 text-[11px] shrink-0 mt-0.5">
                              {idx + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Warning Signs */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-black uppercase tracking-wider text-red-700 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-red-600" />
                        Warning Signs (Red Flags)
                      </h4>
                      <ul className="space-y-2">
                        {getWarningSigns(scam).map((sign, idx) => (
                          <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                            <span className="text-red-500 shrink-0 font-bold">⚠️</span>
                            <span>{sign}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Prevention Tips */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-black uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                        How to Protect Yourself
                      </h4>
                      <ul className="space-y-2">
                        {getPreventionTips(scam).map((tip, idx) => (
                          <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                            <span className="text-emerald-600 shrink-0 font-bold">✅</span>
                            <span className="font-medium">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
