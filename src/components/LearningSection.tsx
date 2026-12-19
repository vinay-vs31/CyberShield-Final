import React, { useState } from 'react';
import { BookOpen, CheckCircle, ShieldCheck, PlayCircle, Award, Volume2, Sparkles, Smartphone, Eye, AlertOctagon } from 'lucide-react';
import { Language } from '../types';
import { Simulators } from './Simulators';
import { speakText } from '../utils/tts';

interface LearningSectionProps {
  seniorMode: boolean;
  lang: Language;
}

interface Lesson {
  id: string;
  title: string;
  titleKn: string;
  category: string;
  duration: string;
  keyTakeaway: string;
  keyTakeawayKn: string;
  content: string[];
  contentKn: string[];
  quizPrompt: string;
}

const lessons: Lesson[] = [
  {
    id: 'lesson-1',
    title: 'The Anatomy of a Phishing SMS: What Scammers Look For',
    titleKn: 'ಫಿಶಿಂಗ್ ಎಸ್ಎಂಎಸ್ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ? ವಂಚಕರ ತಂತ್ರಗಳು',
    category: 'Message Security',
    duration: '3 min read',
    keyTakeaway: 'Always verify sender IDs: Entities like SBI, HDFC, BESCOM use alphanumeric headers (e.g. VK-HDFCBK), never personal mobile numbers (+91 9xxx).',
    keyTakeawayKn: 'ಬ್ಯಾಂಕ್ ಮತ್ತು ಕರೆಂಟ್ ಇಲಾಖೆಗಳು ಕಂಪನಿ ಹೆಸರಿನ (VK-SBI) ಹೆಡರ್ ಬಳಸುತ್ತವೆ, ಸಾಮಾನ್ಯ ೧೦-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನಲ್ಲ.',
    content: [
      'Phishing is an attack where criminals impersonate trusted brands (Banks, Netflix, Electricity Boards, India Post) to harvest your login credentials or OTP.',
      'Scammers intentionally design high-stress situations: "Your electricity connection will be cut at 9:30 PM", "A parcel is stuck at customs with illegal drugs", or "Your debit card is blocked".',
      'The panic bypasses rational thinking. Victims rush to click the embedded link without checking the domain name.',
      'Always remember: Legitimate corporate and public utility organizations will never conduct bill collections or KYC checks via shortened links like bit.ly, tinyurl, or random .xyz domains.'
    ],
    contentKn: [
      'ಫಿಶಿಂಗ್ ಎಂಬುದು ವಿಶ್ವಾಸಾರ್ಹ ಬ್ಯಾಂಕ್ ಅಥವಾ ಸರ್ಕಾರದ ಹೆಸರು ಹೇಳಿ ನಿಮ್ಮ ಗುಪ್ತ ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಒಟಿಪಿ ಕದಿಯುವ ತಂತ್ರ.',
      'ಅವರು ತಕ್ಷಣವೇ ನಿಮ್ಮ ವಿದ್ಯುತ್ ಕಟ್ ಆಗುತ್ತದೆ ಅಥವಾ ಖಾತೆ ರದ್ದಾಗುತ್ತದೆ ಎಂದು ಅತಿಯಾದ ಭಯ ಹುಟ್ಟಿಸುತ್ತಾರೆ.',
      'ಭಯದಲ್ಲಿ ಜನ ಯೋಚಿಸದೆ ಮೆಸೇಜ್‌ನಲ್ಲಿರುವ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡುತ್ತಾರೆ.',
      'ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಅಥವಾ ಇಲಾಖೆಗಳು ಬಿಲ್ ವಸೂಲಿಗೆ ಅಥವಾ ಕೆವೈಸಿಗಾಗಿ bit.ly ಲಿಂಕ್ ಕಳುಹಿಸುವುದಿಲ್ಲ.'
    ],
    quizPrompt: 'Would an authorized bank ever text you from a +91 9xxxxxx cell phone number?'
  },
  {
    id: 'lesson-2',
    title: 'Digital Arrest Scam: Don\'t Fall for Fake CBI & Police Video Calls',
    titleKn: 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ (Digital Arrest) ವಂಚನೆ: ನಕಲಿ ಪೊಲೀಸ್ ಕರೆಗಳಿಗೆ ಹೆದರಬೇಡಿ',
    category: 'Extortion Scams',
    duration: '4 min read',
    keyTakeaway: 'There is NO SUCH LEGAL THING as "Digital Arrest" under Indian Law. Police, CBI, or ED never arrest citizens over Skype or WhatsApp video calls.',
    keyTakeawayKn: 'ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಎಂಬ ಕಾನೂನೇ ಇಲ್ಲ. ಪೊಲೀಸರು ವಾಟ್ಸಾಪ್ ಅಥವಾ ಸ್ಕೈಪ್ ವಿಡಿಯೋ ಕಾಲ್‌ನಲ್ಲಿ ಯಾರನ್ನೂ ಬಂಧಿಸುವುದಿಲ್ಲ.',
    content: [
      'Digital Arrest is currently India\'s most aggressive extortion tactic targeting senior citizens and young working professionals.',
      'Victims receive a phone call claiming: "A courier sent in your name containing passports and narcotics has been seized at Mumbai airport."',
      'The call is immediately transferred to a video call where fraudsters wear fake police uniforms and sit in front of fake police station backdrops.',
      'They produce forged Supreme Court / CBI warrants with government stamps and threaten immediate imprisonment unless the victim stays on the video call (calling it "Digital Arrest").',
      'They instruct the terrified victim to transfer all savings to a "Secret RBI Verification Account" for investigation. The money is lost forever.',
      'Crucial Truth: No police officer, judge, or federal agency in India has legal authority to hold someone in custody via video call or demand bank transfers to clear charges.'
    ],
    contentKn: [
      'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಇತ್ತೀಚಿನ ಅತಿ ಅಪಾಯಕಾರಿ ವಂಚನೆಯಾಗಿದೆ.',
      'ನಿಮ್ಮ ಹೆಸರಿನ ಪಾರ್ಸೆಲ್‌ನಲ್ಲಿ ಮಾದಕ ದ್ರವ್ಯ ಸಿಕ್ಕಿದೆ ಎಂದು ಹೇಳಿ ಕರೆ ಮಾಡುತ್ತಾರೆ.',
      'ನಂತರ ವಿಡಿಯೋ ಕರೆ ಮಾಡಿ ನಕಲಿ ಪೊಲೀಸ್ ಸಮವಸ್ತ್ರ ಧರಿಸಿ ಸಿಬಿಐ ಅಧಿಕಾರಿಗಳಂತೆ ವರ್ತಿಸುತ್ತಾರೆ.',
      'ಸರ್ಕಾರಿ ಮುದ್ರೆಯಿರುವ ನಕಲಿ ಅರೆಸ್ಟ್ ವಾರಂಟ್ ತೋರಿಸಿ ನಿಮ್ಮ ಎಲ್ಲಾ ಹಣವನ್ನು ಆರ್‌ಬಿಐ ಪರಿಶೀಲನಾ ಖಾತೆಗೆ ಹಾಕುವಂತೆ ಹೆದರಿಸುತ್ತಾರೆ.',
      'ನೆನಪಿಡಿ: ಯಾವುದೇ ಪೊಲೀಸ್ ಅಧಿಕಾರಿ ವಿಡಿಯೋ ಕರೆ ಮೂಲಕ ಯಾರನ್ನೂ ಅರೆಸ್ಟ್ ಮಾಡಲು ಅಥವಾ ಹಣ ವರ್ಗಾಯಿಸಲು ಹೇಳಲು ಸಾಧ್ಯವಿಲ್ಲ.'
    ],
    quizPrompt: 'Can any Indian law enforcement officer put you under "Digital Arrest" via WhatsApp video call?'
  },
  {
    id: 'lesson-3',
    title: 'The Truth About UPI: How QR Codes & UPI PINs Really Work',
    titleKn: 'ಯುಪಿಐ ಮತ್ತು ಕ್ಯೂಆರ್ ಕೋಡ್‌ನ ಸತ್ಯಾಸತ್ಯತೆ: ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ?',
    category: 'Payment Technology',
    duration: '3 min read',
    keyTakeaway: 'Entering your UPI PIN authorises money to DEPART your account. To receive money, the sender only needs your Phone Number or UPI ID.',
    keyTakeawayKn: 'ಯುಪಿಐ ಪಿನ್ ಹಾಕಿದರೆ ಹಣ ಖಾತೆಯಿಂದ ಹೊರಹೋಗುತ್ತದೆ. ಹಣ ಪಡೆಯಲು ನಿಮ್ಮ ಮೊಬೈಲ್ ನಂಬರ್ ಸಾಕು, ಪಿನ್ ಹಾಕಬಾರದು.',
    content: [
      'Many people confuse ATM debit cards with mobile UPI. At an ATM machine, you enter your PIN to withdraw cash into your hands.',
      'Because of this mental habit, scammers trick people by saying: "Enter your PIN to receive your refund or cashback in UPI."',
      'However, UPI is mathematically designed such that your 4 or 6 digit PIN is an authentication cryptographic signature to DEBIT (pay out).',
      'There is literally no protocol in NPCI / UPI where typing a PIN will credit funds to you.',
      'QR Codes are simply encoded URLs and payment requests. When you scan a merchant QR at a tea stall, you pay the merchant. When someone sends you a QR code to scan, they are asking you to pay them!'
    ],
    contentKn: [
      'ಜನರು ಎಟಿಎಂ ಕಾರ್ಡ್ ಮತ್ತು ಯುಪಿಐ ನಡುವೆ ಗೊಂದಲ ಮಾಡಿಕೊಳ್ಳುತ್ತಾರೆ.',
      'ವಂಚಕರು "ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ ಅಥವಾ ರಿಫಂಡ್ ಪಡೆಯಲು ಯುಪಿಐ ಪಿನ್ ಹಾಕಿ" ಎಂದು ಮರುಳು ಮಾಡುತ್ತಾರೆ.',
      'ಆದರೆ ಯುಪಿಐ ನಿಯಮದ ಪ್ರಕಾರ, ಪಿನ್ ಎಂದರೆ ಹಣ ಖಾತೆಯಿಂದ ಹೋಗಲು ನೀಡುವ ಅನುಮತಿ ಮಾತ್ರ.',
      'ಹಣ ಜಮೆಯಾಗಲು ಪಿನ್ ಹಾಕುವ ಯಾವುದೇ ವ್ಯವಸ್ಥೆ ಯುಪಿಐನಲ್ಲಿ ಇಲ್ಲ.'
    ],
    quizPrompt: 'Do you ever need to enter your UPI PIN to claim a lottery, reward, or refund?'
  },
  {
    id: 'lesson-4',
    title: 'Smartphone Defense: App Permissions & Remote Screen Access',
    titleKn: 'ಮೊಬೈಲ್ ಸುರಕ್ಷತೆ: ಆಪ್ ಅನುಮತಿಗಳು ಮತ್ತು ಸ್ಕ್ರೀನ್ ಶೇರಿಂಗ್ ಅಪಾಯಗಳು',
    category: 'Device Hygiene',
    duration: '4 min read',
    keyTakeaway: 'Never grant "SMS Read" or "Accessibility" permissions to unknown APK files downloaded outside the Google Play Store.',
    keyTakeawayKn: 'ಪ್ಲೇ ಸ್ಟೋರ್‌ನ ಹೊರಗಿನ ಆಪ್‌ಗಳಿಗೆ ಎಸ್ಎಂಎಸ್ ಓದುವ ಅಥವಾ ಅಕ್ಸೆಸಿಬಿಲಿಟಿ ಅನುಮತಿಗಳನ್ನು ಎಂದಿಗೂ ನೀಡಬೇಡಿ.',
    content: [
      'Screen-sharing tools like AnyDesk, TeamViewer, and QuickSupport are legitimate software created for corporate IT remote assistance.',
      'However, scammers weaponize them against unsuspecting non-tech-savvy users and seniors.',
      'Once a caller has your remote ID, they can observe your screen live. When your bank sends an OTP, it appears at the top of your screen as a pop-up banner — the scammer reads it without you speaking a word!',
      'Malicious Android APKs disguised as "PM Kisan Yojana", "Electricity Bill Discount", or "Free recharge" ask for Accessibility Service permissions.',
      'Once granted, malware can automatically forward all your bank SMS messages to cybercriminals in real time.'
    ],
    contentKn: [
      'AnyDesk ಮತ್ತು TeamViewer ಸಾಫ್ಟ್‌ವೇರ್‌ಗಳು ಕಂಪ್ಯೂಟರ್ ಸಹಾಯಕ್ಕೆ ಇರುವ ಸಾಧನಗಳು.',
      'ಆದರೆ ವಂಚಕರು ಇದನ್ನು ಬಳಸಿ ನಿಮ್ಮ ಮೊಬೈಲ್ ಪರದೆಯನ್ನು ನೇರವಾಗಿ ನೋಡುತ್ತಾರೆ.',
      'ನಿಮ್ಮ ಮೊಬೈಲ್‌ಗೆ ಬರುವ ಒಟಿಪಿ ಮೆಸೇಜ್ ಸ್ಕ್ರೀನ್ ಮೇಲೆ ಬಂದಾಗ ವಂಚಕರು ಅದನ್ನು ತಾವೇ ನೋಡಿ ಹಣ ಕದಿಯುತ್ತಾರೆ.',
      'ಅಪರಿಚಿತ ಆಪ್‌ಗಳನ್ನು ಮೊಬೈಲ್‌ನಲ್ಲಿ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿಕೊಳ್ಳಬೇಡಿ.'
    ],
    quizPrompt: 'Should you ever install AnyDesk on the instruction of a bank caller?'
  }
];

