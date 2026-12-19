import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, QrCode, ShieldAlert, Smartphone, ArrowRight, RefreshCw, Volume2 } from 'lucide-react';
import { speakText } from '../utils/tts';
import { Language } from '../types';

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
          <span>{lang === 'kn' ? 'ಕ್ಯೂಆರ್ ಕೋಡ್ ಮೋಸದ ಸಿಮ್ಯುಲೇಟರ್' : '1. UPI QR Code Trap Simulator'}</span>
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
          <span>{lang === 'kn' ? 'ನಕಲಿ vs ನಿಜವಾದ SMS ಹೋಲಿಕೆ' : '2. Fake vs Real SMS Comparator'}</span>
        </button>
      </div>

      {/* Simulator 1: QR Code Trap */}
      {activeTab === 'qr_simulator' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-2">
                Hands-on Lab
              </div>
              <h3 className={`font-bold text-slate-900 ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
                {lang === 'kn'
                  ? 'ಪರೀಕ್ಷಿಸಿ: ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಹಣ ಪಡೆಯಲು ಸಾಧ್ಯವೇ?'
                  : 'Interactive Test: Can you receive money by entering a UPI PIN?'}
              </h3>
              <p className="text-slate-600 text-sm mt-1">
                Experience the exact psychological trap scammers use on OLX, WhatsApp, and Facebook Marketplace.
              </p>
            </div>
            <button
              onClick={() => speakText(
                "Warning: Entering a UPI PIN always debits money from your account. Never enter your PIN to receive funds.",
                lang
              )}
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg self-start"
            >
              <Volume2 className="w-4 h-4 text-blue-600" />
              Listen Warning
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
                    <h4 className="text-lg font-bold text-slate-900">Scenario: You put up a study table for sale</h4>
                    <p className="text-sm text-slate-600 mt-2">
                      A buyer messaged you: <br />
                      <span className="italic font-medium text-slate-800">
                        "Sir, I am transferring ₹4,500 advance right now. Please scan this QR code and approve with your PIN to receive money into your bank."
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                    <button
                      onClick={() => setQrStep('pin_screen')}
                      className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md shadow-red-500/20"
                    >
                      Scan QR Code & Enter PIN
                    </button>
                    <button
                      onClick={() => setQrStep('safe_choice')}
                      className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md shadow-emerald-500/20"
                    >
                      Refuse & Say: "Receiving money needs NO PIN!"
                    </button>
                  </div>
                </div>
              )}

              {qrStep === 'pin_screen' && (
                <div className="max-w-xs mx-auto bg-slate-900 text-white rounded-3xl p-6 shadow-2xl border-4 border-slate-800">
                  <div className="flex justify-between items-center text-xs text-slate-400 mb-4 pb-2 border-b border-slate-800">
                    <span>UPI Secure Gateway</span>
                    <span className="text-emerald-400">● 256-bit</span>
                  </div>

                  <div className="text-center my-4">
                    <p className="text-xs text-slate-400 uppercase">Transferring to</p>
                    <p className="text-base font-bold text-white">Capt. Ramesh Kumar (Scammer)</p>
                    <p className="text-xs text-slate-400">upi_merchant99@bank</p>
                    <div className="text-3xl font-black text-amber-400 mt-3">₹4,500</div>
                    <p className="text-[11px] text-red-400 mt-1 font-semibold">DEBIT from State Bank of India</p>
                  </div>

                  <div className="space-y-3 pt-3">
                    <label className="text-xs text-slate-300 font-medium block text-center">
                      Enter 4-Digit UPI PIN to Confirm Payment:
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
                      Confirm Payment
                    </button>
                    <button
                      onClick={resetQr}
                      className="w-full py-1 text-xs text-slate-400 hover:text-white"
                    >
                      Cancel Simulation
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
                    <h4 className="text-xl font-black text-red-700">TRAP TRIGGERED! You Lost ₹4,500!</h4>
                    <p className="text-sm text-red-800 mt-2 font-medium">
                      Notice what just happened: The scammer sent you a <strong>Payment Request (Collect Call)</strong>.
                      Entering your UPI PIN authorises money to <strong>LEAVE</strong> your bank account, not enter it!
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-xl text-left border border-red-200 text-xs space-y-2 text-slate-700">
                    <p className="font-bold text-red-900">Why victims fall for this:</p>
                    <p>• The scammer called it a "receiving barcode".</p>
                    <p>• They put false urgency ("I am a military officer, I cannot wait").</p>
                    <p>• Victims confuse ATM cards (which need PIN for cash) with UPI receiving.</p>
                  </div>

                  <button
                    onClick={resetQr}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-all"
                  >
                    <RefreshCw className="w-4 h-4" /> Try Again Safely
                  </button>
                </div>
              )}

              {qrStep === 'safe_choice' && (
                <div className="bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-6 text-center space-y-4 animate-in fade-in">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-emerald-700">EXCELLENT! You Prevented a Scam!</h4>
                    <p className="text-sm text-emerald-900 mt-2 font-medium">
                      You remembered the Golden Rule of UPI: To receive money, only your mobile number or UPI ID is needed. You never scan a QR code or enter a PIN to receive money!
                    </p>
                  </div>

                  <button
                    onClick={resetQr}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-all"
                  >
                    <RefreshCw className="w-4 h-4" /> Restart Test
                  </button>
                </div>
              )}
            </div>

            {/* Right: Golden Rules */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
                <h4 className="font-bold text-amber-900 flex items-center gap-2 text-sm uppercase tracking-wide">
                  <ShieldAlert className="w-4 h-4 text-amber-600" />
                  The 3 Golden Rules of UPI
                </h4>
                <ul className="mt-3 space-y-3 text-xs text-amber-950">
                  <li className="flex gap-2 items-start">
                    <span className="font-bold text-amber-700">1.</span>
                    <span><strong>PIN = Money Goes OUT:</strong> Entering your 4 or 6 digit PIN always withdraws money from your account.</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <span className="font-bold text-amber-700">2.</span>
                    <span><strong>Receiving is Automatic:</strong> When someone genuinely sends you money, it directly lands in your bank without any action.</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <span className="font-bold text-amber-700">3.</span>
                    <span><strong>Reject Collect Requests:</strong> If a notification asks you to "Pay" or "Approve", decline immediately.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 text-xs text-blue-950">
                <h5 className="font-bold text-blue-900 mb-2">Did You Know?</h5>
                <p>
                  Over 45% of digital scams targeting first-time college students and seniors in India are QR code payment inversion traps on second-hand marketplaces like OLX and Quikr.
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
              Spot the Red Flags: Fake Bank Alert vs Real Bank Alert
            </h3>
            <p className="text-slate-600 text-sm mt-1">
              Click on the highlighted red and green hotspots to inspect the forensic differences between a scam SMS and an authentic bank notification.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Fake SMS Card */}
            <div className="bg-red-50/50 border-2 border-red-300 rounded-2xl p-6 relative">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full">
                  🚨 SCAM / PHISHING SMS
                </span>
                <span className="text-xs font-semibold text-red-700">High Risk</span>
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
                  <p className="text-xs text-slate-400">Sender:</p>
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
                  <p className="text-xs text-slate-400">Message Body:</p>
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
                  Red Flag Highlights:
                </p>
                <p>• <strong>Personal Mobile Number:</strong> Banks NEVER send official notifications from 10-digit (+91 9xxx) phone numbers.</p>
                <p>• <strong>Suspicious Domain (.xyz):</strong> Real SBI domain is onlinesbi.sbi or sbi.co.in, never random .xyz or .top URLs.</p>
                <p>• <strong>Fear & Urgency:</strong> Threatens "permanent freeze" within hours to trigger emotional panic.</p>
              </div>
            </div>

            {/* Real SMS Card */}
            <div className="bg-emerald-50/50 border-2 border-emerald-300 rounded-2xl p-6 relative">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-full">
                  ✅ AUTHENTIC BANK ALERT
                </span>
                <span className="text-xs font-semibold text-emerald-700">Genuine</span>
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
                  <p className="text-xs text-slate-400">Sender Header:</p>
                  <p className="font-bold text-emerald-700">VM-SBIINB (Registered Header)</p>
                </div>

                <div
                  onClick={() => setSelectedHotspot('body_real')}
                  className={`cursor-pointer p-2 rounded-lg transition-all border ${
                    selectedHotspot === 'body_real'
                      ? 'bg-emerald-100 border-emerald-500'
                      : 'hover:bg-emerald-50 border-transparent'
                  }`}
                >
                  <p className="text-xs text-slate-400">Message Body:</p>
                  <p className="text-xs leading-relaxed text-slate-900">
                    "Your A/c ending 4892 was debited for INR 450.00 on 07-Oct at Supermarket via UPI (Ref: 428190342). Avl Bal: INR 12,350.50. If not done by you, SMS BLOCK to 567676 or call 1800 11 2211."
                  </p>
                </div>
              </div>

              {/* Explanations for selected */}
              <div className="mt-4 text-xs text-emerald-900 space-y-2">
                <p className="font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Legitimate Attributes:
                </p>
                <p>• <strong>Registered Telecom Header:</strong> Two-letter operator prefix + entity code (VM-SBIINB, AX-HDFCBK).</p>
                <p>• <strong>Masked Account Number:</strong> Only discloses the last 4 digits (ending 4892).</p>
                <p>• <strong>No External Links:</strong> Provides official 1800 toll-free number or bank shortcode (567676).</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
