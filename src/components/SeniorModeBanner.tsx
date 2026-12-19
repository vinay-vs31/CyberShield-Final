import React from 'react';
import { Volume2, VolumeX, Eye, Sparkles, X } from 'lucide-react';
import { Language } from '../types';
import { speakText, stopSpeech } from '../utils/tts';

interface SeniorModeBannerProps {
  seniorMode: boolean;
  setSeniorMode: (mode: boolean) => void;
  lang: Language;
}

export const SeniorModeBanner: React.FC<SeniorModeBannerProps> = ({
  seniorMode,
  setSeniorMode,
  lang,
}) => {
  if (!seniorMode) return null;

  const handleReadGuide = () => {
    const text = lang === 'kn'
      ? "ಹಿರಿಯ ನಾಗರಿಕರ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ. ಈ ಪುಟದಲ್ಲಿರುವ ಯಾವುದೇ ಮಾಹಿತಿಯನ್ನು ಕೇಳಲು ಸ್ಪೀಕರ್ ಐಕಾನ್ ಒತ್ತಿ. ನೆನಪಿಡಿ: ನಿಮ್ಮ ಒಟಿಪಿ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಯಾರಿಗೂ ಹೇಳಬೇಡಿ."
      : "Senior Citizen Accessibility Mode is active. Large print and simplified explanations enabled. Click the speaker icon on any card to listen. Golden rule: Never share your OTP with anyone.";
    speakText(text, lang);
  };

  return (
    <div className="bg-amber-100/90 border-b-2 border-amber-300 text-amber-950 px-4 py-3 shadow-xs">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-3">
          <span className="text-xl">👴</span>
          <div>
            <p className="font-extrabold text-sm md:text-base leading-snug">
              {lang === 'kn' ? 'ಹಿರಿಯ ನಾಗರಿಕರ ಸುಲಭ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ' : 'Senior Citizen Easy Reading Mode is Active'}
            </p>
            <p className="text-xs text-amber-900/80">
              {lang === 'kn'
                ? 'ದೊಡ್ಡ ಅಕ್ಷರಗಳು ಮತ್ತು ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ.'
                : 'High contrast text, simplified terms, and audio assistance enabled.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReadGuide}
            className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            {lang === 'kn' ? 'ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ' : 'Listen Instructions'}
          </button>

          <button
            onClick={() => stopSpeech()}
            className="px-3 py-1.5 bg-amber-200 hover:bg-amber-300 text-amber-900 rounded-xl text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
            title="Stop Audio"
          >
            <VolumeX className="w-4 h-4" />
            Stop
          </button>

          <button
            onClick={() => setSeniorMode(false)}
            className="p-1.5 text-amber-800 hover:bg-amber-200 rounded-lg transition-colors"
            title="Turn Off Senior Mode"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
