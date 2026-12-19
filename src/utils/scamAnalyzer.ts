import { AnalysisResult, Language } from '../types';
import { pickLang } from '../data/translations';

export interface SampleMessage {
  id: string;
  title: string;
  titleKn: string;
  titleHi: string;
  category: string;
  categoryKn: string;
  categoryHi: string;
  text: string;
  expectedRisk: 'SAFE' | 'SUSPICIOUS' | 'CRITICAL';
}

export const sampleMessages: SampleMessage[] = [
  {
    id: 'kbc-lottery',
    title: 'KBC / Prize Winner SMS',
    titleKn: 'KBC / ಬಹುಮಾನ ವಿಜೇತ SMS',
    titleHi: 'KBC / इनाम विजेता SMS',
    category: 'Lottery Scam',
    categoryKn: 'ಲಾಟರಿ ವಂಚನೆ',
    categoryHi: 'लॉटरी घोटाला',
    text: 'Congratulations! You won ₹25,00,000 in KBC lucky draw. Click http://kbc-winner-claim.xyz and enter your bank OTP to release funds immediately.',
    expectedRisk: 'CRITICAL'
  },
  {
    id: 'bescom-electricity',
    title: 'Electricity Power Cutoff Threat',
    titleKn: 'ವಿದ್ಯುತ್ ಕಡಿತ ಬೆದರಿಕೆ SMS',
    titleHi: 'बिजली कनेक्शन कटने की धमकी',
    category: 'Phishing SMS',
    categoryKn: 'ಫಿಶಿಂಗ್ SMS',
    categoryHi: 'फ़िशिंग SMS',
    text: 'Dear consumer, your electricity bill is unpaid. Power will be disconnected tonight at 9:30 PM. Call electricity officer at 9845123991 or download bill APK at bit.ly/bescom-pay-bill',
    expectedRisk: 'CRITICAL'
  },
  {
    id: 'upi-receive-qr',
    title: 'OLX Buyer "Scan QR to Receive"',
    titleKn: 'OLX ಖರೀದಿದಾರ "ಹಣ ಪಡೆಯಲು QR ಸ್ಕ್ಯಾನ್ ಮಾಡಿ"',
    titleHi: 'OLX खरीदार "पैसे पाने के लिए QR स्कैन करें"',
    category: 'UPI Trap',
    categoryKn: 'UPI ವಂಚನೆ',
    categoryHi: 'UPI जाल',
    text: 'Sir I am transferring ₹8,500 advance for your laptop. Please scan this PhonePe QR code and enter your 4-digit UPI PIN to receive the payment into your bank.',
    expectedRisk: 'CRITICAL'
  },
  {
    id: 'telegram-job',
    title: 'Work-from-Home YouTube Like Job',
    titleKn: 'ಮನೆಯಿಂದಲೇ YouTube ಲೈಕ್ ಕೆಲಸ',
    titleHi: 'वर्क-फ्रॉम-होम YouTube लाइक नौकरी',
    category: 'Student Job Trap',
    categoryKn: 'ವಿದ್ಯಾರ್ಥಿ ಉದ್ಯೋಗ ವಂಚನೆ',
    categoryHi: 'छात्र नौकरी घोटाला',
    text: 'Hi Dear! Earn ₹2,000 to ₹5,000 daily from home. Just like and subscribe YouTube videos. No experience needed. Join our Telegram manager @vip_task_work and deposit ₹500 to activate VIP task.',
    expectedRisk: 'CRITICAL'
  },
  {
    id: 'screen-share',
    title: 'Bank KYC Screen Sharing Request',
    titleKn: 'ಬ್ಯಾಂಕ್ KYC ಸ್ಕ್ರೀನ್ ಶೇರಿಂಗ್ ವಿನಂತಿ',
    titleHi: 'बैंक KYC स्क्रीन शेयरिंग अनुरोध',
    category: 'Screen Sharing Trap',
    categoryKn: 'ಸ್ಕ್ರೀನ್ ಶೇರಿಂಗ್ ಬಲೆ',
    categoryHi: 'स्क्रीन शेयरिंग जाल',
    text: 'Your SBI YONO account will be blocked today due to pending KYC. Download AnyDesk app from Play Store and provide 9-digit remote code to our verification officer on call.',
    expectedRisk: 'CRITICAL'
  },
  {
    id: 'legit-bank',
    title: 'Genuine Bank Transaction Alert',
    titleKn: 'ನಿಜವಾದ ಬ್ಯಾಂಕ್ ವಹಿವಾಟು ಎಚ್ಚರಿಕೆ',
    titleHi: 'असली बैंक लेन-देन अलर्ट',
    category: 'Authentic Alert',
    categoryKn: 'ಅಧಿಕೃತ ಎಚ್ಚರಿಕೆ',
    categoryHi: 'आधिकारिक अलर्ट',
    text: 'Your HDFC Bank A/c ending 8219 has been debited for Rs 350.00 on 07-Oct at Supermarket via UPI. Avl Bal: Rs 14,250.70. If not done by you, call 18002583838 or SMS BLOCK to 5676712.',
    expectedRisk: 'SAFE'
  }
];

