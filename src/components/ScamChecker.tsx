import React, { useEffect, useState } from 'react';
import { Search, ShieldAlert, CheckCircle, AlertTriangle, ArrowRight, Sparkles, Volume2, RotateCcw, Copy, Check } from 'lucide-react';
import { analyzeMessageText, sampleMessages, SampleMessage } from '../utils/scamAnalyzer';
import { AnalysisResult, Language } from '../types';
import { speakText } from '../utils/tts';
import { pickLang } from '../data/translations';

interface ScamCheckerProps {
  seniorMode: boolean;
  lang: Language;
}

export const ScamChecker: React.FC<ScamCheckerProps> = ({ seniorMode, lang }) => {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [selectedSample, setSelectedSample] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleAnalyze = (textToAnalyze?: string) => {
    const text = textToAnalyze !== undefined ? textToAnalyze : inputText;
    if (!text.trim()) return;
    const res = analyzeMessageText(text, lang);
    setResult(res);
  };

  useEffect(() => {
    if (result && inputText.trim()) {
      setResult(analyzeMessageText(inputText, lang));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const handleSelectSample = (sample: SampleMessage) => {
    setSelectedSample(sample.id);
    setInputText(sample.text);
    handleAnalyze(sample.text);
  };

  const handleClear = () => {
    setInputText('');
    setResult(null);
    setSelectedSample(null);
  };

  const getRiskLabel = (level: AnalysisResult['riskLevel']) => {
    if (level === 'CRITICAL') {
      return pickLang(lang, '🚨 HIGH RISK / DANGER', '🚨 ಹೆಚ್ಚಿನ ಅಪಾಯ', '🚨 उच्च जोखिम / खतरा');
    }
    if (level === 'SUSPICIOUS') {
      return pickLang(lang, '⚠️ SUSPICIOUS', '⚠️ ಅನುಮಾನಾಸ್ಪದ', '⚠️ संदिग्ध');
    }
    return pickLang(lang, '✅ LIKELY SAFE', '✅ ಸುರಕ್ಷಿತವಾಗಿದೆ', '✅ संभवतः सुरक्षित');
  };

  const handleCopyAdvice = () => {
    if (!result) return;
    const header = pickLang(
      lang,
      'CyberShield Security Advice for:',
      'ಸೈಬರ್ ಶೀಲ್ಡ್ ಸುರಕ್ಷತಾ ಸಲಹೆ:',
      'CyberShield सुरक्षा सलाह:'
    );
    const riskWord = pickLang(lang, 'Risk', 'ಅಪಾಯ', 'जोखिम');
    const adviceWord = pickLang(lang, 'Advice', 'ಸಲಹೆ', 'सलाह');
    const text = `${header}\n"${inputText.slice(0, 80)}..."\n\n${riskWord}: ${getRiskLabel(result.riskLevel)} (${result.riskScore}/100)\n\n${adviceWord}:\n${result.actionAdvice.map(a => `• ${a}`).join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Search className="w-3.5 h-3.5" />
              {pickLang(lang, 'Instant Scam Detective', 'ತ್ವರಿತ ವಂಚನೆ ಪತ್ತೆದಾರ', 'त्वरित घोटाला जांचकर्ता')}
            </div>
            <h2 className={`font-black text-slate-900 ${seniorMode ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}>
              {pickLang(
                lang,
                'Check a Suspicious Message, Link, or Offer',
                'ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶ, ಲಿಂಕ್ ಅಥವಾ ಆಫರ್ ತಪಾಸಣೆ',
                'संदिग्ध संदेश, लिंक या ऑफ़र की जांच करें'
              )}
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-2xl">
              {pickLang(
                lang,
                'Paste any SMS, WhatsApp message, job proposal, or payment request. Our heuristic engine analyzes psychological triggers, fake domains, OTP traps, and deceptive links.',
                'ಯಾವುದೇ SMS, WhatsApp ಸಂದೇಶ, ಉದ್ಯೋಗ ಪ್ರಸ್ತಾವನೆ ಅಥವಾ ಪಾವತಿ ವಿನಂತಿಯನ್ನು ಅಂಟಿಸಿ. ನಮ್ಮ ಎಂಜಿನ್ ಒಟಿಪಿ ಬಲೆಗಳು, ನಕಲಿ ಡೊಮೇನ್‌ಗಳು ಮತ್ತು ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತದೆ.',
                'कोई भी SMS, WhatsApp संदेश, नौकरी का प्रस्ताव या भुगतान अनुरोध पेस्ट करें। हमारा इंजन OTP जाल, नकली डोमेन और भ्रामक लिंक का विश्लेषण करता है।'
              )}
            </p>
          </div>

          <button
            onClick={() => speakText(
              pickLang(
                lang,
                'Paste any suspicious SMS, WhatsApp message, or email here. CyberShield will analyze whether it is an OTP trap, fake job offer, or phishing scam.',
                'ಯಾವುದೇ ಅನುಮಾನಾಸ್ಪದ SMS, WhatsApp ಸಂದೇಶ ಅಥವಾ ಇಮೇಲ್ ಅನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ. ಅದು OTP ಬಲೆ, ನಕಲಿ ಉದ್ಯೋಗ ಆಫರ್ ಅಥವಾ ಫಿಶಿಂಗ್ ವಂಚನೆಯೇ ಎಂದು ಸೈಬರ್ ಶೀಲ್ಡ್ ವಿಶ್ಲೇಷಿಸುತ್ತದೆ.',
                'कोई भी संदिग्ध SMS, WhatsApp संदेश या ईमेल यहाँ पेस्ट करें। CyberShield जांच करेगा कि यह OTP जाल, नकली नौकरी ऑफ़र या फ़िशिंग घोटाला है या नहीं।'
              ),
              lang
            )}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold rounded-xl transition-all self-start"
          >
            <Volume2 className="w-4 h-4" />
            {pickLang(lang, 'Listen Instructions', 'ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ', 'निर्देश सुनें')}
          </button>
        </div>

        {/* Quick Sample Selector */}
        <div className="mt-6 pt-5 border-t border-slate-100">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
            {pickLang(
              lang,
              'Or try with real scam examples (1-Click Test):',
              'ಉದಾಹರಣೆ ಸಂದೇಶಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ (1-ಕ್ಲಿಕ್ ಟೆಸ್ಟ್):',
              'या असली घोटाला उदाहरणों के साथ आज़माएँ (1-क्लिक टेस्ट):'
            )}
          </p>
          <div className="flex flex-wrap gap-2">
            {sampleMessages.map((sample) => (
              <button
                key={sample.id}
                onClick={() => handleSelectSample(sample)}
                className={`text-xs px-3 py-2 rounded-xl border transition-all text-left font-medium ${
                  selectedSample === sample.id
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                <span className="font-semibold block">
                  {pickLang(lang, sample.title, sample.titleKn, sample.titleHi)}
                </span>
                <span className="text-[10px] opacity-80">
                  {pickLang(lang, sample.category, sample.categoryKn, sample.categoryHi)}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Input Box */}
        <div className="mt-6 space-y-3">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
            {pickLang(
              lang,
              'Paste message text or suspicious URL below:',
              'ಸಂದೇಶದ ಪಠ್ಯ ಅಥವಾ ಲಿಂಕ್ ಇಲ್ಲೇ ನಮೂದಿಸಿ:',
              'नीचे संदेश टेक्स्ट या संदिग्ध URL पेस्ट करें:'
            )}
          </label>
          <textarea
            rows={seniorMode ? 5 : 4}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={pickLang(
              lang,
              'e.g. Congratulations! You won Rs 50,000 lottery. Click bit.ly/claim-prize and enter OTP to receive in bank...',
              'ಉದಾ: ಅಭಿನಂದನೆಗಳು! ನೀವು ₹50,000 ಲಾಟರಿ ಗೆದ್ದಿದ್ದೀರಿ. bit.ly/claim-prize ಕ್ಲಿಕ್ ಮಾಡಿ OTP ನಮೂದಿಸಿ...',
              'उदा: बधाई हो! आप ₹50,000 की लॉटरी जीते हैं। bit.ly/claim-prize पर क्लिक करें और OTP दर्ज करें...'
            )}
            className={`w-full p-4 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 text-slate-900 transition-all ${
              seniorMode ? 'text-lg leading-relaxed' : 'text-sm'
            }`}
          />

          <div className="flex flex-wrap gap-3 items-center justify-between pt-1">
            <div className="text-xs text-slate-500">
              {inputText.length > 0
                ? pickLang(
                    lang,
                    `${inputText.length} characters entered`,
                    `${inputText.length} ಅಕ್ಷರಗಳನ್ನು ನಮೂದಿಸಲಾಗಿದೆ`,
                    `${inputText.length} अक्षर दर्ज किए गए`
                  )
                : pickLang(
                    lang,
                    'Supports SMS, WhatsApp messages, emails, and URLs',
                    'SMS, WhatsApp ಸಂದೇಶಗಳು, ಇಮೇಲ್‌ಗಳು ಮತ್ತು URL ಗಳನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ',
                    'SMS, WhatsApp संदेश, ईमेल और URL समर्थित हैं'
                  )}
            </div>

            <div className="flex gap-2">
              {inputText && (
                <button
                  onClick={handleClear}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1.5 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> {pickLang(lang, 'Clear', 'ಅಳಿಸಿ', 'साफ़ करें')}
                </button>
              )}
              <button
                onClick={() => handleAnalyze()}
                disabled={!inputText.trim()}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl text-sm font-bold flex items-center gap-2 shadow-md shadow-blue-500/20 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                {pickLang(lang, 'Analyze Safety', 'ಈಗ ಪರಿಶೀಲಿಸಿ', 'सुरक्षा जांचें')}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Analysis Results Display */}
      {result && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-6 animate-in fade-in">
          {/* Risk Level Banner */}
          <div
            className={`p-6 rounded-2xl border-2 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
              result.riskLevel === 'CRITICAL'
                ? 'bg-red-50 border-red-500 text-red-950'
                : result.riskLevel === 'SUSPICIOUS'
                ? 'bg-amber-50 border-amber-500 text-amber-950'
                : 'bg-emerald-50 border-emerald-500 text-emerald-950'
            }`}
          >
            <div className="flex items-start gap-4">
              <div
                className={`p-3 rounded-2xl ${
                  result.riskLevel === 'CRITICAL'
                    ? 'bg-red-600 text-white'
                    : result.riskLevel === 'SUSPICIOUS'
                    ? 'bg-amber-600 text-white'
                    : 'bg-emerald-600 text-white'
                }`}
              >
                {result.riskLevel === 'CRITICAL' ? (
                  <ShieldAlert className="w-8 h-8" />
                ) : result.riskLevel === 'SUSPICIOUS' ? (
                  <AlertTriangle className="w-8 h-8" />
                ) : (
                  <CheckCircle className="w-8 h-8" />
                )}
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 text-xs font-black uppercase rounded-full ${
                      result.riskLevel === 'CRITICAL'
                        ? 'bg-red-600 text-white'
                        : result.riskLevel === 'SUSPICIOUS'
                        ? 'bg-amber-600 text-white'
                        : 'bg-emerald-600 text-white'
                    }`}
                  >
                    {getRiskLabel(result.riskLevel)}
                  </span>
                  <span className="text-sm font-bold opacity-80">
                    {pickLang(lang, 'Risk Score', 'ಅಪಾಯದ ಸ್ಕೋರ್', 'जोखिम स्कोर')}: {result.riskScore}/100
                  </span>
                </div>
                <h3 className={`font-black mt-2 ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
                  {result.threatType}
                </h3>
                <p className="text-sm font-medium opacity-90 mt-1 max-w-xl">
                  {result.summary}
                </p>
              </div>
            </div>

            {/* Read Aloud Button for Results */}
            <button
              onClick={() => speakText(
                pickLang(
                  lang,
                  `Analysis Result: Risk level is ${result.riskLevel}. ${result.summary}. Main recommendations: ${result.actionAdvice.join('. ')}`,
                  `ವಿಶ್ಲೇಷಣೆ ಫಲಿತಾಂಶ: ಅಪಾಯದ ಮಟ್ಟ ${getRiskLabel(result.riskLevel)}. ${result.summary}. ಮುಖ್ಯ ಸಲಹೆಗಳು: ${result.actionAdvice.join('. ')}`,
                  `विश्लेषण परिणाम: जोखिम स्तर ${getRiskLabel(result.riskLevel)}। ${result.summary}। मुख्य सुझाव: ${result.actionAdvice.join('. ')}`
                ),
                lang
              )}
              className="px-4 py-2 bg-white/80 hover:bg-white text-slate-800 text-xs font-bold rounded-xl border border-slate-300 shadow-sm flex items-center gap-2 self-start md:self-center transition-all"
            >
              <Volume2 className="w-4 h-4 text-blue-600" />
              {pickLang(lang, 'Listen Result', 'ಫಲಿತಾಂಶ ಆಲಿಸಿ', 'परिणाम सुनें')}
            </button>
          </div>

          {/* Risk Score Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-600">
              <span>{pickLang(lang, 'Low Threat (0)', 'ಕಡಿಮೆ ಅಪಾಯ (0)', 'कम खतरा (0)')}</span>
              <span>{pickLang(lang, 'Suspicious (50)', 'ಅನುಮಾನಾಸ್ಪದ (50)', 'संदिग्ध (50)')}</span>
              <span>{pickLang(lang, 'Extreme Danger (100)', 'ಅತಿ ಅಪಾಯ (100)', 'अत्यधिक खतरा (100)')}</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  result.riskScore > 50
                    ? 'bg-red-500'
                    : result.riskScore > 25
                    ? 'bg-amber-500'
                    : 'bg-emerald-500'
                }`}
                style={{ width: `${Math.max(5, result.riskScore)}%` }}
              />
            </div>
          </div>

          {/* Red Flags & Safe Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Red flags */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
              <h4 className="font-bold text-red-700 text-sm flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4" />
                {pickLang(
                  lang,
                  `Detected Red Flags (${result.redFlags.length})`,
                  `ಪತ್ತೆಯಾದ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು (${result.redFlags.length})`,
                  `मिले गए खतरे के संकेत (${result.redFlags.length})`
                )}
              </h4>
              {result.redFlags.length > 0 ? (
                <ul className="space-y-2.5">
                  {result.redFlags.map((flag, idx) => (
                    <li key={idx} className="text-xs text-slate-800 flex items-start gap-2 bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
                      <span className="text-red-500 font-bold shrink-0">⚠️</span>
                      <span className="font-medium">{flag}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-500 italic bg-white p-3 rounded-xl">
                  {pickLang(
                    lang,
                    'No blatant red flags or suspicious keywords detected in the submitted text.',
                    'ಸಲ್ಲಿಸಿದ ಪಠ್ಯದಲ್ಲಿ ಯಾವುದೇ ಸ್ಪಷ್ಟ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು ಅಥವಾ ಅನುಮಾನಾಸ್ಪದ ಪದಗಳು ಪತ್ತೆಯಾಗಿಲ್ಲ.',
                    'दिए गए संदेश में कोई स्पष्ट खतरे का संकेत या संदिग्ध शब्द नहीं मिला।'
                  )}
                </p>
              )}
            </div>

            {/* Action Advice */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  {pickLang(lang, 'What You Should Do Now', 'ನೀವು ಈಗ ಏನು ಮಾಡಬೇಕು', 'अब आपको क्या करना चाहिए')}
                </h4>
                <button
                  onClick={handleCopyAdvice}
                  className="text-xs text-slate-600 hover:text-slate-900 flex items-center gap-1 font-semibold"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied
                    ? pickLang(lang, 'Copied', 'ಕಾಪಿ ಆಯಿತು', 'कॉपी हुआ')
                    : pickLang(lang, 'Copy', 'ಕಾಪಿ ಮಾಡಿ', 'कॉपी करें')}
                </button>
              </div>

              <ul className="space-y-2.5">
                {result.actionAdvice.map((advice, idx) => (
                  <li key={idx} className="text-xs text-slate-800 flex items-start gap-2 bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
                    <span className="text-blue-600 font-bold shrink-0">➜</span>
                    <span className="font-medium">{advice}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
