import React, { useState } from 'react';
import { Shield, Search, BookOpen, Award, PhoneCall, Key, Users, Menu, X, Volume2, Globe, HeartHandshake } from 'lucide-react';
import { Language } from '../types';
import { getTranslation, pickLang } from '../data/translations';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  seniorMode: boolean;
  setSeniorMode: (mode: boolean) => void;
  lang: Language;
  setLang: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  seniorMode,
  setSeniorMode,
  lang,
  setLang,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = getTranslation(lang);

  const navItems = [
    { id: 'home', label: t.navHome, icon: Shield },
    { id: 'checker', label: t.navChecker, icon: Search },
    { id: 'scams', label: t.navScams, icon: Key },
    { id: 'learn', label: t.navLearn, icon: BookOpen },
    { id: 'quiz', label: t.navQuiz, icon: Award },
    { id: 'tips', label: t.navTips, icon: HeartHandshake },
    { id: 'sos', label: t.navEmergency, icon: PhoneCall, isSos: true },
    { id: 'about', label: t.navAbout, icon: Users },
  ];

  const handleNavClick = (id: string) => {
    setCurrentTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Top Accessibility & Emergency Ribbon */}
      <div className="bg-slate-900 text-slate-100 text-xs px-4 py-1.5 flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-amber-400 font-bold">
            <PhoneCall className="w-3.5 h-3.5" />
            {pickLang(
              lang,
              'National Cybercrime Helpline: 1930 (Toll Free)',
              'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ: 1930 (ಉಚಿತ)',
              'राष्ट्रीय साइबर अपराध हेल्पलाइन: 1930 (निःशुल्क)'
            )}
          </span>
          <span className="hidden md:inline text-slate-400">|</span>
          <span className="hidden md:inline text-slate-300">
            {t.goldenHourBanner}
          </span>
        </div>

        <div className="flex items-center gap-4">
          {/* Senior Mode Toggle */}
          <button
            onClick={() => setSeniorMode(!seniorMode)}
            className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              seniorMode
                ? 'bg-amber-400 text-slate-950 shadow-xs'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
            }`}
          >
            <span>👴</span>
            <span>
              {seniorMode
                ? pickLang(lang, 'Senior Mode ON', 'ಹಿರಿಯರ ಮೋಡ್ ಆನ್', 'वरिष्ठ मोड चालू')
                : pickLang(lang, 'Senior Mode', 'ಹಿರಿಯರ ಮೋಡ್', 'वरिष्ठ मोड')}
            </span>
          </button>

          {/* Language Selector */}
          <div className="flex items-center gap-1 text-[11px]">
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Language)}
              aria-label="Select Language"
              className="bg-slate-800 text-white rounded px-2 py-0.5 border border-slate-700 focus:outline-none text-[11px] cursor-pointer"
            >
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
              <option value="hi">हिन्दी (Hindi)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-black text-slate-950 tracking-tight leading-none whitespace-nowrap">
                Cyber<span className="text-blue-600">Shield</span>
              </h1>
              <p className="text-[10px] font-semibold text-slate-500 tracking-wider whitespace-nowrap">
                {t.appTagline}
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const IconComp = item.icon;
              const isActive = currentTab === item.id;

              if (item.isSos) {
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className="ml-2 px-3.5 py-1.5 rounded-xl font-black text-xs flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white shadow-sm shadow-red-500/20 transition-all cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <IconComp className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </button>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile menu trigger */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => handleNavClick('sos')}
              className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-black flex items-center gap-1"
            >
              <PhoneCall className="w-3 h-3" /> 1930 SOS
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white p-4 space-y-2 shadow-lg animate-in slide-in-from-top-2">
          {navItems.map((item) => {
            const IconComp = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full p-3 rounded-xl font-bold text-sm flex items-center gap-3 transition-all ${
                  item.isSos
                    ? 'bg-red-600 text-white'
                    : isActive
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <IconComp className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
