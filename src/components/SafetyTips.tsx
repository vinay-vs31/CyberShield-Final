import React from 'react';
import { Lock, Key, QrCode, Shield, Smartphone, Users, GraduationCap, Volume2, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { speakText } from '../utils/tts';
import { pickLang } from '../data/translations';

interface SafetyTipsProps {
  seniorMode: boolean;
  lang: Language;
}

export const SafetyTips: React.FC<SafetyTipsProps> = ({ seniorMode, lang }) => {
  const tipsCategories = [
    {
      id: 'otp',
      title: '1. The 4 OTP Commandments',
      titleKn: '1. ಒಟಿಪಿ (OTP) ಭದ್ರತೆಯ ಮುಖ್ಯ ನಿಯಮಗಳು',
      titleHi: '1. OTP सुरक्षा के 4 प्रमुख नियम',
      icon: Key,
      color: 'blue',
      tips: [
        'An OTP is like a digital signature on a blank cheque — never speak it aloud to anyone.',
        'Banks, RBI, TRAI, and Police NEVER call customers to ask for OTP numbers.',
        'Read the SMS carefully: Every bank SMS explicitly says "Do not share this OTP with anyone".',
        'If someone says "Say OTP to cancel the fraudulent transaction" — they are lying to steal your funds!'
      ],
      tipsKn: [
        'OTP ಎಂದರೆ ಖಾಲಿ ಚೆಕ್ ಮೇಲಿನ ಡಿಜಿಟಲ್ ಸಹಿ ಇದ್ದಂತೆ — ಅದನ್ನು ಎಂದಿಗೂ ಯಾರಿಗೂ ಹೇಳಬೇಡಿ.',
        'ಬ್ಯಾಂಕ್, RBI, TRAI ಮತ್ತು ಪೊಲೀಸರು OTP ಕೇಳಲು ಎಂದಿಗೂ ಕರೆ ಮಾಡುವುದಿಲ್ಲ.',
        'SMS ಅನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಓದಿ: ಪ್ರತಿ ಬ್ಯಾಂಕ್ SMS ನಲ್ಲೂ "ಈ OTP ಯನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ" ಎಂದು ಇರುತ್ತದೆ.',
        'ಯಾರಾದರೂ "ವಂಚನೆ ವಹಿವಾಟನ್ನು ರದ್ದುಗೊಳಿಸಲು OTP ಹೇಳಿ" ಎಂದರೆ — ಅದು ಹಣ ಕದಿಯುವ ಸುಳ್ಳು!'
      ],
      tipsHi: [
        'OTP खाली चेक पर डिजिटल हस्ताक्षर जैसा है — इसे कभी किसी को न बताएँ।',
        'बैंक, RBI, TRAI और पुलिस कभी भी OTP पूछने के लिए कॉल नहीं करते।',
        'SMS ध्यान से पढ़ें: हर बैंक SMS में स्पष्ट लिखा होता है कि "यह OTP किसी से साझा न करें"।',
        'अगर कोई कहे कि "धोखाधड़ी वाला लेनदेन रद्द करने के लिए OTP बताएँ" — तो वह पैसे चुराने के लिए झूठ बोल रहा है!'
      ]
    },
    {
      id: 'upi',
      title: '2. UPI & Digital Payments Golden Rules',
      titleKn: '2. ಯುಪಿಐ ಮತ್ತು ಡಿಜಿಟಲ್ ಪಾವತಿಗಳ ನಿಯಮಗಳು',
      titleHi: '2. UPI और डिजिटल भुगतान के सुनहरे नियम',
      icon: QrCode,
      color: 'emerald',
      tips: [
        'To RECEIVE money into your bank, you NEVER need to enter your UPI PIN.',
        'Scanning a QR code always means PAYING out money, never receiving cashback or advances.',
        'Do not click "Approve" on unknown Collect Requests in PhonePe, GPay, or Paytm.',
        'Keep separate bank accounts: Keep primary savings in an account without UPI activated, and use a secondary account with smaller balance for daily UPI payments.'
      ],
      tipsKn: [
        'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಹಣ ಪಡೆಯಲು UPI PIN ಹಾಕುವ ಅವಶ್ಯಕತೆ ಎಂದಿಗೂ ಇಲ್ಲ.',
        'QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡುವುದು ಎಂದರೆ ಯಾವಾಗಲೂ ಹಣ ಪಾವತಿಸುವುದು, ಹಣ ಪಡೆಯುವುದಲ್ಲ.',
        'PhonePe, GPay ಅಥವಾ Paytm ನಲ್ಲಿ ಅಪರಿಚಿತ Collect Request ಗಳನ್ನು "Approve" ಮಾಡಬೇಡಿ.',
        'ಪ್ರತ್ಯೇಕ ಬ್ಯಾಂಕ್ ಖಾತೆಗಳನ್ನು ಬಳಸಿ: ಮುಖ್ಯ ಉಳಿತಾಯದ ಖಾತೆಗೆ UPI ಇಲ್ಲದಂತೆ ಇಡಿ, ದೈನಂದಿನ ಪಾವತಿಗೆ ಕಡಿಮೆ ಹಣವಿರುವ ಖಾತೆ ಬಳಸಿ.'
      ],
      tipsHi: [
        'अपने बैंक खाते में पैसे प्राप्त करने के लिए कभी भी UPI PIN दर्ज करने की ज़रूरत नहीं होती।',
        'QR कोड स्कैन करने का मतलब हमेशा पैसे देना होता है, कैशबैक या एडवांस पाना नहीं।',
        'PhonePe, GPay या Paytm में अनजान कलेक्ट रिक्वेस्ट पर "Approve" न दबाएँ।',
        'अलग बैंक खाते रखें: मुख्य बचत खाते में UPI सक्रिय न रखें और रोज़ाना भुगतान के लिए कम बैलेंस वाला दूसरा खाता उपयोग करें।'
      ]
    },
    {
      id: 'password',
      title: '3. Strong Passwords & 2FA',
      titleKn: '3. ಬಲವಾದ ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತು 2FA ಸುರಕ್ಷತೆ',
      titleHi: '3. मजबूत पासवर्ड और 2FA',
      icon: Lock,
      color: 'purple',
      tips: [
        'Do not use easily guessable passwords like your name, birth year, or "123456".',
        'Use passphrases of 3-4 random words (e.g., "MangoTreeCoffeeSky99#").',
        'Never write banking PINs on the back of your ATM card or in phone contacts.',
        'Enable 2-Step Verification on WhatsApp, Google, and Instagram accounts.'
      ],
      tipsKn: [
        'ನಿಮ್ಮ ಹೆಸರು, ಹುಟ್ಟಿದ ವರ್ಷ ಅಥವಾ "123456" ನಂತಹ ಸುಲಭ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಬಳಸಬೇಡಿ.',
        '3-4 ಪದಗಳ ಬಲವಾದ ಪಾಸ್‌ಫ್ರೇಸ್ ಬಳಸಿ (ಉದಾ: "MangoTreeCoffeeSky99#").',
        'ATM ಕಾರ್ಡ್ ಹಿಂದೆ ಅಥವಾ ಫೋನ್ ಕಾಂಟ್ಯಾಕ್ಟ್ಸ್‌ನಲ್ಲಿ ಬ್ಯಾಂಕ್ PIN ಬರೆಯಬೇಡಿ.',
        'WhatsApp, Google ಮತ್ತು Instagram ಖಾತೆಗಳಲ್ಲಿ 2-Step Verification ಆನ್ ಮಾಡಿ.'
      ],
      tipsHi: [
        'अपने नाम, जन्म वर्ष या "123456" जैसे आसान पासवर्ड का उपयोग न करें।',
        '3-4 अलग शब्दों वाला पासफ़्रेज़ इस्तेमाल करें (जैसे "MangoTreeCoffeeSky99#")।',
        'ATM कार्ड के पीछे या फोन कॉन्टैक्ट्स में बैंकिंग PIN कभी न लिखें।',
        'WhatsApp, Google और Instagram खातों पर 2-Step Verification चालू करें।'
      ]
    },
    {
      id: 'social',
      title: '4. Social Media & Privacy Defense',
      titleKn: '4. ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ ಗೌಪ್ಯತೆ ರಕ್ಷಣೆ',
      titleHi: '4. सोशल मीडिया और गोपनीयता सुरक्षा',
      icon: Users,
      color: 'amber',
      tips: [
        'Lock your Facebook and Instagram profiles so strangers cannot copy photos to impersonate you.',
        'If a friend or relative messages on Instagram asking for emergency money, CALL THEM on voice call first.',
        'Beware of fake job ads or Telegram groups promising quick money for liking YouTube videos.',
        'Never post pictures of your airline boarding pass, Aadhaar card, or exam hall tickets online.'
      ],
      tipsKn: [
        'ಅಪರಿಚಿತರು ನಿಮ್ಮ ಫೋಟೋ ಕದಿಯದಂತೆ Facebook ಮತ್ತು Instagram ಪ್ರೊಫೈಲ್ ಲಾಕ್ ಮಾಡಿ.',
        'ಸ್ನೇಹಿತರು ಅಥವಾ ಸಂಬಂಧಿಕರು ತುರ್ತು ಹಣ ಕೇಳಿ ಮೆಸೇಜ್ ಮಾಡಿದರೆ, ಮೊದಲು ಅವರಿಗೆ ಫೋನ್ ಕರೆ ಮಾಡಿ ದೃಢೀಕರಿಸಿ.',
        'YouTube ವಿಡಿಯೋ ಲೈಕ್ ಮಾಡಲು ಸುಲಭ ಹಣ ನೀಡುವ ನಕಲಿ Telegram ಗುಂಪುಗಳಿಂದ ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ.',
        'ವಿಮಾನ ಬೋರ್ಡಿಂಗ್ ಪಾಸ್, ಆಧಾರ್ ಕಾರ್ಡ್ ಅಥವಾ ಪರೀಕ್ಷಾ ಹಾಲ್ ಟಿಕೆಟ್ ಫೋಟೋಗಳನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.'
      ],
      tipsHi: [
        'अपनी Facebook और Instagram प्रोफाइल लॉक रखें ताकि अनजान लोग आपकी फोटो कॉपी न कर सकें।',
        'अगर कोई दोस्त या रिश्तेदार सोशल मीडिया पर अचानक पैसे माँगे, तो पहले उसे वॉइस कॉल करके पुष्टि करें।',
        'YouTube वीडियो लाइक करके जल्दी पैसे कमाने का वादा करने वाले नकली जॉब और Telegram ग्रुप से सावधान रहें।',
        'ऑनलाइन अपना बोर्डिंग पास, आधार कार्ड या परीक्षा प्रवेश पत्र की फोटो कभी पोस्ट न करें।'
      ]
    },
    {
      id: 'seniors',
      title: '5. Senior Citizen Special Guidelines',
      titleKn: '5. ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ವಿಶೇಷ ಸುರಕ್ಷತಾ ಸಲಹೆಗಳು',
      titleHi: '5. वरिष्ठ नागरिकों के लिए विशेष दिशानिर्देश',
      icon: Shield,
      color: 'rose',
      tips: [
        'Rule of 10 Minutes: Never take any financial decision in a hurry while on a phone call.',
        'If a caller mentions "Police", "Arrest", "Customs", or "Electricity Cutoff", immediately hang up and inform your children or trusted neighbor.',
        "Do not install AnyDesk or TeamViewer on your phone at anyone's instruction.",
        'Visit your home branch physically if you have any questions about pension or KYC.'
      ],
      tipsKn: [
        '10 ನಿಮಿಷದ ನಿಯಮ: ಫೋನ್ ಕರೆಯಲ್ಲಿದ್ದಾಗ ಅವಸರದಲ್ಲಿ ಯಾವುದೇ ಹಣಕಾಸಿನ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಬೇಡಿ.',
        '"ಪೊಲೀಸ್", "ಅರೆಸ್ಟ್", "ಕಸ್ಟಮ್ಸ್" ಅಥವಾ "ವಿದ್ಯುತ್ ಕಟ್" ಎಂದು ಹೆದರಿಸಿದರೆ ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ ಕುಟುಂಬಸ್ಥರಿಗೆ ತಿಳಿಸಿ.',
        'ಯಾರ ಮಾತನ್ನೂ ಕೇಳಿ AnyDesk ಅಥವಾ TeamViewer ಆಪ್‌ಗಳನ್ನು ಫೋನ್‌ನಲ್ಲಿ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
        'ಪಿಂಚಣಿ ಅಥವಾ KYC ಬಗ್ಗೆ ಯಾವುದೇ ಸಂದೇಹವಿದ್ದರೆ ನೇರವಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ.'
      ],
      tipsHi: [
        '10 मिनट का नियम: फोन कॉल पर रहते हुए जल्दबाज़ी में कोई भी वित्तीय निर्णय न लें।',
        'यदि कोई कॉलर "पुलिस", "गिरफ्तारी", "कस्टम्स" या "बिजली कटने" की बात करे तो तुरंत कॉल काट दें और परिवार को बताएँ।',
        'किसी के कहने पर अपने फोन में AnyDesk या TeamViewer इंस्टॉल न करें।',
        'पेंशन या KYC से जुड़ा कोई भी सवाल हो तो सीधे अपनी बैंक शाखा में जाकर मिलें।'
      ]
    },
    {
      id: 'students',
      title: '6. Student Campus Digital Hygiene',
      titleKn: '6. ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಡಿಜಿಟಲ್ ಸಲಹೆಗಳು',
      titleHi: '6. छात्रों के लिए डिजिटल सुरक्षा नियम',
      icon: GraduationCap,
      color: 'indigo',
      tips: [
        'Avoid doing net banking or typing sensitive passwords on public, open college Wi-Fi networks.',
        'Do not download modified or cracked APKs (e.g., GB WhatsApp, free streaming apps) as they harbor spyware.',
        'Be wary of unverified scholarship and exam portal links circulating on college WhatsApp groups.',
        'Remember: Genuine companies will never demand registration fees or training deposits to give you an internship.'
      ],
      tipsKn: [
        'ಸಾರ್ವಜನಿಕ ಅಥವಾ ಓಪನ್ Wi-Fi ನೆಟ್‌ವರ್ಕ್‌ಗಳಲ್ಲಿ ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಟೈಪ್ ಮಾಡಬೇಡಿ.',
        'ಮಾರ್ಪಡಿಸಿದ ಅಥವಾ ಕ್ರ್ಯಾಕ್ ಮಾಡಿದ APK ಗಳನ್ನು (ಉದಾ: GB WhatsApp) ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ, ಅವುಗಳಲ್ಲಿ ಸ್ಪೈವೇರ್ ಇರಬಹುದು.',
        'ಕಾಲೇಜು WhatsApp ಗುಂಪುಗಳಲ್ಲಿ ಹರಡುವ ಅಸತ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಪರೀಕ್ಷಾ ಲಿಂಕ್‌ಗಳಿಂದ ಎಚ್ಚರ.',
        'ನೆನಪಿಡಿ: ನಿಜವಾದ ಕಂಪನಿಗಳು ಇಂಟರ್ನ್‌ಶಿಪ್ ನೀಡಲು ನೋಂದಣಿ ಶುಲ್ಕ ಅಥವಾ ಠೇವಣಿ ಕೇಳುವುದಿಲ್ಲ.'
      ],
      tipsHi: [
        'पब्लिक या ओपन कॉलेज Wi-Fi नेटवर्क पर नेट बैंकिंग करने या पासवर्ड डालने से बचें।',
        'मॉडिफाइड या क्रैक्ड APK (जैसे GB WhatsApp, फ्री स्ट्रीमिंग ऐप) डाउनलोड न करें क्योंकि उनमें स्पाइवेयर हो सकता है।',
        'कॉलेज WhatsApp ग्रुप में आने वाले असत्यापित स्कॉलरशिप और परीक्षा लिंक से सावधान रहें।',
        'याद रखें: असली कंपनियाँ इंटर्नशिप के लिए कभी भी रजिस्ट्रेशन फीस या ट्रेनिंग डिपॉजिट नहीं माँगतीं।'
      ]
    }
  ];

  const getTitle = (cat: (typeof tipsCategories)[number]) => pickLang(lang, cat.title, cat.titleKn, cat.titleHi);
  const getTips = (cat: (typeof tipsCategories)[number]) => {
    if (lang === 'kn') return cat.tipsKn;
    if (lang === 'hi') return cat.tipsHi;
    return cat.tips;
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Shield className="w-3.5 h-3.5" />
              {pickLang(lang, 'Cyber Hygiene Handbook', 'ಸೈಬರ್ ಸುರಕ್ಷತಾ ಕೈಪಿಡಿ', 'साइबर सुरक्षा पुस्तिका')}
            </div>
            <h2 className={`font-black text-slate-900 ${seniorMode ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}>
              {pickLang(
                lang,
                'The Golden Rules of Everyday Cyber Safety',
                'ಸೈಬರ್ ಸುರಕ್ಷತೆಯ ಸುವರ್ಣ ನಿಯಮಗಳು',
                'रोज़मर्रा की साइबर सुरक्षा के सुनहरे नियम'
              )}
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-2xl">
              {pickLang(
                lang,
                'Easy-to-remember safety rules curated for daily digital interactions across banking, messaging, mobile apps, and social platforms.',
                'ಬ್ಯಾಂಕಿಂಗ್, ಮೆಸೇಜಿಂಗ್, ಮೊಬೈಲ್ ಆಪ್‌ಗಳು ಮತ್ತು ಸೋಷಿಯಲ್ ಮೀಡಿಯಾದಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿರಲು ನೆನಪಿಟ್ಟುಕೊಳ್ಳಬಹುದಾದ ಸರಳ ನಿಯಮಗಳು.',
                'बैंकिंग, मैसेजिंग, मोबाइल ऐप और सोशल मीडिया के सुरक्षित उपयोग के लिए आसानी से याद रखे जा सकने वाले नियम।'
              )}
            </p>
          </div>

          <button
            onClick={() => speakText(
              pickLang(
                lang,
                'Here are the core cyber safety tips: Never share your OTP, never enter UPI PIN to receive money, do not install remote apps, and report scams immediately to 1930.',
                'ಪ್ರಮುಖ ಸೈಬರ್ ಸುರಕ್ಷತಾ ಸಲಹೆಗಳು: OTP ಯಾರಿಗೂ ಹೇಳಬೇಡಿ, ಹಣ ಪಡೆಯಲು UPI PIN ಹಾಕಬೇಡಿ, ರಿಮೋಟ್ ಆಪ್‌ಗಳನ್ನು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ ಮತ್ತು ವಂಚನೆಗಳನ್ನು ತಕ್ಷಣ 1930 ಗೆ ವರದಿ ಮಾಡಿ.',
                'मुख्य साइबर सुरक्षा नियम: अपना OTP कभी साझा न करें, पैसे प्राप्त करने के लिए UPI PIN न डालें, रिमोट ऐप इंस्टॉल न करें और धोखाधड़ी की रिपोर्ट तुरंत 1930 पर करें।'
              ),
              lang
            )}
            className="px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold rounded-xl flex items-center gap-2 transition-all self-start"
          >
            <Volume2 className="w-4 h-4" />
            {pickLang(lang, 'Listen Summary', 'ಸಾರಾಂಶ ಆಲಿಸಿ', 'सारांश सुनें')}
          </button>
        </div>
      </div>

      {/* Grid of Tip Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tipsCategories.map((cat) => {
          const IconComp = cat.icon;
          const localizedTitle = getTitle(cat);
          const localizedTips = getTips(cat);
          return (
            <div
              key={cat.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800 font-bold">
                    <IconComp className="w-5 h-5 text-blue-600" />
                  </div>
                  <button
                    onClick={() => speakText(`${localizedTitle}. ${localizedTips.join('. ')}`, lang)}
                    className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors"
                    title={pickLang(lang, 'Read Aloud', 'ಧ್ವನಿ ಆಲಿಸಿ', 'बोलकर सुनाएं')}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <h3 className={`font-black text-slate-900 mb-3 ${seniorMode ? 'text-xl' : 'text-base'}`}>
                  {localizedTitle}
                </h3>

                <ul className="space-y-2.5">
                  {localizedTips.map((tip, idx) => (
                    <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className={`leading-relaxed ${seniorMode ? 'text-sm font-medium text-slate-900' : ''}`}>
                        {tip}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