export const LearningSection: React.FC<LearningSectionProps> = ({ seniorMode, lang }) => {
  const [activeTab, setActiveTab] = useState<'lessons' | 'simulators'>('lessons');
  const [activeLessonId, setActiveLessonId] = useState<string>(lessons[0].id);
  const [completedLessons, setCompletedLessons] = useState<string[]>(['lesson-1']);

  const activeLesson = lessons.find((l) => l.id === activeLessonId) || lessons[0];

  const toggleComplete = (id: string) => {
    if (completedLessons.includes(id)) {
      setCompletedLessons(completedLessons.filter((i) => i !== id));
    } else {
      setCompletedLessons([...completedLessons, id]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              Cyber Literacy Classroom
            </div>
            <h2 className={`font-black text-slate-900 ${seniorMode ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}>
              {lang === 'kn' ? 'ಸೈಬರ್ ಸುರಕ್ಷತೆಯ ಪ್ರಮುಖ ಪಾಠಗಳು ಮತ್ತು ಪ್ರಯೋಗಗಳು' : 'Interactive Cyber Safety Lessons & Simulators'}
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-2xl">
              Bite-sized modules designed for quick understanding. Learn how psychological traps work and practice your skills in safe interactive simulators.
            </p>
          </div>

          {/* Navigation Pills */}
          <div className="flex bg-slate-100 p-1.5 rounded-2xl self-start">
            <button
              onClick={() => setActiveTab('lessons')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'lessons'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Core Lessons ({completedLessons.length}/{lessons.length})
            </button>
            <button
              onClick={() => setActiveTab('simulators')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'simulators'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              Hands-On Simulators
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'simulators' ? (
        <Simulators seniorMode={seniorMode} lang={lang} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Lessons Sidebar */}
          <div className="lg:col-span-4 space-y-3">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3 px-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Curriculum</span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {Math.round((completedLessons.length / lessons.length) * 100)}% Completed
                </span>
              </div>

              <div className="space-y-2">
                {lessons.map((lesson) => {
                  const isCurrent = activeLessonId === lesson.id;
                  const isDone = completedLessons.includes(lesson.id);

                  return (
                    <div
                      key={lesson.id}
                      onClick={() => setActiveLessonId(lesson.id)}
                      className={`p-3.5 rounded-xl cursor-pointer transition-all border text-left flex items-start gap-3 ${
                        isCurrent
                          ? 'bg-blue-50/80 border-blue-400 shadow-xs'
                          : 'bg-white hover:bg-slate-50 border-slate-100'
                      }`}
                    >
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleComplete(lesson.id);
                        }}
                        className={`mt-0.5 shrink-0 ${isDone ? 'text-emerald-600' : 'text-slate-300 hover:text-slate-500'}`}
                        title="Mark Complete"
                      >
                        <CheckCircle className="w-5 h-5 fill-current" />
                      </button>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-bold text-slate-500 uppercase">{lesson.category}</span>
                          <span className="text-[10px] text-slate-400">• {lesson.duration}</span>
                        </div>
                        <h4 className={`text-xs font-bold truncate ${isCurrent ? 'text-blue-900' : 'text-slate-800'}`}>
                          {lang === 'kn' ? lesson.titleKn : lesson.title}
                        </h4>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Tip Box */}
            <div className="bg-gradient-to-br from-blue-900 to-indigo-900 text-white rounded-2xl p-5 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-blue-200 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-300" />
                Cyber Safe Mindset
              </div>
              <p className="text-xs text-blue-100 leading-relaxed">
                "When emotions run high (fear of disconnection, excitement of winning, panic of arrest) — pause for 5 minutes. That 5-minute pause breaks 99% of cyber frauds."
              </p>
            </div>
          </div>

          {/* Right: Active Lesson Body */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                  {activeLesson.category} • {activeLesson.duration}
                </span>
                <h3 className={`font-black text-slate-900 mt-1 ${seniorMode ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
                  {lang === 'kn' ? activeLesson.titleKn : activeLesson.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => speakText(
                    `${activeLesson.title}. Key Takeaway: ${activeLesson.keyTakeaway}. ${activeLesson.content.join(' ')}`,
                    lang
                  )}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-2 transition-all"
                >
                  <Volume2 className="w-4 h-4 text-blue-600" />
                  Read Aloud
                </button>

                <button
                  onClick={() => toggleComplete(activeLesson.id)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl flex items-center gap-2 transition-all ${
                    completedLessons.includes(activeLesson.id)
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  <CheckCircle className="w-4 h-4" />
                  {completedLessons.includes(activeLesson.id) ? 'Completed' : 'Mark Complete'}
                </button>
              </div>
            </div>

            {/* Key Takeaway Callout */}
            <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl">
              <p className="text-xs font-black uppercase tracking-wider text-amber-900 mb-1">
                ⭐ Essential Takeaway:
              </p>
              <p className={`font-semibold text-amber-950 ${seniorMode ? 'text-base' : 'text-sm'}`}>
                {lang === 'kn' ? activeLesson.keyTakeawayKn : activeLesson.keyTakeaway}
              </p>
            </div>

            {/* Lesson Body Paragraphs */}
            <div className="space-y-4 text-slate-700">
              {(lang === 'kn' ? activeLesson.contentKn : activeLesson.content).map((paragraph, idx) => (
                <p key={idx} className={`leading-relaxed ${seniorMode ? 'text-lg text-slate-900' : 'text-sm'}`}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Reflection question */}
            <div className="pt-4 border-t border-slate-100 bg-slate-50 p-4 rounded-xl flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Knowledge Check Question:</p>
                <p className="text-sm font-bold text-slate-800 mt-0.5">{activeLesson.quizPrompt}</p>
              </div>
              <span className="text-xs font-bold text-blue-600 shrink-0">Test in Quiz Tab ➜</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
