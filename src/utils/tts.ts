/**
 * Audio Read-Aloud Voice Guidance Helper
 * Uses standard Web Speech API with fallback support.
 */

export const speakText = (text: string, lang: 'en' | 'kn' | 'hi' = 'en'): boolean => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  // Clean text from emojis and markdown
  const cleanedText = text
    .replace(/[#*_`]/g, '')
    .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '');

  const utterance = new SpeechSynthesisUtterance(cleanedText);
  utterance.rate = 0.95; // Slightly slower for senior citizens
  utterance.pitch = 1.0;

  const langCodeMap: Record<string, string> = {
    en: 'en-IN',
    kn: 'kn-IN',
    hi: 'hi-IN',
  };

  utterance.lang = langCodeMap[lang] || 'en-IN';

  // Attempt to pick a matching installed voice
  const voices = window.speechSynthesis.getVoices();
  const match = voices.find(v => v.lang.startsWith(lang) || v.lang.includes(langCodeMap[lang]));
  if (match) {
    utterance.voice = match;
  }

  window.speechSynthesis.speak(utterance);
  return true;
};

export const stopSpeech = () => {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
};
