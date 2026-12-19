/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { SeniorModeBanner } from './components/SeniorModeBanner';
import { HomeDashboard } from './components/HomeDashboard';
import { ScamChecker } from './components/ScamChecker';
import { ScamDirectory } from './components/ScamDirectory';
import { LearningSection } from './components/LearningSection';
import { QuizSection } from './components/QuizSection';
import { EmergencyHelp } from './components/EmergencyHelp';
import { SafetyTips } from './components/SafetyTips';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { Language } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [seniorMode, setSeniorMode] = useState<boolean>(false);
  const [lang, setLang] = useState<Language>('en');

  // Scroll to top upon tab switch
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentTab]);

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-all ${seniorMode ? 'text-lg' : 'text-base'}`}>
      {/* Navigation Bar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        seniorMode={seniorMode}
        setSeniorMode={setSeniorMode}
        lang={lang}
        setLang={setLang}
      />

      {/* Senior Citizen Accessibility Mode Banner */}
      <SeniorModeBanner
        seniorMode={seniorMode}
        setSeniorMode={setSeniorMode}
        lang={lang}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        {currentTab === 'home' && (
          <HomeDashboard
            setCurrentTab={setCurrentTab}
            seniorMode={seniorMode}
            lang={lang}
          />
        )}

        {currentTab === 'checker' && (
          <ScamChecker
            seniorMode={seniorMode}
            lang={lang}
          />
        )}

        {currentTab === 'scams' && (
          <ScamDirectory
            seniorMode={seniorMode}
            lang={lang}
          />
        )}

        {currentTab === 'learn' && (
          <LearningSection
            seniorMode={seniorMode}
            lang={lang}
          />
        )}

        {currentTab === 'quiz' && (
          <QuizSection
            seniorMode={seniorMode}
            lang={lang}
          />
        )}

        {currentTab === 'tips' && (
          <SafetyTips
            seniorMode={seniorMode}
            lang={lang}
          />
        )}

        {currentTab === 'sos' && (
          <EmergencyHelp
            seniorMode={seniorMode}
            lang={lang}
          />
        )}

        {currentTab === 'about' && (
          <AboutSection
            seniorMode={seniorMode}
            lang={lang}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        setCurrentTab={setCurrentTab}
        lang={lang}
      />
    </div>
  );
}
