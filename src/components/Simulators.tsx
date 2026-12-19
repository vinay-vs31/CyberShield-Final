import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, QrCode, ShieldAlert, Smartphone, ArrowRight, RefreshCw, Volume2 } from 'lucide-react';
import { speakText } from '../utils/tts';
import { Language } from '../types';
import { pickLang } from '../data/translations';

interface SimulatorsProps {
  seniorMode: boolean;
  lang: Language;
}

export const Simulators: React.FC<SimulatorsProps> = ({ seniorMode, lang }) => {
  // Simulator 1: QR Trap
  const [qrStep, setQrStep] = useState<'intro' | 'scanning' | 'pin_screen' | 'trapped' | 'safe_choice'>('intro');
  const [enteredPin, setEnteredPin] = useState('');

  // Simulator 2: Fake vs Real SMS Hotspots
  const [activeTab, setActiveTab] = useState<'qr_simulator' | 'sms_comparator'>('qr_simulator');
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);

  const resetQr = () => {
    setQrStep('intro');
    setEnteredPin('');
  };

  return (
    <div className="space-y-8">
      {/* Tab Switcher */}
      <div className="flex flex-wrap gap-3 border-b border-slate-200 pb-4">
        <button
          onClick={() => setActiveTab('qr_simulator')}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold transition-all ${
            activeTab === 'qr_simulator'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
          }`}
        >
          <QrCode className="w-5 h-5" />
          <span>
            {pickLang(
              lang,
              '1. UPI QR Code Trap Simulator',
              '1. ಕ್ಯೂಆರ್ ಕೋಡ್ ಮೋಸದ ಸಿಮ್ಯುಲೇಟರ್',
              '1. UPI QR कोड जाल सिम्युलेटर'
            )}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('sms_comparator')}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold transition-all ${
            activeTab === 'sms_comparator'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
          }`}
        >
          <Smartphone className="w-5 h-5" />
          <span>
            {pickLang(
              lang,
              '2. Fake vs Real SMS Comparator',
              '2. ನಕಲಿ vs ನಿಜವಾದ SMS ಹೋಲಿಕೆ',
              '2. नकली बनाम असली SMS तुलना'
            )}
          </span>
        </button>
      </div>

      {/* Simulator 1: QR Code Trap */}
      {activeTab === 'qr_simulator' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-2">
                {pickLang(lang, 'Hands-on Lab', 'ಪ್ರಾಯೋಗಿಕ ಪ್ರಯೋಗ', 'प्रायोगिक अभ्यास')}
              </div>
              <h3 className={`font-bold text-slate-900 ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
                {pickLang(
                  lang,
                  'Interactive Test: Can you receive money by entering a UPI PIN?',
                  'ಪರೀಕ್ಷಿಸಿ: ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಹಣ ಪಡೆಯಲು ಸಾಧ್ಯವೇ?',
                  'परीक्षण करें: क्या UPI PIN डालकर पैसे प्राप्त किए जा सकते हैं?'
                )}
              </h3>
              <p className="text-slate-600 text-sm mt-1">
                {pickLang(
                  lang,
                  'Experience the exact psychological trap scammers use on OLX, WhatsApp, and Facebook Marketplace.',
                  'OLX, WhatsApp ಮತ್ತು Facebook Marketplace ನಲ್ಲಿ ವಂಚಕರು ಬಳಸುವ ನಿಖರ ತಂತ್ರವನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಅನುಭವಿಸಿ.',
                  'OLX, WhatsApp और Facebook Marketplace पर ठगों द्वारा अपनाई जाने वाली चाल को सुरक्षित रूप से समझें।'
                )}
              </p>
            </div>
            <button
              onClick={() => speakText(
                pickLang(
                  lang,
                  'Warning: Entering a UPI PIN always debits money from your account. Never enter your PIN to receive funds.',
                  'ಎಚ್ಚರಿಕೆ: UPI PIN ಹಾಕಿದರೆ ಯಾವಾಗಲೂ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತವಾಗುತ್ತದೆ. ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ PIN ಹಾಕಬೇಡಿ.',
                  'चेतावनी: UPI PIN डालने से हमेशा आपके खाते से पैसे कटते हैं। पैसे पाने के लिए कभी PIN न डालें।'
                ),
                lang
              )}
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg self-start"
            >
              <Volume2 className="w-4 h-4 text-blue-600" />
              {pickLang(lang, 'Listen Warning', 'ಎಚ್ಚರಿಕೆ ಆಲಿಸಿ', 'चेतावनी सुनें')}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Interactive Sandbox */}
            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6">
              {qrStep === 'intro' && (
                <div className="space-y-5 text-center py-4">
                  <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                    <QrCode className="w-10 h-10" />
                  </div>
                  <div className="max-w-md mx-auto">
                    <h4 className="text-lg font-bold text-slate-900">
                      {pickLang(
                        lang,
                        'Scenario: You put up a study table for sale',
                        'ಸನ್ನಿವೇಶ: ನೀವು ಒಂದು ಸ್ಟಡಿ ಟೇಬಲ್ ಮಾರಾಟಕ್ಕೆ ಹಾಕಿದ್ದೀರಿ',
                        'परिदृश्य: आपने एक स्टडी टेबल बिक्री के लिए लगाई है'
                      )}
                    </h4>
                    <p className="text-sm text-slate-600 mt-2">
                      {pickLang(lang, 'A buyer messaged you:', 'ಖರೀದಿದಾರರು ನಿಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿದ್ದಾರೆ:', 'एक खरीदार ने आपको संदेश भेजा:')}{' '}
                      <br />
                      <span className="italic font-medium text-slate-800">
                        {pickLang(
                          lang,
                          '"Sir, I am transferring ₹4,500 advance right now. Please scan this QR code and approve with your PIN to receive money into your bank."',
                          '"ಸರ್, ನಾನು ಈಗಲೇ ₹4,500 ಅಡ್ವಾನ್ಸ್ ಕಳುಹಿಸುತ್ತಿದ್ದೇನೆ. ದಯವಿಟ್ಟು ಈ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ, ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ಗೆ ಹಣ ಪಡೆಯಲು PIN ಹಾಕಿ."',
                          '"सर, मैं अभी ₹4,500 एडवांस भेज रहा हूँ। कृपया यह QR कोड स्कैन करें और पैसे पाने के लिए अपना PIN डालकर मंज़ूरी दें।"'
                        )}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                    <button
                      onClick={() => setQrStep('pin_screen')}
                      className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md shadow-red-500/20"
                    >
                      {pickLang(lang, 'Scan QR Code & Enter PIN', 'QR ಸ್ಕ್ಯಾನ್ ಮಾಡಿ & PIN ಹಾಕಿ', 'QR स्कैन करें और PIN डालें')}
                    </button>
                    <button
                      onClick={() => setQrStep('safe_choice')}
                      className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md shadow-emerald-500/20"
                    >
                      {pickLang(
                        lang,
                        'Refuse & Say: "Receiving money needs NO PIN!"',
                        'ನಿರಾಕರಿಸಿ: "ಹಣ ಪಡೆಯಲು PIN ಬೇಕಿಲ್ಲ!"',
                        'मना करें: "पैसे पाने के लिए PIN नहीं चाहिए!"'
                      )}
                    </button>
                  </div>
                </div>
              )}

              {qrStep === 'pin_screen' && (
                <div className="max-w-xs mx-auto bg-slate-900 text-white rounded-3xl p-6 shadow-2xl border-4 border-slate-800">
                  <div className="flex justify-between items-center text-xs text-slate-400 mb-4 pb-2 border-b border-slate-800">
                    <span>{pickLang(lang, 'UPI Secure Gateway', 'UPI ಸುರಕ್ಷಿತ ಗೇಟ್‌ವೇ', 'UPI सुरक्षित गेटवे')}</span>
                    <span className="text-emerald-400">● 256-bit</span>
                  </div>

                  <div className="text-center my-4">
                    <p className="text-xs text-slate-400 uppercase">
                      {pickLang(lang, 'Transferring to', 'ವರ್ಗಾವಣೆಯಾಗುತ್ತಿರುವವರು', 'भेजा जा रहा है')}
                    </p>
                    <p className="text-base font-bold text-white">
                      {pickLang(lang, 'Capt. Ramesh Kumar (Scammer)', 'ಕ್ಯಾಪ್ಟನ್ ರಮೇಶ್ ಕುಮಾರ್ (ವಂಚಕ)', 'कैप्टन रमेश कुमार (ठग)')}
                    </p>
                    <p className="text-xs text-slate-400">upi_merchant99@bank</p>
                    <div className="text-3xl font-black text-amber-400 mt-3">₹4,500</div>
                    <p className="text-[11px] text-red-400 mt-1 font-semibold">
                      {pickLang(lang, 'DEBIT from State Bank of India', 'SBI ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತ (DEBIT)', 'स्टेट बैंक ऑफ इंडिया से कटौती (DEBIT)')}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3">
                    <label className="text-xs text-slate-300 font-medium block text-center">
                      {pickLang(
                        lang,
                        'Enter 4-Digit UPI PIN to Confirm Payment:',
                        'ಪಾವತಿಯನ್ನು ದೃಢೀಕರಿಸಲು 4-ಅಂಕಿಯ UPI PIN ನಮೂದಿಸಿ:',
                        'भुगतान की पुष्टि के लिए 4-अंकों का UPI PIN डालें:'
                      )}
                    </label>
                    <input
                      type="password"
                      maxLength={4}
                      value={enteredPin}
                      onChange={(e) => setEnteredPin(e.target.value.replace(/\D/g, ''))}
                      placeholder="••••"
                      className="w-full text-center text-2xl tracking-[0.5em] py-2 bg-slate-800 rounded-xl border border-slate-700 text-white focus:outline-none focus:border-amber-400"
                    />
                    <button
                      disabled={enteredPin.length < 4}
                      onClick={() => setQrStep('trapped')}
                      className="w-full py-3 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-bold rounded-xl text-sm transition-all"
                    >
                      {pickLang(lang, 'Confirm Payment', 'ಪಾವತಿ ದೃಢೀಕರಿಸಿ', 'भुगतान की पुष्टि करें')}
                    </button>
                    <button
                      onClick={resetQr}
                      className="w-full py-1 text-xs text-slate-400 hover:text-white"
                    >
                      {pickLang(lang, 'Cancel Simulation', 'ಸಿಮ್ಯುಲೇಶನ್ ರದ್ದುಗೊಳಿಸಿ', 'सिम्युलेशन रद्द करें')}
                    </button>
                  </div>
                </div>
              )}

              {qrStep === 'trapped' && (
                <div className="bg-red-50 border-2 border-red-500 rounded-2xl p-6 text-center space-y-4 animate-in fade-in">
                  <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto">
                    <AlertTriangle className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-red-700">
                      {pickLang(
                        lang,
                        'TRAP TRIGGERED! You Lost ₹4,500!',
                        'ಮೋಸದ ಬಲೆ! ನೀವು ₹4,500 ಕಳೆದುಕೊಂಡಿರಿ!',
                        'जाल में फँस गए! आपने ₹4,500 खो दिए!'
                      )}
                    </h4>
                    <p className="text-sm text-red-800 mt-2 font-medium">
                      {pickLang(
                        lang,
                        'Notice what just happened: The scammer sent you a Payment Request (Collect Call). Entering your UPI PIN authorises money to LEAVE your bank account, not enter it!',
                        'ಗಮನಿಸಿ: ವಂಚಕರು ನಿಮಗೆ ಪಾವತಿ ವಿನಂತಿ (Collect Request) ಕಳುಹಿಸಿದ್ದರು. UPI PIN ಹಾಕಿದರೆ ಹಣ ಖಾತೆಯಿಂದ ಹೊರಹೋಗುತ್ತದೆ, ಬರುವುದಿಲ್ಲ!',
                        'ध्यान दें: ठग ने आपको भुगतान अनुरोध (कलेक्ट रिक्वेस्ट) भेजा था। UPI PIN डालने से पैसे आपके खाते से बाहर जाते हैं, अंदर नहीं आते!'
                      )}
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-xl text-left border border-red-200 text-xs space-y-2 text-slate-700">
                    <p className="font-bold text-red-900">
                      {pickLang(lang, 'Why victims fall for this:', 'ಜನರು ಇದಕ್ಕೆ ಯಾಕೆ ಮೋಸ ಹೋಗುತ್ತಾರೆ:', 'लोग इसमें क्यों फँस जाते हैं:')}
                    </p>
                    <p>
                      {pickLang(
                        lang,
                        '• The scammer called it a "receiving barcode".',
                        '• ವಂಚಕರು ಅದನ್ನು "ಹಣ ಪಡೆಯುವ ಬಾರ್‌ಕೋಡ್" ಎಂದು ಸುಳ್ಳು ಹೇಳಿದರು.',
                        '• ठग ने इसे "पैसे पाने वाला बारकोड" बताया।'
                      )}
                    </p>
                    <p>
                      {pickLang(
                        lang,
                        '• They put false urgency ("I am a military officer, I cannot wait").',
                        '• ಅವರು ಸುಳ್ಳು ಅವಸರ ಹುಟ್ಟಿಸಿದರು ("ನಾನು ಸೇನಾ ಅಧಿಕಾರಿ, ಕಾಯಲು ಸಾಧ್ಯವಿಲ್ಲ").',
                        '• उन्होंने झूठी जल्दबाज़ी दिखाई ("मैं सेना का अधिकारी हूँ, इंतज़ार नहीं कर सकता")।'
                      )}
                    </p>
                    <p>
                      {pickLang(
                        lang,
                        '• Victims confuse ATM cards (which need PIN for cash) with UPI receiving.',
                        '• ಜನರು ATM ಕಾರ್ಡ್ (ಹಣ ತೆಗೆಯಲು PIN ಬೇಕು) ಮತ್ತು UPI ಹಣ ಪಡೆಯುವ ಪ್ರಕ್ರಿಯೆಯ ನಡುವೆ ಗೊಂದಲ ಮಾಡಿಕೊಳ್ಳುತ್ತಾರೆ.',
                        '• लोग ATM कार्ड (नकद निकालने के लिए PIN) और UPI से पैसे पाने में भ्रमित हो जाते हैं।'
                      )}
                    </p>
                  </div>

                  <button
                    onClick={resetQr}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-all"
                  >
                    <RefreshCw className="w-4 h-4" /> {pickLang(lang, 'Try Again Safely', 'ಮತ್ತೆ ಸುರಕ್ಷಿತವಾಗಿ ಪ್ರಯತ್ನಿಸಿ', 'फिर से सुरक्षित रूप से आज़माएँ')}
                  </button>
                </div>
              )}

              {qrStep === 'safe_choice' && (
                <div className="bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-6 text-center space-y-4 animate-in fade-in">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-emerald-700">
                      {pickLang(
                        lang,
                        'EXCELLENT! You Prevented a Scam!',
                        'ಅದ್ಭುತ! ನೀವು ವಂಚನೆಯನ್ನು ತಡೆದಿರಿ!',
                        'बहुत बढ़िया! आपने ठगी को रोक दिया!'
                      )}
                    </h4>
                    <p className="text-sm text-emerald-900 mt-2 font-medium">
                      {pickLang(
                        lang,
                        'You remembered the Golden Rule of UPI: To receive money, only your mobile number or UPI ID is needed. You never scan a QR code or enter a PIN to receive money!',
                        'ನೀವು UPI ಯ ಸುವರ್ಣ ನಿಯಮವನ್ನು ನೆನಪಿಟ್ಟುಕೊಂಡಿರಿ: ಹಣ ಪಡೆಯಲು ನಿಮ್ಮ ಮೊಬೈಲ್ ನಂಬರ್ ಅಥವಾ UPI ID ಮಾತ್ರ ಸಾಕು. ಹಣ ಪಡೆಯಲು QR ಸ್ಕ್ಯಾನ್ ಮಾಡುವ ಅಥವಾ PIN ಹಾಕುವ ಅಗತ್ಯವಿಲ್ಲ!',
                        'आपने UPI का सुनहरा नियम याद रखा: पैसे पाने के लिए केवल आपका मोबाइल नंबर या UPI ID चाहिए। पैसे पाने के लिए कभी QR कोड स्कैन या PIN दर्ज नहीं करना पड़ता!'
                      )}
                    </p>
                  </div>

                  <button
                    onClick={resetQr}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-all"
                  >
                    <RefreshCw className="w-4 h-4" /> {pickLang(lang, 'Restart Test', 'ಪರೀಕ್ಷೆ ಮರುಪ್ರಾರಂಭಿಸಿ', 'टेस्ट फिर से शुरू करें')}
                  </button>
                </div>
              )}
            </div>

            {/* Right: Golden Rules */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
                <h4 className="font-bold text-amber-900 flex items-center gap-2 text-sm uppercase tracking-wide">
                  <ShieldAlert className="w-4 h-4 text-amber-600" />
                  {pickLang(lang, 'The 3 Golden Rules of UPI', 'UPI ಯ 3 ಸುವರ್ಣ ನಿಯಮಗಳು', 'UPI के 3 सुनहरे नियम')}
                </h4>
                <ul className="mt-3 space-y-3 text-xs text-amber-950">
                  <li className="flex gap-2 items-start">
                    <span className="font-bold text-amber-700">1.</span>
                    <span>
                      <strong>{pickLang(lang, 'PIN = Money Goes OUT:', 'PIN = ಹಣ ಹೊರಹೋಗುತ್ತದೆ:', 'PIN = पैसा बाहर जाता है:')}</strong>{' '}
                      {pickLang(
                        lang,
                        'Entering your 4 or 6 digit PIN always withdraws money from your account.',
                        '4 ಅಥವಾ 6 ಅಂಕಿಯ PIN ಹಾಕಿದರೆ ಯಾವಾಗಲೂ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಹೋಗುತ್ತದೆ.',
                        '4 या 6 अंकों का PIN डालने से हमेशा आपके खाते से पैसे कटते हैं।'
                      )}
                    </span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <span className="font-bold text-amber-700">2.</span>
                    <span>
                      <strong>{pickLang(lang, 'Receiving is Automatic:', 'ಹಣ ಪಡೆಯುವುದು ಸ್ವಯಂಚಾಲಿತ:', 'पैसा मिलना स्वचालित है:')}</strong>{' '}
                      {pickLang(
                        lang,
                        'When someone genuinely sends you money, it directly lands in your bank without any action.',
                        'ಯಾರಾದರೂ ನಿಜವಾಗಿಯೂ ಹಣ ಕಳುಹಿಸಿದರೆ, ಅದು ಯಾವುದೇ ಕ್ರಮವಿಲ್ಲದೆ ನೇರವಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ.',
                        'जब कोई सचमुच आपको पैसे भेजता है, तो वह बिना किसी कार्रवाई के सीधे आपके बैंक में आ जाता है।'
                      )}
                    </span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <span className="font-bold text-amber-700">3.</span>
                    <span>
                      <strong>{pickLang(lang, 'Reject Collect Requests:', 'ಕಲೆಕ್ಟ್ ವಿನಂತಿಗಳನ್ನು ತಿರಸ್ಕರಿಸಿ:', 'कलेक्ट रिक्वेस्ट अस्वीकार करें:')}</strong>{' '}
                      {pickLang(
                        lang,
                        'If a notification asks you to "Pay" or "Approve", decline immediately.',
                        'ಯಾವುದೇ ನೋಟಿಫಿಕೇಶನ್ "Pay" ಅಥವಾ "Approve" ಎಂದು ಕೇಳಿದರೆ ತಕ್ಷಣ ನಿರಾಕರಿಸಿ.',
                        'यदि कोई नोटिफिकेशन "Pay" या "Approve" करने को कहे, तो तुरंत मना कर दें।'
                      )}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 text-xs text-blue-950">
                <h5 className="font-bold text-blue-900 mb-2">
                  {pickLang(lang, 'Did You Know?', 'ನಿಮಗೆ ಗೊತ್ತೇ?', 'क्या आप जानते हैं?')}
                </h5>
                <p>
                  {pickLang(
                    lang,
                    'Many digital scams targeting college students and senior citizens in India involve QR code payment traps on online second-hand marketplaces.',
                    'ಭಾರತದಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಹಿರಿಯ ನಾಗರಿಕರನ್ನು ಗುರಿಯಾಗಿಸುವ ಹಲವು ಡಿಜಿಟಲ್ ವಂಚನೆಗಳು ಆನ್‌ಲೈನ್ ಮಾರಾಟ ತಾಣಗಳಲ್ಲಿನ QR ಕೋಡ್ ಬಲೆಗಳಾಗಿರುತ್ತವೆ.',
                    'भारत में छात्रों और वरिष्ठ नागरिकों को निशाना बनाने वाली कई डिजिटल ठगी ऑनलाइन बिक्री प्लेटफॉर्म पर QR कोड भुगतान जाल के ज़रिए होती हैं।'
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Simulator 2: Fake vs Real SMS Comparator */}
      {activeTab === 'sms_comparator' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
          <div className="mb-6 pb-4 border-b border-slate-100">
            <h3 className={`font-bold text-slate-900 ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
              {pickLang(
                lang,
                'Spot the Red Flags: Fake Bank Alert vs Real Bank Alert',
                'ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆ ಗುರುತಿಸಿ: ನಕಲಿ ಬ್ಯಾಂಕ್ SMS vs ನಿಜವಾದ ಬ್ಯಾಂಕ್ SMS',
                'खतरे के संकेत पहचानें: नकली बैंक अलर्ट बनाम असली बैंक अलर्ट'
              )}
            </h3>
            <p className="text-slate-600 text-sm mt-1">
              {pickLang(
                lang,
                'Click on the highlighted red and green hotspots to inspect the forensic differences between a scam SMS and an authentic bank notification.',
                'ವಂಚನೆ SMS ಮತ್ತು ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಸಂದೇಶದ ನಡುವಿನ ವ್ಯತ್ಯಾಸಗಳನ್ನು ನೋಡಲು ಕೆಂಪು ಮತ್ತು ಹಸಿರು ಭಾಗಗಳ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ.',
                'घोटाला SMS और असली बैंक सूचना के बीच के अंतर देखने के लिए लाल और हरे हिस्सों पर क्लिक करें।'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Fake SMS Card */}
            <div className="bg-red-50/50 border-2 border-red-300 rounded-2xl p-6 relative">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full">
                  {pickLang(lang, '🚨 SCAM / PHISHING SMS', '🚨 ನಕಲಿ / ಫಿಶಿಂಗ್ SMS', '🚨 घोटाला / फ़िशिंग SMS')}
                </span>
                <span className="text-xs font-semibold text-red-700">
                  {pickLang(lang, 'High Risk', 'ಹೆಚ್ಚಿನ ಅಪಾಯ', 'उच्च जोखिम')}
                </span>
              </div>

              {/* Simulated Phone Message */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-red-200 space-y-3 text-slate-800 text-sm font-mono">
                <div
                  onClick={() => setSelectedHotspot('sender_fake')}
                  className={`cursor-pointer p-2 rounded-lg transition-all border ${
                    selectedHotspot === 'sender_fake'
                      ? 'bg-red-100 border-red-500'
                      : 'hover:bg-red-50 border-transparent'
                  }`}
                >
                  <p className="text-xs text-slate-400">{pickLang(lang, 'Sender:', 'ಕಳುಹಿಸಿದವರು:', 'प्रेषक:')}</p>
                  <p className="font-bold text-red-700">+91 94821 77219</p>
                </div>

                <div
                  onClick={() => setSelectedHotspot('body_fake')}
                  className={`cursor-pointer p-2 rounded-lg transition-all border ${
                    selectedHotspot === 'body_fake'
                      ? 'bg-red-100 border-red-500'
                      : 'hover:bg-red-50 border-transparent'
                  }`}
                >
                  <p className="text-xs text-slate-400">{pickLang(lang, 'Message Body:', 'ಸಂದೇಶ:', 'संदेश:')}</p>
                  <p className="text-xs leading-relaxed text-slate-900">
                    "Dear Customer, Your SBI Bank account KYC has been suspended today. Please immediately click{' '}
                    <span className="text-blue-600 underline font-semibold">http://sbi-kyc-update.xyz</span> and update Aadhaar OTP or call Officer Sharma at +91 9482177219 to prevent permanent freeze."
                  </p>
                </div>
              </div>

              {/* Explanations for selected */}
              <div className="mt-4 text-xs text-red-900 space-y-2">
                <p className="font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  {pickLang(lang, 'Red Flag Highlights:', 'ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು:', 'खतरे के मुख्य संकेत:')}
                </p>
                <p>
                  • <strong>{pickLang(lang, 'Personal Mobile Number:', 'ವೈಯಕ್ತಿಕ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ:', 'व्यक्तिगत मोबाइल नंबर:')}</strong>{' '}
                  {pickLang(
                    lang,
                    'Banks NEVER send official notifications from 10-digit (+91 9xxx) phone numbers.',
                    'ಬ್ಯಾಂಕ್‌ಗಳು ಎಂದಿಗೂ 10-ಅಂಕಿಯ (+91 9xxx) ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗಳಿಂದ ಅಧಿಕೃತ ಸಂದೇಶ ಕಳುಹಿಸುವುದಿಲ್ಲ.',
                    'बैंक कभी भी 10-अंकों (+91 9xxx) के मोबाइल नंबर से आधिकारिक सूचना नहीं भेजते।'
                  )}
                </p>
                <p>
                  • <strong>{pickLang(lang, 'Suspicious Domain (.xyz):', 'ಅನುಮಾನಾಸ್ಪದ ಡೊಮೇನ್ (.xyz):', 'संदिग्ध डोमेन (.xyz):')}</strong>{' '}
                  {pickLang(
                    lang,
                    'Real SBI domain is onlinesbi.sbi or sbi.co.in, never random .xyz or .top URLs.',
                    'ನಿಜವಾದ SBI ವೆಬ್‌ಸೈಟ್ onlinesbi.sbi ಅಥವಾ sbi.co.in ಆಗಿರುತ್ತದೆ, .xyz ಅಥವಾ .top ಲಿಂಕ್‌ಗಳಲ್ಲ.',
                    'असली SBI डोमेन onlinesbi.sbi या sbi.co.in है, कोई अजीब .xyz या .top लिंक नहीं।'
                  )}
                </p>
                <p>
                  • <strong>{pickLang(lang, 'Fear & Urgency:', 'ಭಯ ಮತ್ತು ಅವಸರ:', 'डर और जल्दबाज़ी:')}</strong>{' '}
                  {pickLang(
                    lang,
                    'Threatens "permanent freeze" within hours to trigger emotional panic.',
                    'ಭಯ ಹುಟ್ಟಿಸಲು ಗಂಟೆಗಳಲ್ಲಿ ಖಾತೆ "ಶಾಶ್ವತವಾಗಿ ಬಂದ್" ಆಗುತ್ತದೆ ಎಂದು ಬೆದರಿಸುತ್ತಾರೆ.',
                    'घबराहट पैदा करने के लिए कुछ घंटों में खाता "स्थायी रूप से बंद" होने की धमकी देता है।'
                  )}
                </p>
              </div>
            </div>

            {/* Real SMS Card */}
            <div className="bg-emerald-50/50 border-2 border-emerald-300 rounded-2xl p-6 relative">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-full">
                  {pickLang(lang, '✅ AUTHENTIC BANK ALERT', '✅ ನಿಜವಾದ ಬ್ಯಾಂಕ್ SMS', '✅ असली बैंक अलर्ट')}
                </span>
                <span className="text-xs font-semibold text-emerald-700">
                  {pickLang(lang, 'Genuine', 'ಅಧಿಕೃತ', 'असली')}
                </span>
              </div>

              {/* Simulated Phone Message */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-emerald-200 space-y-3 text-slate-800 text-sm font-mono">
                <div
                  onClick={() => setSelectedHotspot('sender_real')}
                  className={`cursor-pointer p-2 rounded-lg transition-all border ${
                    selectedHotspot === 'sender_real'
                      ? 'bg-emerald-100 border-emerald-500'
                      : 'hover:bg-emerald-50 border-transparent'
                  }`}
                >
                  <p className="text-xs text-slate-400">{pickLang(lang, 'Sender Header:', 'ಕಳುಹಿಸಿದವರ ಹೆಡರ್:', 'प्रेषक हेडर:')}</p>
                  <p className="font-bold text-emerald-700">
                    VM-SBIINB ({pickLang(lang, 'Registered Header', 'ನೋಂದಾಯಿತ ಹೆಡರ್', 'पंजीकृत हेडर')})
                  </p>
                </div>

                <div
                  onClick={() => setSelectedHotspot('body_real')}
                  className={`cursor-pointer p-2 rounded-lg transition-all border ${
                    selectedHotspot === 'body_real'
                      ? 'bg-emerald-100 border-emerald-500'
                      : 'hover:bg-emerald-50 border-transparent'
                  }`}
                >
                  <p className="text-xs text-slate-400">{pickLang(lang, 'Message Body:', 'ಸಂದೇಶ:', 'संदेश:')}</p>
                  <p className="text-xs leading-relaxed text-slate-900">
                    "Your A/c ending 4892 was debited for INR 450.00 on 07-Oct at Supermarket via UPI (Ref: 428190342). Avl Bal: INR 12,350.50. If not done by you, SMS BLOCK to 567676 or call 1800 11 2211."
                  </p>
                </div>
              </div>

              {/* Explanations for selected */}
              <div className="mt-4 text-xs text-emerald-900 space-y-2">
                <p className="font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  {pickLang(lang, 'Legitimate Attributes:', 'ಅಧಿಕೃತ ಲಕ್ಷಣಗಳು:', 'असली पहचान के बिंदु:')}
                </p>
                <p>
                  • <strong>{pickLang(lang, 'Registered Telecom Header:', 'ನೋಂದಾಯಿತ ಟೆಲಿಕಾಂ ಹೆಡರ್:', 'पंजीकृत टेलीकॉम हेडर:')}</strong>{' '}
                  {pickLang(
                    lang,
                    'Two-letter operator prefix + entity code (VM-SBIINB, AX-HDFCBK).',
                    'ಎರಡು ಅಕ್ಷರಗಳ ಆಪರೇಟರ್ ಕೋಡ್ + ಸಂಸ್ಥೆಯ ಹೆಸರು (VM-SBIINB, AX-HDFCBK).',
                    'दो अक्षरों का ऑपरेटर कोड + संस्था का नाम (VM-SBIINB, AX-HDFCBK)।'
                  )}
                </p>
                <p>
                  • <strong>{pickLang(lang, 'Masked Account Number:', 'ಮರೆಮಾಡಿದ ಖಾತೆ ಸಂಖ್ಯೆ:', 'छिपा हुआ खाता नंबर:')}</strong>{' '}
                  {pickLang(
                    lang,
                    'Only discloses the last 4 digits (ending 4892).',
                    'ಕೇವಲ ಕೊನೆಯ 4 ಅಂಕಿಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ (ending 4892).',
                    'केवल अंतिम 4 अंक दिखाता है (ending 4892)।'
                  )}
                </p>
                <p>
                  • <strong>{pickLang(lang, 'No External Links:', 'ಬಾಹ್ಯ ಲಿಂಕ್‌ಗಳಿರುವುದಿಲ್ಲ:', 'कोई बाहरी लिंक नहीं:')}</strong>{' '}
                  {pickLang(
                    lang,
                    'Provides official 1800 toll-free number or bank shortcode (567676).',
                    'ಅಧಿಕೃತ 1800 ಟೋಲ್-ಫ್ರೀ ಸಂಖ್ಯೆ ಅಥವಾ ಬ್ಯಾಂಕ್ ಶಾರ್ಟ್‌ಕೋಡ್ (567676) ನೀಡುತ್ತದೆ.',
                    'आधिकारिक 1800 टोल-फ्री नंबर या बैंक शॉर्टकोड (567676) प्रदान करता है।'
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
