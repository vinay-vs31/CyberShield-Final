import React from 'react';
import { Volume2, VolumeX, Eye, Sparkles, X } from 'lucide-react';
import { Language } from '../types';
import { pickLang } from '../data/translations';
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
    const text = pickLang(
      lang,
      "Senior Citizen Accessibility Mode is active. Large print and simplified explanations enabled. Click the speaker icon on any card to listen. Golden rule: Never share your OTP with anyone.",
      "ಹಿರಿಯ ನಾಗರಿಕರ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ. ಈ ಪುಟದಲ್ಲಿರುವ ಯಾವುದೇ ಮಾಹಿತಿಯನ್ನು ಕೇಳಲು ಸ್ಪೀಕರ್ ಐಕಾನ್ ಒತ್ತಿ. ನೆನಪಿಡಿ: ನಿಮ್ಮ ಒಟಿಪಿ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಯಾರಿಗೂ ಹೇಳಬೇಡಿ.",
      "वरिष्ठ नागरिक सुगम मोड चालू है। बड़े अक्षर और सरल जानकारी सक्रिय है। सुनने के लिए किसी भी कार्ड पर स्पीकर आइकन दबाएं। मुख्य नियम: अपना ओटीपी किसी के साथ साझा न करें।"
    );
    speakText(text, lang);
  };

  return (
    <div className="bg-amber-100/90 border-b-2 border-amber-300 text-amber-950 px-4 py-3 shadow-xs">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-3">
          <span className="text-xl">👴</span>
          <div>
            <p className="font-extrabold text-sm md:text-base leading-snug">
              {pickLang(
                lang,
                'Senior Citizen Easy Reading Mode is Active',
                'ಹಿರಿಯ ನಾಗರಿಕರ ಸುಲಭ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ',
                'वरिष्ठ नागरिक आसान पठन मोड चालू है'
              )}
            </p>
            <p className="text-xs text-amber-900/80">
              {pickLang(
                lang,
                'High contrast text, simplified terms, and audio assistance enabled.',
                'ದೊಡ್ಡ ಅಕ್ಷರಗಳು ಮತ್ತು ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ.',
                'बड़े स्पष्ट अक्षर, सरल भाषा और ध्वनि सहायता सक्रिय है।'
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReadGuide}
            className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            {pickLang(lang, 'Listen Instructions', 'ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ', 'निर्देश सुनें')}
          </button>

          <button
            onClick={() => stopSpeech()}
            className="px-3 py-1.5 bg-amber-200 hover:bg-amber-300 text-amber-900 rounded-xl text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
            title={pickLang(lang, 'Stop Audio', 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ', 'ऑडियो रोकें')}
          >
            <VolumeX className="w-4 h-4" />
            {pickLang(lang, 'Stop', 'ನಿಲ್ಲಿಸಿ', 'रोकें')}
          </button>

          <button
            onClick={() => setSeniorMode(false)}
            className="p-1.5 text-amber-800 hover:bg-amber-200 rounded-lg transition-colors"
            title={pickLang(lang, 'Turn Off Senior Mode', 'ಹಿರಿಯರ ಮೋಡ್ ಆಫ್ ಮಾಡಿ', 'वरिष्ठ मोड बंद करें')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
