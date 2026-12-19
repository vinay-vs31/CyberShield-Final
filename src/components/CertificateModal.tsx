import React, { useRef } from 'react';
import { Award, CheckCircle, Download, Printer, Shield, X } from 'lucide-react';

interface CertificateModalProps {
  userName: string;
  score: number;
  totalQuestions: number;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  userName,
  score,
  totalQuestions,
  onClose,
}) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  const certDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 md:p-10 shadow-2xl relative border-8 border-slate-100 max-h-[95vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Printable Certificate Frame */}
        <div className="border-4 border-double border-amber-600/40 p-6 md:p-8 rounded-2xl bg-gradient-to-b from-amber-50/30 via-white to-amber-50/20 text-center relative overflow-hidden">
          {/* Watermark Logo */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
            <Shield className="w-96 h-96 text-blue-900" />
          </div>

          {/* Header */}
          <div className="space-y-2">
            <div className="w-16 h-16 bg-gradient-to-tr from-blue-700 to-indigo-800 text-white rounded-2xl flex items-center justify-center mx-auto shadow-md">
              <Shield className="w-9 h-9" />
            </div>
            <p className="text-xs uppercase font-extrabold tracking-[0.25em] text-blue-900">
              CyberShield National Digital Literacy Initiative
            </p>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight font-serif">
              CERTIFICATE OF CYBER AWARENESS
            </h2>
            <p className="text-xs text-slate-500 italic">
              Recognizing proactive digital safety and online fraud vigilance
            </p>
          </div>

          {/* Body */}
          <div className="my-8 space-y-4">
            <p className="text-xs text-slate-600">This is proudly awarded to</p>
            <h3 className="text-2xl md:text-3xl font-black text-blue-950 underline decoration-amber-400 underline-offset-8">
              {userName || 'Citizen Cyber Guardian'}
            </h3>
            <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed pt-2">
              for successfully completing the CyberShield Fraud Detection and Digital Safety Evaluation with an exemplary score of{' '}
              <strong className="text-emerald-700 font-bold">{score}/{totalQuestions} ({percentage}%)</strong>, demonstrating proficiency in detecting OTP phishing, UPI QR scams, fake customer care traps, and emergency triage.
            </p>
          </div>

          {/* Certificate Badge and Signatures */}
          <div className="grid grid-cols-3 items-end pt-6 border-t border-amber-200 text-left">
            <div>
              <p className="text-[11px] font-bold text-slate-700">Date of Issue:</p>
              <p className="text-xs font-semibold text-slate-900">{certDate}</p>
              <p className="text-[10px] text-slate-400 mt-1">ID: CS-2026-{Math.floor(100000 + Math.random() * 900000)}</p>
            </div>

            <div className="flex justify-center">
              <div className="w-20 h-20 rounded-full border-2 border-amber-500 bg-amber-50 flex flex-col items-center justify-center text-amber-800 shadow-inner">
                <Award className="w-8 h-8 text-amber-600" />
                <span className="text-[9px] font-black uppercase tracking-wider mt-0.5">VERIFIED</span>
              </div>
            </div>

            <div className="text-right">
              <p className="text-xs font-serif italic text-blue-950 font-bold">CyberShield CSE Project</p>
              <p className="text-[10px] text-slate-600">Dept. of Computer Science & Engg.</p>
              <p className="text-[10px] font-bold text-emerald-700">National Cyber Security Standard</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-end gap-3 mt-6">
          <button
            onClick={handlePrint}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" /> Print / Save as PDF
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