export function analyzeMessageText(text: string, lang: Language = 'en'): AnalysisResult {
  const normalized = text.toLowerCase().trim();
  const redFlags: string[] = [];
  const safeIndicators: string[] = [];
  const actionAdvice: string[] = [];
  const detectedKeywords: string[] = [];

  let riskScore = 0;

  // 1. Critical: Asking for OTP or PIN
  if (/(enter|share|provide|send|tell)\s+(your\s+)?(otp|one[-\s]time\s+password|pin|upi\s*pin|password|cvv)/i.test(normalized)) {
    riskScore += 45;
    redFlags.push(pickLang(
      lang,
      "CRITICAL: Solicits OTP, PIN, or confidential security credentials.",
      "ಅಪಾಯಕಾರಿ: OTP, PIN ಅಥವಾ ಗೌಪ್ಯ ಭದ್ರತಾ ಮಾಹಿತಿಯನ್ನು ಕೇಳುತ್ತಿದೆ.",
      "गंभीर खतरा: OTP, PIN या गोपनीय सुरक्षा जानकारी मांगी जा रही है।"
    ));
    detectedKeywords.push(pickLang(lang, "OTP/PIN Request", "OTP/PIN ವಿನಂತಿ", "OTP/PIN अनुरोध"));
  } else if (/otp|cvv|upi\s*pin/i.test(normalized) && /(claim|receive|win|verify|unblock)/i.test(normalized)) {
    riskScore += 35;
    redFlags.push(pickLang(
      lang,
      "High Risk: Mentions OTP/PIN in connection with receiving or claiming rewards.",
      "ಹೆಚ್ಚಿನ ಅಪಾಯ: ಬಹುಮಾನ ಪಡೆಯಲು ಅಥವಾ ಕ್ಲೈಮ್ ಮಾಡಲು OTP/PIN ಉಲ್ಲೇಖಿಸಿದೆ.",
      "उच्च जोखिम: इनाम प्राप्त करने या दावा करने के लिए OTP/PIN का उल्लेख है।"
    ));
    detectedKeywords.push(pickLang(lang, "Credentials Trap", "ಗೌಪ್ಯ ಮಾಹಿತಿ ಬಲೆ", "क्रेडेंशियल जाल"));
  }

  // 2. Critical: Scan QR to receive money
  if (/(scan|open)\s+(this\s+)?(qr|barcode|code).*?(receive|accept|credit|get|claim)\s+(money|payment|cash|advance|rupees|rs|₹)/i.test(normalized) ||
      /(scan|enter\s+pin).*?(receive|accept|credit)/i.test(normalized)) {
    riskScore += 50;
    redFlags.push(pickLang(
      lang,
      "CRITICAL: Claims you must scan a QR code or enter a PIN to RECEIVE money. This is a 100% scam trap!",
      "ಅಪಾಯಕಾರಿ: ಹಣ ಪಡೆಯಲು QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಅಥವಾ PIN ಹಾಕಿ ಎಂದು ಹೇಳುತ್ತಿದೆ. ಇದು ಖಂಡಿತವಾಗಿಯೂ ವಂಚನೆಯ ಬಲೆ!",
      "गंभीर खतरा: पैसे पाने के लिए QR कोड स्कैन करने या PIN डालने का दावा करता है। यह एक धोखाधड़ी का जाल है!"
    ));
    detectedKeywords.push(pickLang(lang, "QR/UPI Payment Trap", "QR/UPI ಪಾವತಿ ಬಲೆ", "QR/UPI भुगतान जाल"));
  }

  // 3. Urgent threats & fear tactics
  if (/(disconnected|cutoff|cut off|terminated|suspended|deactivated|blocked|freeze|arrest|warrant|cbi|police|customs).*?(tonight|today|immediately|1 hour|2 hours|urgent|within)/i.test(normalized)) {
    riskScore += 30;
    redFlags.push(pickLang(
      lang,
      "Urgency & Fear Tactics: Fabricates artificial deadlines (e.g. power cutoff, account freeze) to induce panic.",
      "ತುರ್ತು ಮತ್ತು ಭಯದ ತಂತ್ರ: ಗಾಬರಿ ಹುಟ್ಟಿಸಲು ನಕಲಿ ಗಡುವು (ಉದಾ: ವಿದ್ಯುತ್ ಕಡಿತ, ಖಾತೆ ಸ್ಥಗಿತ) ನೀಡುತ್ತದೆ.",
      "तत्कालता और डर की रणनीति: घबराहट पैदा करने के लिए नकली समय सीमा (जैसे बिजली कटना, खाता बंद होना) का उपयोग करता है।"
    ));
    detectedKeywords.push(pickLang(lang, "Fear/Urgency Pressure", "ಭಯ/ತುರ್ತು ಒತ್ತಡ", "डर/जल्दबाजी का दबाव"));
  }

  // 4. Lottery, Prize, Free Money
  if (/(won|winner|congratulations|lucky draw|kbc|lottery|jackpot|prize of|free gift).*?(₹|rs\.?|\$|\d{4,})/i.test(normalized)) {
    riskScore += 35;
    redFlags.push(pickLang(
      lang,
      "Unrealistic Rewards: Promises massive prizes, lottery, or cashbacks you never participated in.",
      "ಅವಾಸ್ತವಿಕ ಬಹುಮಾನಗಳು: ನೀವು ಭಾಗವಹಿಸದ ಲಾಟರಿ, ಬಹುಮಾನ ಅಥವಾ ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ ಆಸೆ ತೋರಿಸುತ್ತದೆ.",
      "अवास्तविक इनाम: ऐसे बड़े इनाम, लॉटरी या कैशबैक का वादा करता है जिसमें आपने भाग नहीं लिया।"
    ));
    detectedKeywords.push(pickLang(lang, "Lottery/Prize Bait", "ಲಾಟರಿ/ಬಹುಮಾನ ಆಮಿಷ", "लॉटरी/इनाम का लालच"));
  }

  // 5. Fake Job / Telegram prepaid tasks
  if (/(like|subscribe|rating|youtube|hotel).*?(earn|daily income|part-time|work from home).*?(₹|rs|\d{3,})/i.test(normalized) ||
      /telegram.*?(task|vip|deposit|earn)/i.test(normalized)) {
    riskScore += 35;
    redFlags.push(pickLang(
      lang,
      "Student Task Scam: Typical work-from-home lure demanding trivial clicks, directing to Telegram groups.",
      "ವಿದ್ಯಾರ್ಥಿ ಟಾಸ್ಕ್ ವಂಚನೆ: ಸುಲಭ ಕ್ಲಿಕ್ ಕೆಲಸದ ಆಸೆ ತೋರಿಸಿ Telegram ಗ್ರೂಪ್‌ಗಳಿಗೆ ಕರೆದೊಯ್ಯುತ್ತದೆ.",
      "छात्र टास्क घोटाला: आसान क्लिक वाले काम का लालच देकर Telegram ग्रुप की ओर भेजता है।"
    ));
    detectedKeywords.push(pickLang(lang, "Task/Job Scam", "ಟಾಸ್ಕ್/ಉದ್ಯೋಗ ವಂಚನೆ", "टास्क/नौकरी घोटाला"));
  }

  // 6. Remote Screen Sharing Apps
  if (/(anydesk|teamviewer|quicksupport|rustdesk|screen share|remote control)/i.test(normalized)) {
    riskScore += 45;
    redFlags.push(pickLang(
      lang,
      "Extreme Danger: Asks you to install remote access tools (AnyDesk/TeamViewer) to inspect your device.",
      "ತೀವ್ರ ಅಪಾಯ: ನಿಮ್ಮ ಸಾಧನವನ್ನು ನಿಯಂತ್ರಿಸಲು ರಿಮೋಟ್ ಆಕ್ಸೆಸ್ ಆಪ್ (AnyDesk/TeamViewer) ಹಾಕಲು ಹೇಳುತ್ತಿದೆ.",
      "अत्यधिक खतरा: आपके डिवाइस को देखने के लिए रिमोट एक्सेस ऐप (AnyDesk/TeamViewer) इंस्टॉल करने को कहता है।"
    ));
    detectedKeywords.push(pickLang(lang, "Screen-Sharing Tool", "ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆಪ್", "स्क्रीन-शेयरिंग टूल"));
  }

  // 7. Suspicious Links & File downloads
  const hasBitlyOrShortener = /(bit\.ly|tinyurl\.com|t\.co|is\.gd|cutt\.ly|goo\.gl|rb\.gy)/i.test(normalized);
  const hasApk = /(\.apk|download app|install apk)/i.test(normalized);
  const hasWeirdDomain = /(\.xyz|\.top|\.club|\.live|\.buzz|\.online|\.site|\.tk|\.ga|\.ml|\.icu)/i.test(normalized);
  const hasIpAddress = /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/.test(normalized);

  if (hasBitlyOrShortener) {
    riskScore += 25;
    redFlags.push(pickLang(
      lang,
      "Hidden Destination: Uses shortened links (bit.ly / tinyurl) to obscure the real website.",
      "ಮರೆಮಾಡಿದ ಲಿಂಕ್: ನಿಜವಾದ ವೆಬ್‌ಸೈಟ್ ಮರೆಮಾಡಲು ಚಿಕ್ಕ ಲಿಂಕ್‌ಗಳನ್ನು (bit.ly / tinyurl) ಬಳಸುತ್ತದೆ.",
      "छिपा हुआ लिंक: असली वेबसाइट छिपाने के लिए छोटे लिंक (bit.ly / tinyurl) का उपयोग करता है।"
    ));
    detectedKeywords.push(pickLang(lang, "Shortened Link", "ಚಿಕ್ಕ ಲಿಂಕ್", "छोटा लिंक"));
  }
  if (hasApk) {
    riskScore += 40;
    redFlags.push(pickLang(
      lang,
      "Malware Hazard: Prompts you to sideload an APK file outside the Google Play Store.",
      "ಮಾಲ್‌ವೇರ್ ಅಪಾಯ: Google Play Store ಹೊರಗಿನ APK ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಹೇಳುತ್ತಿದೆ.",
      "मैलवेयर खतरा: Google Play Store के बाहर से APK फ़ाइल इंस्टॉल करने के लिए कहता है।"
    ));
    detectedKeywords.push(pickLang(lang, "Untrusted APK", "ಅನಧಿಕೃತ APK", "अविश्वसनीय APK"));
  }
  if (hasWeirdDomain || hasIpAddress) {
    riskScore += 30;
    redFlags.push(pickLang(
      lang,
      "Suspicious Domain: Uses untrusted web domain extension (.xyz, .top) or direct numeric IP address.",
      "ಅನುಮಾನಾಸ್ಪದ ಡೊಮೇನ್: ಅಪರಿಚಿತ ವೆಬ್ ವಿಳಾಸ (.xyz, .top) ಅಥವಾ ಸಂಖ್ಯಾ IP ವಿಳಾಸ ಬಳಸುತ್ತದೆ.",
      "संदिग्ध डोमेन: अविश्वसनीय वेब एक्सटेंशन (.xyz, .top) या सीधे IP पते का उपयोग करता है।"
    ));
    detectedKeywords.push(pickLang(lang, "Unverified Domain", "ಅಪರಿಚಿತ ಡೊಮೇನ್", "असत्यापित डोमेन"));
  }

  // 8. Personal 10-digit number disguised as bank/official
  if (/(\+91\s?[6-9]\d{9}|[6-9]\d{9})/.test(normalized) && /(bank|officer|bescom|ebill|kyc|head office|manager)/i.test(normalized)) {
    riskScore += 20;
    redFlags.push(pickLang(
      lang,
      "Unprofessional Contact: Uses a personal 10-digit mobile number pretending to represent an institution.",
      "ವೈಯಕ್ತಿಕ ಸಂಖ್ಯೆ: ಅಧಿಕೃತ ಸಂಸ್ಥೆಯ ಹೆಸರಿನಲ್ಲಿ 10-ಅಂಕಿಯ ವೈಯಕ್ತಿಕ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಬಳಸುತ್ತದೆ.",
      "निजी मोबाइल नंबर: किसी संस्था का प्रतिनिधि बनकर 10 अंकों के निजी मोबाइल नंबर का उपयोग करता है।"
    ));
    detectedKeywords.push(pickLang(lang, "Personal Mobile Masquerading", "ವೈಯಕ್ತಿಕ ಮೊಬೈಲ್ ವೇಷ", "निजी मोबाइल नंबर का उपयोग"));
  }

  // 9. Safe Indicators Check (Real bank transactional messages)
  if (/(avl bal|available balance|debited for|credited for|a\/c ending)/i.test(normalized) &&
      /(if not you|if not done by you|call 1800|toll-free)/i.test(normalized) &&
      !/(bit\.ly|click|claim|won|lottery|\.apk)/i.test(normalized)) {
    safeIndicators.push(pickLang(
      lang,
      "Follows standard RBI bank debit notification format.",
      "ಸಾಮಾನ್ಯ RBI ಬ್ಯಾಂಕ್ ಡೆಬಿಟ್ ಸಂದೇಶದ ಮಾದರಿಯಲ್ಲಿದೆ.",
      "सामान्य RBI बैंक डेबिट सूचना प्रारूप का पालन करता है।"
    ));
    safeIndicators.push(pickLang(
      lang,
      "Provides standard 1800 toll-free or official SMS block shortcodes.",
      "ಅಧಿಕೃತ 1800 ಟೋಲ್-ಫ್ರೀ ಅಥವಾ SMS ಬ್ಲಾಕ್ ಶಾರ್ಟ್‌ಕೋಡ್ ನೀಡಿದೆ.",
      "मानक 1800 टोल-फ्री या आधिकारिक SMS ब्लॉक शॉर्टकोड देता है।"
    ));
    riskScore = Math.max(0, riskScore - 40);
  }

  // Normalize score between 0 and 100
  riskScore = Math.min(100, Math.max(0, riskScore));

  let riskLevel: 'SAFE' | 'SUSPICIOUS' | 'CRITICAL' = 'SAFE';
  let threatType = pickLang(
    lang,
    'Likely Safe or Genuine Communication',
    'ಸುರಕ್ಷಿತ ಅಥವಾ ನಿಜವಾದ ಸಂದೇಶವಾಗಿರಬಹುದು',
    'संभवतः सुरक्षित या वास्तविक संदेश'
  );
  let summary = pickLang(
    lang,
    'This message does not present obvious signs of known phishing or extortion patterns.',
    'ಈ ಸಂದೇಶದಲ್ಲಿ ತಿಳಿದಿರುವ ಫಿಶಿಂಗ್ ಅಥವಾ ವಂಚನೆಯ ಸ್ಪಷ್ಟ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
    'इस संदेश में ज्ञात फ़िशिंग या जबरन वसूली के स्पष्ट संकेत नहीं दिख रहे हैं।'
  );

  if (riskScore >= 55) {
    riskLevel = 'CRITICAL';
    threatType = pickLang(
      lang,
      'High-Risk Cyber Scam / Fraud Alert',
      'ಹೆಚ್ಚಿನ ಅಪಾಯದ ಸೈಬರ್ ವಂಚನೆ / ಮೋಸದ ಎಚ್ಚರಿಕೆ',
      'उच्च-जोखिम साइबर घोटाला / धोखाधड़ी अलर्ट'
    );
    summary = pickLang(
      lang,
      'DO NOT PROCEED. This message exhibits strong patterns of digital fraud, social engineering, or credential theft.',
      'ಮುಂದುವರಿಯಬೇಡಿ. ಈ ಸಂದೇಶವು ಡಿಜಿಟಲ್ ವಂಚನೆ ಅಥವಾ ಗೌಪ್ಯ ಮಾಹಿತಿ ಕಳ್ಳತನದ ಪ್ರಬಲ ಲಕ್ಷಣಗಳನ್ನು ಹೊಂದಿದೆ.',
      'आगे न बढ़ें। यह संदेश डिजिटल धोखाधड़ी, सोशल इंजीनियरिंग या जानकारी चोरी के मजबूत संकेत दिखाता है।'
    );
    actionAdvice.push(pickLang(
      lang,
      "DO NOT click any link or download attachments/APKs.",
      "ಯಾವುದೇ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ ಅಥವಾ APK/ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ.",
      "किसी भी लिंक पर क्लिक न करें और कोई अटैचमेंट/APK डाउनलोड न करें।"
    ));
    actionAdvice.push(pickLang(
      lang,
      "NEVER share your OTP, UPI PIN, or bank passwords.",
      "ನಿಮ್ಮ OTP, UPI PIN ಅಥವಾ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
      "अपना OTP, UPI PIN या बैंक पासवर्ड कभी साझा न करें।"
    ));
    actionAdvice.push(pickLang(
      lang,
      "Do not call any phone number listed inside this message.",
      "ಈ ಸಂದೇಶದಲ್ಲಿರುವ ಯಾವುದೇ ಫೋನ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಬೇಡಿ.",
      "इस संदेश में दिए गए किसी भी फ़ोन नंबर पर कॉल न करें।"
    ));
    actionAdvice.push(pickLang(
      lang,
      "Delete the message and block the sender. Report on WhatsApp/SMS as spam.",
      "ಸಂದೇಶವನ್ನು ಅಳಿಸಿ ಮತ್ತು ಕಳುಹಿಸಿದವರನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ. ಸ್ಪ್ಯಾಮ್ ಎಂದು ವರದಿ ಮಾಡಿ.",
      "संदेश को हटाएं और भेजने वाले को ब्लॉक करें। स्पैम के रूप में रिपोर्ट करें।"
    ));
    actionAdvice.push(pickLang(
      lang,
      "If in doubt, consult the National Cybercrime Portal (cybercrime.gov.in) or call 1930.",
      "ಅನುಮಾನವಿದ್ದರೆ ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ಪೋರ್ಟಲ್ (cybercrime.gov.in) ಸಂಪರ್ಕಿಸಿ ಅಥವಾ 1930 ಗೆ ಕರೆ ಮಾಡಿ.",
      "संदेह होने पर राष्ट्रीय साइबर अपराध पोर्टल (cybercrime.gov.in) देखें या 1930 पर कॉल करें।"
    ));
  } else if (riskScore >= 25) {
    riskLevel = 'SUSPICIOUS';
    threatType = pickLang(
      lang,
      'Suspicious or Potentially Malicious Content',
      'ಅನುಮಾನಾಸ್ಪದ ಅಥವಾ ಹಾನಿಕಾರಕ ಸಂದೇಶ',
      'संदिग्ध या संभावित रूप से खतरनाक सामग्री'
    );
    summary = pickLang(
      lang,
      'Exercise extreme caution. This message contains dubious triggers, shortened links, or unexpected offers.',
      'ತೀವ್ರ ಎಚ್ಚರಿಕೆ ವಹಿಸಿ. ಈ ಸಂದೇಶವು ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳು ಅಥವಾ ಅನಿರೀಕ್ಷಿತ ಆಫರ್‌ಗಳನ್ನು ಹೊಂದಿದೆ.',
      'अत्यधिक सावधानी बरतें। इस संदेश में संदिग्ध संकेत, छोटे लिंक या अप्रत्याशित ऑफर शामिल हैं।'
    );
    actionAdvice.push(pickLang(
      lang,
      "Verify independently by opening the official app or website directly in your browser.",
      "ಅಧಿಕೃತ ಆಪ್ ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ನೇರವಾಗಿ ತೆರೆದು ಪರಿಶೀಲಿಸಿ.",
      "अपने ब्राउज़र में सीधे आधिकारिक ऐप या वेबसाइट खोलकर स्वतंत्र रूप से जांच करें।"
    ));
    actionAdvice.push(pickLang(
      lang,
      "Never conduct transactions or enter passwords through unverified links.",
      "ಪರಿಶೀಲಿಸದ ಲಿಂಕ್‌ಗಳ ಮೂಲಕ ಪಾವತಿ ಮಾಡಬೇಡಿ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಬೇಡಿ.",
      "असत्यापित लिंक के माध्यम से लेन-देन या पासवर्ड दर्ज न करें।"
    ));
    actionAdvice.push(pickLang(
      lang,
      "Ask a trusted family member or teacher to review before clicking.",
      "ಕ್ಲಿಕ್ ಮಾಡುವ ಮೊದಲು ವಿಶ್ವಾಸಾರ್ಹ ಕುಟುಂಬ ಸದಸ್ಯರು ಅಥವಾ ಶಿಕ್ಷಕರನ್ನು ಕೇಳಿ.",
      "क्लिक करने से पहले किसी भरोसेमंद परिवार के सदस्य या शिक्षक से सलाह लें।"
    ));
  } else {
    riskLevel = 'SAFE';
    threatType = pickLang(
      lang,
      'Standard / Low-Risk Information',
      'ಸಾಮಾನ್ಯ / ಕಡಿಮೆ ಅಪಾಯದ ಮಾಹಿತಿ',
      'सामान्य / कम-जोखिम जानकारी'
    );
    summary = pickLang(
      lang,
      'No immediate fraud signatures detected. However, remain vigilant and never disclose private OTPs.',
      'ತಕ್ಷಣದ ವಂಚನೆಯ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಆದರೂ ಜಾಗರೂಕರಾಗಿರಿ ಮತ್ತು OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
      'तत्काल धोखाधड़ी का कोई संकेत नहीं मिला। फिर भी सतर्क रहें और कभी निजी OTP साझा न करें।'
    );
    actionAdvice.push(pickLang(
      lang,
      "Ensure the sender ID matches your registered bank or service.",
      "ಕಳುಹಿಸಿದವರ ID ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅಥವಾ ಸೇವೆಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
      "सुनिश्चित करें कि भेजने वाले की ID आपके पंजीकृत बैंक या सेवा से मेल खाती है।"
    ));
    actionAdvice.push(pickLang(
      lang,
      "Keep standard 2-Factor Authentication enabled across accounts.",
      "ನಿಮ್ಮ ಖಾತೆಗಳಲ್ಲಿ 2-Step Verification (2FA) ಸಕ್ರಿಯವಾಗಿರಲಿ.",
      "अपने खातों में 2-फैक्टर ऑथेंटिकेशन (2FA) चालू रखें।"
    ));
  }

  return {
    riskLevel,
    riskScore,
    threatType,
    redFlags,
    safeIndicators,
    actionAdvice,
    summary,
    detectedKeywords
  };
}
