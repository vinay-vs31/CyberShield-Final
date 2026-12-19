import React, { useState } from 'react';
import { PhoneCall, AlertCircle, ShieldAlert, CheckCircle2, Copy, Check, Clock, ExternalLink, Volume2, LifeBuoy } from 'lucide-react';
import { Language } from '../types';
import { speakText } from '../utils/tts';

interface EmergencyHelpProps {
  seniorMode: boolean;
  lang: Language;
}

export const EmergencyHelp: React.FC<EmergencyHelpProps> = ({ seniorMode, lang }) => {
  const [copiedNumber, setCopiedNumber] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState<'upi_loss' | 'otp_leak' | 'remote_app' | 'digital_arrest'>('upi_loss');

  const handleCopy1930 = () => {
    navigator.clipboard.writeText('1930');
    setCopiedNumber(true);
    setTimeout(() => setCopiedNumber(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Red Alert Banner: The 1930 Helpline */}
      <div className="bg-gradient-to-r from-red-600 to-rose-700 text-white rounded-3xl p-6 md:p-8 shadow-lg shadow-red-500/20 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 text-white text-xs font-black uppercase tracking-wider backdrop-blur-xs">
              <ShieldAlert className="w-4 h-4 text-amber-300" />
              National Cybercrime Rapid Response
            </div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight">
              {lang === 'kn' ? 'ತುರ್ತು ಸೈಬರ್ ಸಹಾಯವಾಣಿ: 1930' : 'Emergency Cyber Helpline: Dial 1930'}
            </h2>
            <p className="text-red-100 text-sm max-w-2xl leading-relaxed">
              {lang === 'kn'
                ? 'ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಹಣ ಕಳೆದುಕೊಂಡರೆ ಯಾವುದೇ ಹಿಂಜರಿಕೆಯಿಲ್ಲದೆ ತಕ್ಷಣ ೧೯೩೦ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ. ಗೃಹ ಸಚಿವಾಲಯದ 24x7 ಉಚಿತ ಸಹಾಯವಾಣಿ.'
                : 'If you have lost money to an online fraudster, dial 1930 immediately. Operated 24x7 by the Ministry of Home Affairs (I4C) in coordination with major banks to freeze funds in transit.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleCopy1930}
              className="px-6 py-3.5 bg-white text-red-700 hover:bg-red-50 font-black rounded-2xl text-base flex items-center gap-2 shadow-lg transition-all cursor-pointer"
            >
              <PhoneCall className="w-5 h-5 text-red-600" />
              {copiedNumber ? 'Copied 1930' : 'Dial / Copy 1930'}
            </button>

            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 bg-red-900/60 hover:bg-red-900/80 text-white font-bold rounded-2xl text-xs flex items-center gap-1.5 border border-red-400/40 transition-all"
            >
              cybercrime.gov.in <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => speakText(
                "Emergency alert: If you have lost money, immediately call the National Cybercrime Helpline at 1930 within 2 hours. Also notify your bank to freeze transactions.",
                lang
              )}
              className="p-3.5 bg-white/20 hover:bg-white/30 text-white rounded-2xl transition-all"
              title="Listen Audio"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* The Golden Hour Rule Explanation */}
      <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start gap-5">
        <div className="w-14 h-14 bg-amber-500 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-md shadow-amber-500/20">
          <Clock className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-black text-amber-950">
              {lang === 'kn' ? 'ಏನಿದು "ಗೋಲ್ಡನ್ ಅವರ್" (ಸುವರ್ಣ ಅವಧಿ)?' : 'The "Golden Hour" Protocol (First 2 Hours)'}
            </h3>
            <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-900">
              Crucial
            </span>
          </div>
          <p className="text-xs text-amber-900 leading-relaxed font-medium">
            When cybercriminals steal money via UPI or Net Banking, they route the stolen funds through intermediate "mule accounts" before cashing out at ATMs.
            If you call <strong>1930 within 2 hours</strong> of the fraudulent transaction, the police nodal officer issues a direct hold API request to the beneficiary bank, freezing the funds before the scammer can withdraw them!
          </p>
        </div>
      </div>

      {/* Incident Triage Wizard */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
        <div>
          <h3 className={`font-black text-slate-900 ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
            {lang === 'kn' ? 'ನಿಮ್ಮೊಂದಿಗೆ ಏನು ಸಂಭವಿಸಿದೆ? ತಕ್ಷಣದ ಪರಿಹಾರ ಮಾರ್ಗಸೂಚಿ:' : 'Incident Triage: What just happened to you?'}
          </h3>
          <p className="text-slate-600 text-xs mt-1">
            Select your scenario below for step-by-step containment instructions.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            onClick={() => setSelectedIncident('upi_loss')}
            className={`p-3.5 rounded-xl border text-left font-bold text-xs transition-all ${
              selectedIncident === 'upi_loss'
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            💸 Transferred Money via UPI
          </button>

          <button
            onClick={() => setSelectedIncident('otp_leak')}
            className={`p-3.5 rounded-xl border text-left font-bold text-xs transition-all ${
              selectedIncident === 'otp_leak'
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            🔑 Shared Bank OTP / Password
          </button>

          <button
            onClick={() => setSelectedIncident('remote_app')}
            className={`p-3.5 rounded-xl border text-left font-bold text-xs transition-all ${
              selectedIncident === 'remote_app'
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            📱 Installed AnyDesk / Unknown APK
          </button>

          <button
            onClick={() => setSelectedIncident('digital_arrest')}
            className={`p-3.5 rounded-xl border text-left font-bold text-xs transition-all ${
              selectedIncident === 'digital_arrest'
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            👮 Police / Digital Arrest Threat
          </button>
        </div>

        {/* Action Checklist for Active Scenario */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
          {selectedIncident === 'upi_loss' && (
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                Action Plan: You Sent Money via UPI to a Scammer
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-red-600">Minute 0 - 15</span>
                  <p className="font-bold text-xs text-slate-900">Step 1: Note UPI Ref / UTR</p>
                  <p className="text-[11px] text-slate-600">Open GPay/PhonePe/Paytm transaction history and copy the 12-digit UTR / UPI Reference Number.</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-amber-600">Minute 15 - 30</span>
                  <p className="font-bold text-xs text-slate-900">Step 2: Dial 1930</p>
                  <p className="text-[11px] text-slate-600">Give your Bank Name, Account Number, UTR Number, and fraudster UPI ID so police trigger immediate hold.</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-emerald-600">Within 24 Hours</span>
                  <p className="font-bold text-xs text-slate-900">Step 3: File on cybercrime.gov.in</p>
                  <p className="text-[11px] text-slate-600">File a formal cyber complaint with transaction screenshots to obtain an official acknowledgment for your bank.</p>
                </div>
              </div>
            </div>
          )}

          {selectedIncident === 'otp_leak' && (
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                Action Plan: You Accidentally Shared an OTP or Password
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-red-600">Immediate</span>
                  <p className="font-bold text-xs text-slate-900">Step 1: Call Bank Card Helpline</p>
                  <p className="text-[11px] text-slate-600">Call your bank's toll-free number (printed on ATM card) and request immediate BLOCK on Debit Card and Net Banking.</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-amber-600">Immediate</span>
                  <p className="font-bold text-xs text-slate-900">Step 2: Change Passwords</p>
                  <p className="text-[11px] text-slate-600">From a separate clean device, change your UPI PIN, banking login password, and email password.</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-emerald-600">Follow-up</span>
                  <p className="font-bold text-xs text-slate-900">Step 3: Check Account Statement</p>
                  <p className="text-[11px] text-slate-600">Visit your nearest branch to inspect unauthorized mandates, standing instructions, or pending debits.</p>
                </div>
              </div>
            </div>
          )}

          {selectedIncident === 'remote_app' && (
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                Action Plan: You Installed AnyDesk / TeamViewer / Unknown APK
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-red-600">Step 1: Sever Connectivity</span>
                  <p className="font-bold text-xs text-slate-900">Turn On Airplane Mode</p>
                  <p className="text-[11px] text-slate-600">Immediately switch off Mobile Data and Wi-Fi. This instantly cuts the scammer's live screen feed.</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-amber-600">Step 2: Uninstall App</span>
                  <p className="font-bold text-xs text-slate-900">Remove Remote Software</p>
                  <p className="text-[11px] text-slate-600">Go to Settings &gt; Apps, locate AnyDesk / QuickSupport / suspicious APK and tap "Uninstall".</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-emerald-600">Step 3: Verify Banking Apps</span>
                  <p className="font-bold text-xs text-slate-900">Reset UPI & Biometrics</p>
                  <p className="text-[11px] text-slate-600">Once safe, reset UPI PINs on all payment apps and verify no new devices are linked.</p>
                </div>
              </div>
            </div>
          )}

          {selectedIncident === 'digital_arrest' && (
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                Action Plan: Fake Police / CBI / Digital Arrest Video Call
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-red-600">Immediate</span>
                  <p className="font-bold text-xs text-slate-900">Step 1: Hang Up The Call</p>
                  <p className="text-[11px] text-slate-600">Disconnect immediately! There is no legal provision for arrest over Skype or WhatsApp video call in India.</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-amber-600">DO NOT SEND</span>
                  <p className="font-bold text-xs text-slate-900">Step 2: Never Transfer Money</p>
                  <p className="text-[11px] text-slate-600">No judge or police officer will ever ask you to deposit money into a "verification account" or "RBI locker".</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-emerald-600">Report</span>
                  <p className="font-bold text-xs text-slate-900">Step 3: Report on Chakshu Portal</p>
                  <p className="text-[11px] text-slate-600">Report the scammer's phone number on the government Chakshu portal (sancharsaathi.gov.in) to disconnect their SIM.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Evidence Checklist for Filing Cyber Complaint */}
        <div className="border-t border-slate-100 pt-6">
          <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 mb-3">
            Checklist: Documents to keep ready when filing a 1930 / cybercrime.gov.in complaint:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs text-slate-700">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-start gap-2">
              <span className="text-blue-600 font-bold">✔</span>
              <span>12-digit UTR / UPI Transaction Reference IDs</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-start gap-2">
              <span className="text-blue-600 font-bold">✔</span>
              <span>Screenshots of SMS / WhatsApp chats with Scammer</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-start gap-2">
              <span className="text-blue-600 font-bold">✔</span>
              <span>Bank Account statement showing debit entry</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-start gap-2">
              <span className="text-blue-600 font-bold">✔</span>
              <span>Scammer's Phone Number, UPI ID, or Website URL</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
