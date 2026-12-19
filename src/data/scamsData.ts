import { ScamInfo, TeamMember } from '../types';

export const teamMembers: TeamMember[] = [
  {
    name: "Revanth BR",
    usn: "4PM25CS130",
    email: "revanthraj143143@gmail.com",
    department: "Computer Science and Engineering",
    role: "Lead Developer & UI/UX"
  },
  {
    name: "Vinay S",
    usn: "4PM25CS177",
    email: "vv261549@gmail.com",
    department: "Computer Science and Engineering",
    role: "Frontend & Scam Heuristics Engine"
  },
  {
    name: "Veereshkumar",
    usn: "4PM25CS175",
    email: "veereshsiddannavar44@gmail.com",
    department: "Computer Science and Engineering",
    role: "Content & Emergency Modules"
  },
  {
    name: "Raghuvardhan",
    usn: "4PM25CS124",
    email: "raghuk577243@gmail.com",
    department: "Computer Science and Engineering",
    role: "Quiz System & Senior Accessibility"
  }
];

export const scamsList: ScamInfo[] = [
  {
    id: "otp-fraud",
    title: "1. OTP (One-Time Password) Fraud",
    titleKn: "೧. ಒಟಿಪಿ (OTP) ವಂಚನೆ",
    titleHi: "१. ओटीपी (OTP) धोखाधड़ी",
    category: "Banking & Identity",
    categoryKn: "ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಗುರುತು",
    categoryHi: "बैंकिंग और पहचान",
    targetAudience: "seniors",
    icon: "KeyRound",
    severity: "critical",
    shortDesc: "Fraudsters trick victims into reading out or forwarding their bank or login OTP under the guise of KYC updates or rewards.",
    shortDescKn: "ಕೆವೈಸಿ ಅಪ್‌ಡೇಟ್ ಅಥವಾ ಬಹುಮಾನದ ನೆಪದಲ್ಲಿ ಬ್ಯಾಂಕ್ ಅಥವಾ ಲಾಗಿನ್ ಒಟಿಪಿಯನ್ನು ಕಸಿದುಕೊಳ್ಳುವ ಮೋಸದ ತಂತ್ರ.",
    shortDescHi: "केवाईसी या इनाम के बहाने बैंक या ऐप ओटीपी साझा करने के लिए मजबूर करने वाली धोखाधड़ी।",
    howItWorks: [
      "Fraudster calls claiming to be from your bank manager, telecom company, or power board.",
      "Creates artificial fear: 'Your account will be suspended today' or 'Electricity will be cut off in 1 hour'.",
      "Asks you to verify your identity by dictating an SMS code sent to your phone.",
      "The moment you say the OTP, your money is instantly debited or account taken over."
    ],
    howItWorksKn: [
      "ವಂಚಕರು ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿ, ವಿದ್ಯುತ್ ಇಲಾಖೆ ಅಥವಾ ಸಿಮ್ ಕಂಪನಿ ಸಿಬ್ಬಂದಿಯಂತೆ ಕರೆ ಮಾಡುತ್ತಾರೆ.",
      "'ನಿಮ್ಮ ಖಾತೆ ಇಂದು ರದ್ದಾಗುತ್ತದೆ' ಅಥವಾ 'ಕರೆಂಟ್ ಕಟ್ ಆಗುತ್ತದೆ' ಎಂದು ಭಯ ಹುಟ್ಟಿಸುತ್ತಾರೆ.",
      "ಖಾತೆ ಸರಿಪಡಿಸಲು ನಿಮ್ಮ ಮೊಬೈಲ್‌ಗೆ ಬಂದಿರುವ ಕೋಡ್ (OTP) ಹೇಳುವಂತೆ ಒತ್ತಾಯಿಸುತ್ತಾರೆ.",
      "ನೀವು ಒಟಿಪಿ ಹೇಳಿದ ತಕ್ಷಣವೇ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯಿಂದ ಹಣ ವರ್ಗಾವಣೆಯಾಗುತ್ತದೆ."
    ],
    howItWorksHi: [
      "जालसाज बैंक अधिकारी या बिजली विभाग के नाम पर फोन करते हैं।",
      "खाता ब्लॉक होने का डर दिखाकर मोबाइल पर आया कोड मांगते हैं।",
      "ओटीपी बताते ही आपके खाते से तुरंत पैसे कट जाते हैं।"
    ],
    warningSigns: [
      "Any caller asking for an SMS code or OTP.",
      "Threatening that services will be stopped immediately.",
      "OTP SMS clearly stating: 'Do not share with anyone including bank staff'."
    ],
    warningSignsKn: [
      "ಯಾವುದೇ ವ್ಯಕ್ತಿ ಒಟಿಪಿ ಅಥವಾ ಎಸ್ಎಂಎಸ್ ಕೋಡ್ ಕೇಳುವುದು.",
      "ಸೇವೆಗಳು ತಕ್ಷಣವೇ ರದ್ದಾಗುತ್ತವೆ ಎಂದು ಹೆದರಿಸುವುದು.",
      "ಮೆಸೇಜ್‌ನಲ್ಲೇ 'ಯಾರಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ' ಎಂದು ಬರೆದಿರುವುದು."
    ],
    warningSignsHi: [
      "फोन पर ओटीपी मांगना।",
      "तत्काल कार्रवाई की धमकी देना।",
      "एसएमएस में साफ लिखा होना कि बैंक कभी ओटीपी नहीं मांगता।"
    ],
    preventionTips: [
      "NEVER share your OTP with anyone, not even your bank manager or branch head.",
      "Banks and government bodies never call asking for OTPs.",
      "If someone presses for an OTP, hang up the phone immediately."
    ],
    preventionTipsKn: [
      "ಯಾವುದೇ ಕಾರಣಕ್ಕೂ ಒಟಿಪಿಯನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
      "ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಸಿಬ್ಬಂದಿ ಎಂದಿಗೂ ಒಟಿಪಿ ಕೇಳುವುದಿಲ್ಲ.",
      "ಅನುಮಾನ ಬಂದಲ್ಲಿ ತಕ್ಷಣವೇ ಕರೆ ಕಟ್ ಮಾಡಿ."
    ],
    preventionTipsHi: [
      "कभी भी किसी को अपना ओटीपी न बताएं।",
      "बैंक कर्मचारी कभी भी फोन पर ओटीपी नहीं मांगते।"
    ],
    realExample: {
      sender: "+91 94821 77312 (Disguised as State Bank)",
      senderKn: "+91 94821 77312 (ಸ್ಟೇಟ್ ಬ್ಯಾಂಕ್ ಹೆಸರಿನಲ್ಲಿ)",
      senderHi: "+91 94821 77312 (स्टेट बैंक के नाम पर)",
      message: "Dear Customer, Your SBI account KYC has expired. Please share the 6-digit verification code sent to your mobile with our verification executive to avoid account deactivation.",
      messageKn: "ಆತ್ಮೀಯ ಗ್ರಾಹಕರೇ, ನಿಮ್ಮ SBI ಖಾತೆಯ KYC ಅವಧಿ ಮುಗಿದಿದೆ. ಖಾತೆ ರದ್ದಾಗದಂತೆ ತಡೆಯಲು ನಿಮ್ಮ ಮೊಬೈಲ್‌ಗೆ ಬಂದ 6-ಅಂಕಿಯ ಕೋಡ್ ಅನ್ನು ನಮ್ಮ ಅಧಿಕಾರಿಗೆ ತಿಳಿಸಿ.",
      messageHi: "प्रिय ग्राहक, आपके SBI खाते की KYC समाप्त हो गई है। खाता बंद होने से बचाने के लिए अपने मोबाइल पर आया 6 अंकों का कोड हमारे अधिकारी को बताएं।",
      explanation: "Banks never ask for verification codes over calls or SMS. This code authorises an unauthorized debit.",
      explanationKn: "ಬ್ಯಾಂಕ್‌ಗಳು ಎಂದಿಗೂ ಕರೆ ಅಥವಾ SMS ಮೂಲಕ ಪರಿಶೀಲನಾ ಕೋಡ್ ಕೇಳುವುದಿಲ್ಲ. ಈ ಕೋಡ್ ಅನಧಿಕೃತ ಹಣ ಕಡಿತಕ್ಕೆ ಬಳಕೆಯಾಗುತ್ತದೆ.",
      explanationHi: "बैंक कभी भी कॉल या SMS पर सत्यापन कोड नहीं मांगते। यह कोड अनधिकृत निकासी को अनुमति देता है।"
    }
  },
  {
    id: "upi-qr-fraud",
    title: "2. UPI / QR Code Fraud",
    titleKn: "೨. ಯುಪಿಐ / ಕ್ಯೂಆರ್ ಕೋಡ್ (QR Code) ವಂಚನೆ",
    titleHi: "२. यूपीआई / क्यूआर कोड धोखाधड़ी",
    category: "Payment & Wallets",
    categoryKn: "ಪಾವತಿ ಮತ್ತು ವ್ಯಾಲೆಟ್‌ಗಳು",
    categoryHi: "भुगतान और वॉलेट",
    targetAudience: "everyone",
    icon: "QrCode",
    severity: "critical",
    shortDesc: "Golden Rule: Scanning a QR code or entering a UPI PIN is ALWAYS for paying money, NEVER for receiving money.",
    shortDescKn: "ಚಿನ್ನದ ನಿಯಮ: ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡುವುದು ಅಥವಾ ಯುಪಿಐ ಪಿನ್ ಹಾಕುವುದು ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ, ಹಣ ಪಡೆಯಲು ಅಲ್ಲ!",
    shortDescHi: "स्वर्ण नियम: क्यूआर कोड स्कैन करना या यूपीआई पिन डालना हमेशा पैसे भेजने के लिए होता है, पैसे प्राप्त करने के लिए नहीं।",
    howItWorks: [
      "You put up an item for sale (on OLX, Facebook, or rent advertisement) or won a cashback prize.",
      "Scammer contacts you: 'I am ready to buy, let me send you the advance payment via UPI.'",
      "They send you a QR code or a payment request link saying: 'Scan this QR and enter your PIN to accept ₹5,000.'",
      "The moment you enter your UPI PIN, ₹5,000 is deducted from your balance instead of received!"
    ],
    howItWorksKn: [
      "ನೀವು ಹಳೆಯ ವಸ್ತು ಮಾರಾಟಕ್ಕೆ ಹಾಕಿದಾಗ ಅಥವಾ ಬಹುಮಾನ ಬಂದಿದೆ ಎಂದು ಸ್ಕ್ಯಾಮರ್ ಸಂಪರ್ಕಿಸುತ್ತಾನೆ.",
      "'ನಾನು ನಿಮಗೆ ಅಡ್ವಾನ್ಸ್ ಹಣ ಕಳುಹಿಸುತ್ತೇನೆ, ಈ ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಪಿನ್ ಹಾಕಿ' ಎನ್ನುತ್ತಾನೆ.",
      "ನೀವು ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಪಿನ್ ಹಾಕಿದ ತಕ್ಷಣ ಹಣ ಜಮೆಯಾಗುವ ಬದಲು ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಕಡಿತವಾಗುತ್ತದೆ."
    ],
    howItWorksHi: [
      "खरीदार बनकर जालसाज कहता है कि वह पैसे भेज रहा है।",
      "वह एक क्यूआर कोड भेजता है और कहता है कि पैसे लेने के लिए यूपीआई पिन डालें।",
      "पिन डालते ही आपके खाते से पैसे कट जाते हैं।"
    ],
    warningSigns: [
      "Anyone asking you to 'Scan QR code to receive money'.",
      "Prompt asking you to enter 4 or 6 digit UPI PIN to accept funds.",
      "Buyer refusing to meet in person or inspect items, eager to pay blindly via QR."
    ],
    warningSignsKn: [
      "ಹಣ ಸ್ವೀಕರಿಸಲು ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಎಂದು ಹೇಳುವುದು.",
      "ಹಣ ಜಮೆ ಮಾಡಲು ಯುಪಿಐ ಪಿನ್ ಕೇಳುವುದು.",
      "ವಸ್ತುವನ್ನು ನೋಡದೆಯೇ ನೇರವಾಗಿ ಕ್ಯೂಆರ್ ಕೋಡ್ ಕಳುಹಿಸುವ ಖರೀದಿದಾರ."
    ],
    warningSignsHi: [
      "पैसे प्राप्त करने के लिए क्यूआर कोड स्कैन करने को कहना।",
      "पैसे लेने के लिए यूपीआई पिन डालने की मांग।"
    ],
    preventionTips: [
      "To receive money on PhonePe, GPay, or Paytm, you do NOT need to enter any PIN.",
      "Your UPI ID or mobile number is sufficient to receive money.",
      "Never approve 'Collect Requests' from unknown persons."
    ],
    preventionTipsKn: [
      "ಹಣ ಪಡೆಯಲು ಯಾವುದೇ ಯುಪಿಐ ಪಿನ್ ಹಾಕುವ ಅಗತ್ಯವಿಲ್ಲ.",
      "ಹಣ ಪಡೆಯಲು ನಿಮ್ಮ ಮೊಬೈಲ್ ನಂಬರ್ ಅಥವಾ ಯುಪಿಐ ಐಡಿ ಸಾಕು.",
      "ತಿಳಿಯದ ವ್ಯಕ್ತಿಗಳ ಕಲೆಕ್ಟ್ ರಿಕ್ವೆಸ್ಟ್ ಒಪ್ಪಿಕೊಳ್ಳಬೇಡಿ."
    ],
    preventionTipsHi: [
      "पैसे प्राप्त करने के लिए कभी भी पिन की जरूरत नहीं होती।",
      "अनजान कलेक्ट रिक्वेस्ट को रिजेक्ट करें।"
    ],
    realExample: {
      sender: "OLX Buyer 'Captain Vikram'",
      senderKn: "OLX ಖರೀದಿದಾರ 'ಕ್ಯಾಪ್ಟನ್ ವಿಕ್ರಮ್'",
      senderHi: "OLX खरीदार 'कैप्टन विक्रम'",
      message: "Sir I have scanned the company barcode. Please scan this QR code on PhonePe and enter your 4-digit PIN to release the ₹8,500 advance payment to your account.",
      messageKn: "ಸರ್, ನಾನು ಕಂಪನಿ ಬಾರ್‌ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ್ದೇನೆ. ₹8,500 ಅಡ್ವಾನ್ಸ್ ಪಡೆಯಲು PhonePe ನಲ್ಲಿ ಈ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ 4-ಅಂಕಿಯ PIN ಹಾಕಿ.",
      messageHi: "सर, मैंने कंपनी बारकोड स्कैन कर लिया है। ₹8,500 एडवांस पाने के लिए PhonePe पर यह QR कोड स्कैन करें और 4 अंकों का PIN डालें।",
      explanation: "Scanning that QR opens a debit transfer of ₹8,500 from your own account to the fraudster.",
      explanationKn: "ಆ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿದರೆ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ವಂಚಕನಿಗೆ ₹8,500 ಕಡಿತವಾಗುತ್ತದೆ.",
      explanationHi: "उस QR कोड को स्कैन करने से आपके खाते से जालसाज को ₹8,500 कट जाएंगे।"
    }
  },
  {
    id: "phishing-scams",
    title: "3. Phishing (Fake SMS & Malicious Links)",
    titleKn: "೩. ಫಿಶಿಂಗ್ (ನಕಲಿ ಸಂದೇಶಗಳು ಮತ್ತು ಲಿಂಕ್‌ಗಳು)",
    titleHi: "३. फ़िशिंग (नकली लिंक और मैसेज)",
    category: "Web & Cyber Attacks",
    categoryKn: "ವೆಬ್ ಮತ್ತು ಸೈಬರ್ ದಾಳಿಗಳು",
    categoryHi: "वेब और साइबर हमले",
    targetAudience: "everyone",
    icon: "Fish",
    severity: "high",
    shortDesc: "Deceptive messages designed to look like legitimate banks, courier services, or electricity boards containing malicious links.",
    shortDescKn: "ನಿಜವಾದ ಬ್ಯಾಂಕ್, ಕೊರಿಯರ್ ಅಥವಾ ಕರೆಂಟ್ ಬಿಲ್ ನಂತೆ ಕಾಣುವ ನಕಲಿ ಸಂದೇಶಗಳನ್ನು ಕಳುಹಿಸಿ ಖಾಸಗಿ ಮಾಹಿತಿ ಕದಿಯುವುದು.",
    shortDescHi: "बैंक, कूरियर या बिजली बिल जैसी दिखने वाली नकली वेबसाइटों के लिंक भेजकर डेटा चुराना।",
    howItWorks: [
      "Victim receives an urgent SMS: 'Electricity power will be cut off tonight at 9:30 PM due to unpaid bill. Call 98765xxxxx or click update-bill.in'.",
      "Clicking the link opens a cloned website looking 100% identical to the official portal.",
      "Victim enters net banking credentials, card details, or downloads a malicious APK file.",
      "Attacker intercepts the data and drains funds."
    ],
    howItWorksKn: [
      "ನಿಮ್ಮ ಕರೆಂಟ್ ಬಿಲ್ ಪಾವತಿಯಾಗಿಲ್ಲ, ಇಂದೇ ಸಂಪರ್ಕ ಕಡಿತಗೊಳ್ಳಲಿದೆ ಎಂದು ತುರ್ತು ಮೆಸೇಜ್ ಕಳುಹಿಸುತ್ತಾರೆ.",
      "ಅದರಲ್ಲಿರುವ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿದಾಗ ಅಧಿಕೃತ ಸೈಟ್‌ನಂತೆಯೇ ಇರುವ ನಕಲಿ ಪೇಜ್ ತೆರೆದುಕೊಳ್ಳುತ್ತದೆ.",
      "ಅಲ್ಲಿ ನೀವು ಬ್ಯಾಂಕ್ ವಿವರ ಅಥವಾ ಕಾರ್ಡ್ ವಿವರ ನಮೂದಿಸಿದಾಗ ಮಾಹಿತಿ ಕಳ್ಳತನವಾಗುತ್ತದೆ."
    ],
    howItWorksHi: [
      "बिजली कटने या पार्सल रुकने का फर्जी मैसेज आता है।",
      "नकली वेबसाइट पर ले जाकर कार्ड या नेट बैंकिंग की जानकारी चुरा ली जाती है।"
    ],
    warningSigns: [
      "Weird URLs with typos (e.g., sbl-online.com instead of onlinesbi.sbi).",
      "Urgent countdowns or immediate threats of suspension.",
      "Sent from personal 10-digit mobile numbers (+91...) instead of official headers (e.g., VM-BESCOM, AX-HDFC)."
    ],
    warningSignsKn: [
      "ಅಸಹಜ ವೆಬ್ ವಿಳಾಸಗಳು ಮತ್ತು ಅಕ್ಷರ ತಪ್ಪುಗಳು.",
      "ತಕ್ಷಣವೇ ಖಾತೆ ರದ್ದಾಗುತ್ತದೆ ಎಂಬ ಬೆದರಿಕೆ.",
      "ಸಾಮಾನ್ಯ ೧೦-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಿಂದ ಬರುವ ಸಂದೇಶಗಳು."
    ],
    warningSignsHi: [
      "गलत स्पेलिंग वाले वेब पते।",
      "व्यक्तिगत 10 अंकों वाले मोबाइल नंबर से आए संदेश।"
    ],
    preventionTips: [
      "Never click on links in SMS from unknown or personal numbers.",
      "Always open the official app directly from Play Store / App Store to check pending bills.",
      "Look at the sender header: official entities use recognized sender IDs."
    ],
    preventionTipsKn: [
      "ಅಪರಿಚಿತ ನಂಬರ್‌ಗಳಿಂದ ಬಂದ ಲಿಂಕ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ.",
      "ಅಧಿಕೃತ ಆಪ್ ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ಮೂಲಕವೇ ಬಿಲ್ ಪಾವತಿಸಿ.",
      "ಯಾವಾಗಲೂ ಕಂಪನಿಯ ಅಧಿಕೃತ ಹೆಸರು ಪರಿಶೀಲಿಸಿ."
    ],
    preventionTipsHi: [
      "एसएमएस में आए अज्ञात लिंक पर क्लिक न करें।",
      "आधिकारिक ऐप या वेबसाइट से ही बिल की पुष्टि करें।"
    ],
    realExample: {
      sender: "+91 89721 34992",
      senderKn: "+91 89721 34992 (ವೈಯಕ್ತಿಕ ಸಂಖ್ಯೆ)",
      senderHi: "+91 89721 34992 (निजी नंबर)",
      message: "Dear consumer, your electricity power will be disconnected tonight at 9:30 PM from the power house because your previous month bill was not updated. Please immediately contact our officer at 8972134992 or update via bit.ly/bescom-pay",
      messageKn: "ಆತ್ಮೀಯ ಗ್ರಾಹಕರೇ, ಹಿಂದಿನ ತಿಂಗಳ ಬಿಲ್ ಅಪ್‌ಡೇಟ್ ಆಗದ ಕಾರಣ ರಾತ್ರಿ 9:30 ಕ್ಕೆ ವಿದ್ಯುತ್ ಕಡಿತಗೊಳ್ಳಲಿದೆ. ತಕ್ಷಣ 8972134992 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ bit.ly/bescom-pay ಮೂಲಕ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ.",
      messageHi: "प्रिय उपभोक्ता, पिछले महीने का बिल अपडेट न होने के कारण आज रात 9:30 बजे बिजली काट दी जाएगी। तुरंत 8972134992 पर संपर्क करें या bit.ly/bescom-pay से अपडेट करें।",
      explanation: "Electricity boards never send disconnection notices from personal 10-digit phone numbers with bit.ly links.",
      explanationKn: "ವಿದ್ಯುತ್ ಇಲಾಖೆಗಳು ಎಂದಿಗೂ ವೈಯಕ್ತಿಕ 10-ಅಂಕಿಯ ನಂಬರ್‌ಗಳಿಂದ bit.ly ಲಿಂಕ್‌ಗಳೊಂದಿಗೆ ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸುವುದಿಲ್ಲ.",
      explanationHi: "बिजली बोर्ड कभी भी निजी 10 अंकों के नंबर से bit.ly लिंक वाले संदेश नहीं भेजते।"
    }
  },
  {
    id: "fake-customer-care",
    title: "4. Fake Customer Care Numbers",
    titleKn: "೪. ನಕಲಿ ಕಸ್ಟಮರ್ ಕೇರ್ ನಂಬರ್‌ಗಳು",
    titleHi: "४. फर्जी कस्टमर केयर नंबर",
    category: "Impersonation",
    categoryKn: "ನಕಲಿ ಗುರುತು ವಂಚನೆ",
    categoryHi: "पहचान की नकल",
    targetAudience: "seniors",
    icon: "Headphones",
    severity: "high",
    shortDesc: "Scammers upload fake toll-free contact numbers on Google Maps and search results to impersonate banks, airlines, or refund desks.",
    shortDescKn: "ಗೂಗಲ್ ಸರ್ಚ್‌ನಲ್ಲಿ ನಕಲಿ ಟೋಲ್‌ಫ್ರೀ ನಂಬರ್ ಹಾಕಿ ಬ್ಯಾಂಕ್ ಅಥವಾ ಕೊರಿಯರ್ ಹೆಲ್ಪ್‌ಲೈನ್ ಹೆಸರಿನಲ್ಲಿ ಜನರನ್ನು ವಂಚಿಸುವುದು.",
    shortDescHi: "गूगल सर्च और मैप्स पर फर्जी हेल्पलाइन नंबर डालकर ग्राहकों को ठगना।",
    howItWorks: [
      "A user searches 'Swiggy refund customer care number' or 'SBI branch helpline' on Google.",
      "Scammers manipulate search results with their own mobile numbers disguised as customer care.",
      "When the user calls, the 'representative' speaks politely, claims they will process an immediate refund.",
      "They instruct the victim to install a refund app or transfer a token ₹10 amount through UPI to verify account."
    ],
    howItWorksKn: [
      "ಜನರು ಗೂಗಲ್‌ನಲ್ಲಿ ಬ್ಯಾಂಕ್ ಅಥವಾ ಆನ್‌ಲೈನ್ ಕಂಪನಿಗಳ ಸಹಾಯವಾಣಿ ಹುಡುಕುತ್ತಾರೆ.",
      "ಅಲ್ಲಿ ವಂಚಕರು ಅಪ್‌ಲೋಡ್ ಮಾಡಿರುವ ನಕಲಿ ಮೊಬೈಲ್ ನಂಬರ್‌ಗಳು ಕಾಣಿಸುತ್ತವೆ.",
      "ಕರೆ ಮಾಡಿದಾಗ ಹಣ ವಾಪಸ್ ಕೊಡುತ್ತೇವೆ ಎಂದು ನಂಬಿಸಿ ಆಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿಸುತ್ತಾರೆ ಅಥವಾ ಟೋಕನ್ ಹಣ ಕಳುಹಿಸಲು ಹೇಳುತ್ತಾರೆ."
    ],
    howItWorksHi: [
      "गूगल पर खोजे गए नंबर अक्सर जालसाजों द्वारा एडिट किए हुए होते हैं।",
      "फोन करने पर रिफंड के नाम पर पिन डलवाकर या ऐप डाउनलोड कराकर पैसे ठग लेते हैं।"
    ],
    warningSigns: [
      "Customer care number listed as a regular 10-digit personal mobile number (+91 9xxx...).",
      "Agent asking you to download an app (AnyDesk, RustDesk) to assist you.",
      "Agent asking you to send ₹1 or ₹10 to initiate refund."
    ],
    warningSignsKn: [
      "ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಯು ಸಾಮಾನ್ಯ ೧೦-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಾಗಿರುವುದು.",
      "ಹಣ ವಾಪಸ್ ಕೊಡಲು ಆಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಹೇಳುವುದು.",
      "ಪರಿಶೀಲನೆಗಾಗಿ ೧ ಅಥವಾ ೧೦ ರೂಪಾಯಿ ಕಳುಹಿಸಲು ಹೇಳುವುದು."
    ],
    warningSignsHi: [
      "कस्टमर केयर का 10 अंकों का व्यक्तिगत मोबाइल नंबर होना।",
      "रिफंड के लिए कोई ऐप डाउनलोड करने का दबाव।"
    ],
    preventionTips: [
      "Never trust phone numbers found on random Google search summaries or Google Maps reviews.",
      "Always find support numbers inside the official app or on your physical debit card reverse.",
      "Real customer service never asks you to install remote sharing tools."
    ],
    preventionTipsKn: [
      "ಗೂಗಲ್ ಸರ್ಚ್‌ನಲ್ಲಿ ಸಿಗುವ ಯಾವುದೇ ನಂಬರ್ ಅನ್ನು ಕಣ್ಮುಚ್ಚಿ ನಂಬಬೇಡಿ.",
      "ನಿಮ್ಮ ಎಟಿಎಂ ಕಾರ್ಡ್ ಹಿಂಭಾಗದಲ್ಲಿರುವ ನಂಬರ್‌ಗೆ ಅಥವಾ ಆಪ್‌ನಲ್ಲಿರುವ ಹೆಲ್ಪ್‌ಡೆಸ್ಕ್‌ಗೆ ಮಾತ್ರ ಕರೆ ಮಾಡಿ.",
      "ಸ್ಕ್ರೀನ್ ಶೇರ್ ಆಪ್‌ಗಳನ್ನು ಹಾಕಿಕೊಳ್ಳಬೇಡಿ."
    ],
    preventionTipsHi: [
      "गूगल सर्च के नंबरों पर भरोसा न करें।",
      "सीधे आधिकारिक ऐप या डेबिट कार्ड के पीछे दिए गए नंबर पर संपर्क करें।"
    ],
    realExample: {
      sender: "Google Search Result: 'Flipkart 24x7 Helpline'",
      senderKn: "ಗೂಗಲ್ ಸರ್ಚ್ ಫಲಿತಾಂಶ: 'Flipkart 24x7 ಹೆಲ್ಪ್‌ಲೈನ್'",
      senderHi: "गूगल सर्च परिणाम: 'Flipkart 24x7 हेल्पलाइन'",
      message: "Call 09123456789 for instant product return refund within 5 minutes.",
      messageKn: "5 ನಿಮಿಷಗಳಲ್ಲಿ ತಕ್ಷಣ ರಿಫಂಡ್ ಪಡೆಯಲು 09123456789 ಗೆ ಕರೆ ಮಾಡಿ.",
      messageHi: "5 मिनट के भीतर तुरंत रिफंड के लिए 09123456789 पर कॉल करें।",
      explanation: "Legitimate enterprise portals provide in-app chat support and toll-free 1800 numbers, not personal cell phones.",
      explanationKn: "ಅಧಿಕೃತ ಕಂಪನಿಗಳು ಆಪ್ ಒಳಗಿನ ಚಾಟ್ ಮತ್ತು 1800 ಟೋಲ್-ಫ್ರೀ ಸಂಖ್ಯೆಗಳನ್ನು ನೀಡುತ್ತವೆ, ವೈಯಕ್ತಿಕ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗಳನ್ನಲ್ಲ.",
      explanationHi: "असली कंपनियां ऐप के अंदर चैट सहायता और 1800 टोल-फ्री नंबर देती हैं, निजी मोबाइल नंबर नहीं।"
    }
  },
  {
    id: "fake-job-offers",
    title: "5. Fake Job Offers & Work-From-Home Scams",
    titleKn: "೫. ನಕಲಿ ಉದ್ಯೋಗ ಮತ್ತು ವರ್ಕ್-ಫ್ರಂ-ಹೋಮ್ ವಂಚನೆ",
    titleHi: "५. फर्जी नौकरी और वर्क फ्रॉम होम घोटाला",
    category: "Employment & Students",
    categoryKn: "ಉದ್ಯೋಗ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿಗಳು",
    categoryHi: "रोजगार और छात्र",
    targetAudience: "students",
    icon: "Briefcase",
    severity: "high",
    shortDesc: "Targeting students and youth with lucrative part-time offers like 'Earn ₹3,000/day by liking YouTube videos', followed by fee extortion.",
    shortDescKn: "ಯೂಟ್ಯೂಬ್ ಲೈಕ್ ಮಾಡಿ ದಿನಕ್ಕೆ ₹೩,೦೦೦ ಗಳಿಸಿ ಎಂದು ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ನಂಬಿಸಿ ನೋಂದಣಿ ಶುಲ್ಕದ ಹೆಸರಿನಲ್ಲಿ ಹಣ ವಂಚಿಸುವುದು.",
    shortDescHi: "यूट्यूब वीडियो लाइक करके या रेटिंग देकर घर बैठे ₹3000 कमाने का झांसा देकर युवाओं से पैसे ऐंठना।",
    howItWorks: [
      "Student receives a WhatsApp / Telegram message offering easy part-time work (e.g. Google review rating, Hotel liking).",
      "Initial tasks pay small real amounts (₹150 - ₹300) to build trust.",
      "Victim is then added to a VIP Telegram group and prompted to deposit ₹5,000 to unlock 'prepaid tasks' yielding 40% returns.",
      "Once large sums (₹50,000+) are deposited, withdrawals are blocked citing 'tax fees' or 'system errors'."
    ],
    howItWorksKn: [
      "ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಾಟ್ಸಾಪ್ ಅಥವಾ ಟೆಲಿಗ್ರಾಮ್‌ನಲ್ಲಿ ಸುಲಭ ಕೆಲಸದ ಸಂದೇಶ ಬರುತ್ತದೆ.",
      "ಮೊದಲು ನಂಬಿಕೆ ಗಳಿಸಲು ೧೦೦-೨೦೦ ರೂಪಾಯಿ ನಿಜವಾಗಿ ಖಾತೆಗೆ ಹಾಕುತ್ತಾರೆ.",
      "ನಂತರ ಹೆಚ್ಚು ಹಣ ಗಳಿಸಲು 'ಪ್ರೀಪೇಯ್ಡ್ ಟಾಸ್ಕ್' ಎಂದು ಸಾವಿರಾರು ರೂಪಾಯಿ ಹೂಡಿಕೆ ಮಾಡಲು ಹೇಳುತ್ತಾರೆ.",
      "ಒಮ್ಮೆ ದೊಡ್ಡ ಮೊತ್ತ ಹಾಕಿದ ನಂತರ ಹಣ ವಿತ್‌ಡ್ರಾ ಮಾಡಲು ಸಾಧ್ಯವಾಗದೆ ವಂಚನೆ ಮಾಡುತ್ತಾರೆ."
    ],
    howItWorksHi: [
      "शुरुआत में विश्वास जीतने के लिए 100-200 रुपये का वास्तविक भुगतान करते हैं।",
      "फिर बड़े मुनाफे के नाम पर 10,000 से 50,000 रुपये जमा करवाकर संपर्क तोड़ लेते हैं।"
    ],
    warningSigns: [
      "No interview, no formal offer letter, recruiter communicating only on WhatsApp or Telegram.",
      "Demands payment for 'Registration', 'Laptop kit', or 'Security Deposit'.",
      "Unrealistic earnings (₹2,000 - ₹5,000 per day for 10 minutes of trivial clicking)."
    ],
    warningSignsKn: [
      "ಯಾವುದೇ ಸಂದರ್ಶನವಿಲ್ಲದೆ ಕೇವಲ ವಾಟ್ಸಾಪ್/ಟೆಲಿಗ್ರಾಮ್‌ನಲ್ಲಿ ಮಾತನಾಡುವುದು.",
      "ಕೆಲಸ ಕೊಡುವ ಮುನ್ನ ರಿಜಿಸ್ಟ್ರೇಷನ್ ಅಥವಾ ಸೆಕ್ಯುರಿಟಿ ಡೆಪಾಸಿಟ್ ಹಣ ಕೇಳುವುದು.",
      "ಕಡಿಮೆ ಸಮಯದಲ್ಲಿ ಅತಿಯಾದ ಗಳಿಕೆಯ ಆಮಿಷ."
    ],
    warningSignsHi: [
      "बिना इंटरव्यू केवल टेलीग्राम पर बात करना।",
      "नौकरी देने के लिए पहले पैसे या सुरक्षा राशि मांगना।"
    ],
    preventionTips: [
      "A real company will NEVER ask a job applicant to pay money to get hired.",
      "Verify company credentials on LinkedIn and official corporate careers portals.",
      "Never send money to unlock tasks or commissions."
    ],
    preventionTipsKn: [
      "ಯಾವುದೇ ನಿಜವಾದ ಕಂಪನಿ ಉದ್ಯೋಗ ನೀಡಲು ಹಣ ಕೇಳುವುದಿಲ್ಲ.",
      "ಕಂಪನಿಯ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಲಿಂಕ್ಡ್‌ಇನ್ ಪರಿಶೀಲಿಸಿ.",
      "ಟಾಸ್ಕ್ ಕಂಪ್ಲೀಟ್ ಮಾಡಲು ಹಣ ಡೆಪಾಸಿಟ್ ಮಾಡಬೇಡಿ."
    ],
    preventionTipsHi: [
      "कोई भी असली कंपनी नौकरी देने के बदले पैसे नहीं मांगती।",
      "टास्क पूरे करने के नाम पर कभी पैसे जमा न करें।"
    ],
    realExample: {
      sender: "+1 (845) 234-8891 (WhatsApp Business)",
      senderKn: "+1 (845) 234-8891 (WhatsApp ಬ್ಯುಸಿನೆಸ್)",
      senderHi: "+1 (845) 234-8891 (WhatsApp बिजनेस)",
      message: "Hi! I am HR from Global Marketing. We have flexible part-time jobs for college students. Just like 3 YouTube videos and earn ₹1,800 daily. Contact mentor on Telegram @job_assistant_india to start immediately.",
      messageKn: "ನಮಸ್ಕಾರ! ನಾನು Global Marketing HR. ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಪಾರ್ಟ್-ಟೈಮ್ ಕೆಲಸವಿದೆ. 3 YouTube ವಿಡಿಯೋ ಲೈಕ್ ಮಾಡಿ ದಿನಕ್ಕೆ ₹1,800 ಗಳಿಸಿ. Telegram @job_assistant_india ಸಂಪರ್ಕಿಸಿ.",
      messageHi: "नमस्ते! मैं Global Marketing से HR हूं। छात्रों के लिए पार्ट-टाइम काम है। 3 YouTube वीडियो लाइक करें और रोज ₹1,800 कमाएं। Telegram @job_assistant_india पर संपर्क करें।",
      explanation: "Classic task scam funneling victims into Telegram cryptocurrency or deposit schemes.",
      explanationKn: "ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು Telegram ಡೆಪಾಸಿಟ್ ಯೋಜನೆಗಳಿಗೆ ಸೆಳೆಯುವ ಸಾಮಾನ್ಯ ಟಾಸ್ಕ್ ವಂಚನೆ.",
      explanationHi: "यह पीड़ितों को Telegram क्रिप्टो या जमा योजनाओं में फंसाने वाला सामान्य टास्क घोटाला है।"
    }
  },
  {
    id: "social-media-scams",
    title: "6. Social Media & Impersonation Scams",
    titleKn: "೬. ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ ಮತ್ತು ನಕಲಿ ಖಾತೆ ವಂಚನೆ",
    titleHi: "६. सोशल मीडिया और प्रोफाइल क्लोनिंग फ्रॉड",
    category: "Identity & Social",
    categoryKn: "ಗುರುತು ಮತ್ತು ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮ",
    categoryHi: "पहचान और सोशल मीडिया",
    targetAudience: "everyone",
    icon: "Users",
    severity: "medium",
    shortDesc: "Cloning profile pictures of friends or relatives on Instagram/Facebook to urgently beg for medical or travel money.",
    shortDescKn: "ಫೇಸ್‌ಬುಕ್ ಅಥವಾ ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್‌ನಲ್ಲಿ ಸ್ನೇಹಿತರ ಫೋಟೋ ಬಳಸಿ ನಕಲಿ ಖಾತೆ ಸೃಷ್ಟಿಸಿ ತುರ್ತು ಚಿಕಿತ್ಸೆಯ ನೆಪದಲ್ಲಿ ಹಣ ಬೇಡುವುದು.",
    shortDescHi: "दोस्तों या रिश्तेदारों के नाम से फर्जी सोशल मीडिया अकाउंट बनाकर तुरंत पैसे मांगने का झांसा।",
    howItWorks: [
      "Scammers download photos and friend lists from an unshielded public profile.",
      "Create a duplicate profile with an identical name and send friend requests to the victim's contacts.",
      "Send emergency DMs: 'I am stranded at the hospital / airport, my UPI is blocked, please send ₹15,000 to this GPAY number immediately, I will return tomorrow.'",
      "Friends transfer money believing it is an actual emergency."
    ],
    howItWorksKn: [
      "ಸ್ನೇಹಿತರ ಫೋಟೋಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಅದೇ ಹೆಸರಿನಲ್ಲಿ ನಕಲಿ ಪ್ರೊಫೈಲ್ ಮಾಡುತ್ತಾರೆ.",
      "ಆಸ್ಪತ್ರೆಯಲ್ಲಿದ್ದೇನೆ ಅಥವಾ ಅಪಘಾತವಾಗಿದೆ ಎಂದು ಹೇಳಿ ತುರ್ತಾಗಿ ಹಣ ಕಳುಹಿಸಲು ಮೆಸೇಜ್ ಮಾಡುತ್ತಾರೆ.",
      "ನಿಜವಾದ ಸ್ನೇಹಿತನಿರಬಹುದು ಎಂದು ನಂಬಿ ಜನರು ಹಣ ಕಳುಹಿಸಿ ಮೋಸಹೋಗುತ್ತಾರೆ."
    ],
    howItWorksHi: [
      "फेक प्रोफाइल बनाकर अस्पताल या आपात स्थिति का हवाला देकर तुरंत यूपीआई पर पैसे मांगे जाते हैं।"
    ],
    warningSigns: [
      "Receiving a friend request from someone already in your friend list.",
      "Sudden emotional urgency or panic regarding money transfer.",
      "Refusal to speak on phone voice call or video call."
    ],
    warningSignsKn: [
      "ಈಗಾಗಲೇ ಸ್ನೇಹಿತರಾಗಿರುವವರಿಂದ ಮತ್ತೊಂದು ಫ್ರೆಂಡ್ ರಿಕ್ವೆಸ್ಟ್ ಬರುವುದು.",
      "ತಕ್ಷಣವೇ ಹಣ ಕಳುಹಿಸಿ ಎಂದು ಭಾವನಾತ್ಮಕವಾಗಿ ಒತ್ತಾಯಿಸುವುದು.",
      "ಫೋನ್ ಕರೆ ಅಥವಾ ವಿಡಿಯೋ ಕರೆ ಸ್ವೀಕರಿಸಲು ನಿರಾಕರಿಸುವುದು."
    ],
    warningSignsHi: [
      "पहले से जुड़े दोस्त से दोबारा रिक्वेस्ट आना।",
      "फोन पर बात करने से बचना और सिर्फ चैट पर पैसे मांगना।"
    ],
    preventionTips: [
      "Always call your friend directly on their known phone number before sending a single rupee.",
      "Lock your social media profiles and restrict friend list visibility to 'Only Me' or 'Friends'.",
      "Report fake impersonating accounts to the platform immediately."
    ],
    preventionTipsKn: [
      "ಹಣ ಕಳುಹಿಸುವ ಮುನ್ನ ಆ ಸ್ನೇಹಿತನ ನಿಜವಾದ ಫೋನ್ ನಂಬರ್‌ಗೆ ಕರೆ ಮಾಡಿ ಮಾತನಾಡಿ.",
      "ನಿಮ್ಮ ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ ಪ್ರೊಫೈಲ್ ಲಾಕ್ ಮಾಡಿ ಇಟ್ಟುಕೊಳ್ಳಿ.",
      "ನಕಲಿ ಖಾತೆಯನ್ನು ರಿಪೋರ್ಟ್ ಮಾಡಿ."
    ],
    preventionTipsHi: [
      "पैसे भेजने से पहले हमेशा दोस्त के पुराने नंबर पर सीधा फोन करें।"
    ],
    realExample: {
      sender: "Instagram DM from @raghu_k_official (Duplicate)",
      senderKn: "ನಕಲಿ Instagram DM @raghu_k_official",
      senderHi: "नकली Instagram DM @raghu_k_official",
      message: "Bro urgent help needed, mom admitted in ICU for emergency surgery and my card limit exceeded. Can you GPAY ₹12,000 to hospital pharmacist UPI ID medical99@okaxis? I will repay tomorrow morning 100%.",
      messageKn: "ಬ್ರೋ ತುರ್ತು ಸಹಾಯ ಬೇಕು, ಅಮ್ಮ ICU ನಲ್ಲಿದ್ದಾರೆ, ನನ್ನ ಕಾರ್ಡ್ ಲಿಮಿಟ್ ಮುಗಿದಿದೆ. ದಯವಿಟ್ಟು medical99@okaxis ಗೆ ₹12,000 GPAY ಮಾಡು, ನಾಳೆ ಬೆಳಗ್ಗೆ ವಾಪಸ್ ಕೊಡ್ತೀನಿ.",
      messageHi: "भाई तुरंत मदद चाहिए, मां ICU में हैं और मेरे कार्ड की लिमिट खत्म हो गई है। क्या आप medical99@okaxis पर ₹12,000 GPAY कर सकते हैं? मैं कल सुबह लौटा दूंगा।",
      explanation: "Classic urgency trap using cloned photos and high emotional stress.",
      explanationKn: "ನಕಲಿ ಫೋಟೋ ಮತ್ತು ಭಾವನಾತ್ಮಕ ಒತ್ತಡ ಬಳಸಿ ಹಣ ಕಸಿಯುವ ಸಾಮಾನ್ಯ ತಂತ್ರ.",
      explanationHi: "नकली फोटो और भावनात्मक दबाव का उपयोग करके पैसे ठगने की सामान्य चाल।"
    }
  },
  {
    id: "investment-scams",
    title: "7. Fake Investment & Stock Trading Scams",
    titleKn: "೭. ನಕಲಿ ಹೂಡಿಕೆ ಮತ್ತು ಶೇರು ಮಾರುಕಟ್ಟೆ ವಂಚನೆ",
    titleHi: "७. फर्जी निवेश और शेयर बाजार घोटाला",
    category: "Financial Fraud",
    categoryKn: "ಆರ್ಥಿಕ ವಂಚನೆ",
    categoryHi: "वित्तीय धोखाधड़ी",
    targetAudience: "everyone",
    icon: "TrendingUp",
    severity: "critical",
    shortDesc: "Guaranteed 200% returns in 7 days, secret IPO allocations, or fake cryptocurrency trading platforms.",
    shortDescKn: "ಕಡಿಮೆ ಅವಧಿಯಲ್ಲಿ ದುಪ್ಪಟ್ಟು ಲಾಭದ ಆಸೆ ತೋರಿಸಿ ನಕಲಿ ಟ್ರೇಡಿಂಗ್ ಆಪ್‌ಗಳ ಮೂಲಕ ಹಣ ಲೂಟಿ ಮಾಡುವ ಮೋಸ.",
    shortDescHi: "कम समय में भारी मुनाफे या गारंटीड रिटर्न का लालच देकर फर्जी ऐप में निवेश कराना।",
    howItWorks: [
      "Victims are lured from Instagram ads or added to unauthorized WhatsApp/Telegram stock advisory groups.",
      "Scammers post fake screenshots of astronomical profits made by 'group members'.",
      "Victims are advised to install custom APK trading apps or visit unverified portals.",
      "The app displays artificial skyrocketing profits, encouraging victims to invest life savings.",
      "When the victim attempts to withdraw funds, they demand 30% advance tax fees, then freeze everything."
    ],
    howItWorksKn: [
      "ವಾಟ್ಸಾಪ್ ಅಥವಾ ಟೆಲಿಗ್ರಾಮ್ ಗ್ರೂಪ್‌ಗಳಲ್ಲಿ ಹೂಡಿಕೆ ಮಾಡಿದರೆ ಶೇ.೧೦೦ ರಷ್ಟು ಲಾಭ ಬರುತ್ತದೆ ಎಂದು ನಂಬಿಸುತ್ತಾರೆ.",
      "ನಕಲಿ ಆಪ್‌ಗಳನ್ನು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿಸಿ ಅದರಲ್ಲಿ ನಿಮ್ಮ ಹಣ ದುಪ್ಪಟ್ಟಾಗಿದೆ ಎಂದು ಸುಳ್ಳು ಲೆಕ್ಕ ತೋರಿಸುತ್ತಾರೆ.",
      "ನೀವು ಹಣ ವಾಪಸ್ ಪಡೆಯಲು ಹೋದಾಗ ತೆರಿಗೆ ಕಟ್ಟಬೇಕು ಎಂದು ಮತ್ತಷ್ಟು ಹಣ ಕಸಿದುಕೊಳ್ಳುತ್ತಾರೆ."
    ],
    howItWorksHi: [
      "फर्जी ट्रेडिंग ऐप में नकली मुनाफा दिखाकर ज्यादा से ज्यादा रकम निवेश करवाई जाती है।",
      "पैसे निकालने के नाम पर टैक्स या फीस मांगकर खाता ब्लॉक कर दिया जाता है।"
    ],
    warningSigns: [
      "Promises of 'Guaranteed / Risk-Free Returns' (which is legally illegal under SEBI regulations).",
      "App is downloaded from a WhatsApp link or website, NOT found on the official Google Play Store.",
      "Bank accounts for deposits belong to unrelated individuals or shell companies, not SEBI-registered brokers."
    ],
    warningSignsKn: [
      "ಖಚಿತ ಲಾಭ (ಗ್ಯಾರಂಟಿಡ್ ರಿಟರ್ನ್ಸ್) ಎಂದು ಆಸೆ ತೋರಿಸುವುದು.",
      "ಪ್ಲೇ ಸ್ಟೋರ್‌ನಲ್ಲಿ ಇಲ್ಲದ ಆಪ್‌ಗಳನ್ನು ವಾಟ್ಸಾಪ್ ಲಿಂಕ್ ಮೂಲಕ ಹಾಕಿಸಿಕೊಳ್ಳುವುದು.",
      "ವೈಯಕ್ತಿಕ ಖಾತೆಗಳಿಗೆ ಹಣ ವರ್ಗಾಯಿಸಲು ಹೇಳುವುದು."
    ],
    warningSignsHi: [
      "गारंटीड मुनाफे का दावा।",
      "प्ले स्टोर के बाहर से अनजान ऐप इंस्टॉल करवाना।"
    ],
    preventionTips: [
      "Trade only through SEBI-registered brokers (e.g. Zerodha, Groww, AngelOne, ICICI Direct).",
      "No legitimate investment offers guaranteed 10% daily or 50% monthly returns.",
      "Never transfer funds to personal savings accounts for stock trading."
    ],
    preventionTipsKn: [
      "ಸೆಬಿ (SEBI) ನೋಂದಾಯಿತ ಬ್ರೋಕರ್‌ಗಳ ಮೂಲಕ ಮಾತ್ರ ಹೂಡಿಕೆ ಮಾಡಿ.",
      "ಯಾವುದೇ ನಿಜವಾದ ಶೇರು ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಗ್ಯಾರಂಟಿ ಲಾಭ ಸಿಗುವುದಿಲ್ಲ.",
      "ಅಪರಿಚಿತರ ವೈಯಕ್ತಿಕ ಖಾತೆಗಳಿಗೆ ಹಣ ಹಾಕಬೇಡಿ."
    ],
    preventionTipsHi: [
      "केवल सेबी (SEBI) पंजीकृत ब्रोकरों के जरिए ही निवेश करें।"
    ],
    realExample: {
      sender: "WhatsApp Group 'VIP Institutional Stock Club'",
      senderKn: "WhatsApp ಗ್ರೂಪ್ 'VIP ಇನ್‌ಸ್ಟಿಟ್ಯೂಷನಲ್ ಸ್ಟಾಕ್ ಕ್ಲಬ್'",
      senderHi: "WhatsApp ग्रुप 'VIP इंस्टीट्यूशनल स्टॉक क्लब'",
      message: "Our elite algorithmic bot generated 310% profit this week. Institutional quota IPO share allotment open. Deposit ₹25,000 today to earn guaranteed ₹80,000 by Friday. Download app: trade-pro-vip.apk",
      messageKn: "ನಮ್ಮ ಬೋಟ್ ಈ ವಾರ 310% ಲಾಭ ನೀಡಿದೆ. ₹25,000 ಡೆಪಾಸಿಟ್ ಮಾಡಿ ಶುಕ್ರವಾರದೊಳಗೆ ₹80,000 ಖಚಿತ ಲಾಭ ಪಡೆಯಿರಿ. trade-pro-vip.apk ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.",
      messageHi: "हमारे बॉट ने इस हफ्ते 310% मुनाफा दिया है। आज ₹25,000 जमा करें और शुक्रवार तक ₹80,000 गारंटीड कमाएं। ऐप डाउनलोड करें: trade-pro-vip.apk",
      explanation: "Fraudulent unregulated APK app designed to display fake numbers and steal principal funds.",
      explanationKn: "ಸುಳ್ಳು ಲಾಭದ ಅಂಕಿಅಂಶ ತೋರಿಸಿ ಮೂಲ ಹಣವನ್ನು ಕದಿಯಲು ವಿನ್ಯಾಸಗೊಳಿಸಿದ ನಕಲಿ APK ಆಪ್.",
      explanationHi: "यह नकली मुनाफा दिखाकर मूल राशि चुराने के लिए बनाया गया फर्जी APK ऐप है।"
    }
  },
  {
    id: "screen-sharing-scams",
    title: "8. Screen-Sharing App Scams (AnyDesk, TeamViewer)",
    titleKn: "೮. ಸ್ಕ್ರೀನ್ ಶೇರಿಂಗ್ ಆಪ್ ವಂಚನೆ (AnyDesk, TeamViewer)",
    titleHi: "८. स्क्रीन-शेयरिंग ऐप घोटाला (AnyDesk, TeamViewer)",
    category: "Technical Intrusion",
    categoryKn: "ತಾಂತ್ರಿಕ ಅತಿಕ್ರಮಣ",
    categoryHi: "तकनीकी घुसपैठ",
    targetAudience: "seniors",
    icon: "MonitorSmartphone",
    severity: "critical",
    shortDesc: "Tricking users (especially elderly citizens) into installing remote control apps like AnyDesk or QuickSupport to silently view bank screens and SMS.",
    shortDescKn: "ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ತಾಂತ್ರಿಕ ನೆರವಿನ ನೆಪದಲ್ಲಿ AnyDesk ನಂತಹ ಆಪ್‌ಗಳನ್ನು ಹಾಕಿಸಿ ಮೊಬೈಲ್ ಪರದೆಯನ್ನು ವೀಕ್ಷಿಸಿ ಖಾತೆ ಖಾಲಿ ಮಾಡುವ ಜಾಲ.",
    shortDescHi: "बुजुर्गों को तकनीकी मदद के बहाने एनीडेस्क या टीमव्यूअर जैसे ऐप इंस्टॉल कराकर फोन का पूरा कंट्रोल हासिल करना।",
    howItWorks: [
      "Scammer calls claiming: 'Your SIM is expiring / Pension KYC failed / Bank app needs an urgent security patch.'",
      "Claims to guide you live and asks you to install AnyDesk, TeamViewer, or QuickSupport from Play Store.",
      "Asks you to read out the 9-digit remote access code or press 'Allow'.",
      "The fraudster now sees your entire smartphone screen in real time.",
      "They ask you to open your banking app and type your PIN or password, which they record and drain your account."
    ],
    howItWorksKn: [
      "ವಂಚಕರು ಕರೆ ಮಾಡಿ ನಿಮ್ಮ ಸಿಮ್ ಬಂದ್ ಆಗುತ್ತದೆ ಅಥವಾ ಪಿಂಚಣಿ ಕೆವೈಸಿ ಬಾಕಿ ಇದೆ ಎಂದು ಹೆದರಿಸುತ್ತಾರೆ.",
      "ಪ್ಲೇ ಸ್ಟೋರ್‌ನಿಂದ AnyDesk ಅಥವಾ TeamViewer ಆಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಹೇಳುತ್ತಾರೆ.",
      "ಅದರಲ್ಲಿ ಕಾಣುವ ೯-ಅಂಕಿಯ ಕೋಡ್ ಕೇಳಿ ನಿಮ್ಮ ಮೊಬೈಲ್ ಪರದೆಯ ಸಂಪೂರ್ಣ ನಿಯಂತ್ರಣ ಪಡೆಯುತ್ತಾರೆ.",
      "ನೀವು ಬ್ಯಾಂಕಿಂಗ್ ಆಪ್ ತೆರೆದು ಪಾಸ್‌ವರ್ಡ್ ಹಾಕುವಾಗ ಅದನ್ನು ಲೈವ್ ಆಗಿ ನೋಡಿ ಹಣ ಕದಿಯುತ್ತಾರೆ."
    ],
    howItWorksHi: [
      "पेंशन या सिम बंद होने का डर दिखाकर एनीडेस्क ऐप डाउनलोड करवाते हैं।",
      "स्क्रीन पर दिख रहा 9 अंकों का कोड लेकर आपके पूरे फोन का नियंत्रण हासिल कर लेते हैं और पैसे उड़ा लेते हैं।"
    ],
    warningSigns: [
      "Anyone asking you to install AnyDesk, RustDesk, TeamViewer, or QuickSupport for 'banking help'.",
      "Asking you to share a 9-digit code or tap 'Grant Permission / Start Now'.",
      "Asking you to open banking apps while remaining on the call."
    ],
    warningSignsKn: [
      "ಬ್ಯಾಂಕ್ ಸಹಾಯದ ಹೆಸರಿನಲ್ಲಿ AnyDesk ಅಥವಾ QuickSupport ಹಾಕಲು ಹೇಳುವುದು.",
      "೯-ಅಂಕಿಯ ಕೋಡ್ ಹಂಚಿಕೊಳ್ಳಲು ಅಥವಾ 'Grant Permission' ಒತ್ತಲು ಹೇಳುವುದು.",
      "ಕರೆ ಚಾಲನೆಯಲ್ಲಿರುವಾಗಲೇ ಬ್ಯಾಂಕಿಂಗ್ ಆಪ್ ಓಪನ್ ಮಾಡಲು ಹೇಳುವುದು."
    ],
    warningSignsHi: [
      "बैंक कर्मचारी बनकर कोई भी रिमोट स्क्रीन ऐप डाउनलोड करने को कहे।",
      "कॉल के दौरान बैंकिंग ऐप खोलने का दबाव।"
    ],
    preventionTips: [
      "NEVER install screen sharing apps at the instruction of an unknown caller.",
      "If you installed it, immediately turn off Wi-Fi / Mobile Data and uninstall the app.",
      "No bank in India ever uses remote screen sharing to solve customer issues."
    ],
    preventionTipsKn: [
      "ಅಪರಿಚಿತರ ಮಾತನ್ನು ಕೇಳಿ ಸ್ಕ್ರೀನ್ ಶೇರಿಂಗ್ ಆಪ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.",
      "ಅಕಸ್ಮಾತ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿದ್ದರೆ, ಮೊದಲು ಇಂಟರ್ನೆಟ್ ಆಫ್ ಮಾಡಿ ಆಪ್ ಡಿಲೀಟ್ ಮಾಡಿ.",
      "ಯಾವ ಬ್ಯಾಂಕೂ ಸ್ಕ್ರೀನ್ ಶೇರ್ ಮೂಲಕ ಸಮಸ್ಯೆ ಪರಿಹರಿಸುವುದಿಲ್ಲ."
    ],
    preventionTipsHi: [
      "अज्ञात फोन कॉल पर कोई भी रिमोट स्क्रीन ऐप कभी डाउनलोड न करें।",
      "तुरंत इंटरनेट बंद करें और ऐप को अनइंस्टॉल करें।"
    ],
    realExample: {
      sender: "Caller posing as Jio Telecom Executive",
      senderKn: "Jio ಟೆಲಿಕಾಂ ಅಧಿಕಾರಿಯಂತೆ ಕರೆ ಮಾಡಿದ ವ್ಯಕ್ತಿ",
      senderHi: "Jio टेलीकॉम अधिकारी बनकर कॉल करने वाला",
      message: "Madam, your 5G SIM card KYC verification is pending. Please download AnyDesk from Google Play Store and give me the 9-digit connection ID so our engineering team can calibrate your signal.",
      messageKn: "ಮೇಡಂ, ನಿಮ್ಮ 5G ಸಿಮ್ KYC ಬಾಕಿ ಇದೆ. Play Store ನಿಂದ AnyDesk ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ 9-ಅಂಕಿಯ ಕನೆಕ್ಷನ್ ID ಕೊಡಿ, ನಮ್ಮ ತಂಡ ಸಿಗ್ನಲ್ ಸರಿಪಡಿಸುತ್ತದೆ.",
      messageHi: "मैडम, आपके 5G सिम की KYC लंबित है। Play Store से AnyDesk डाउनलोड करके 9 अंकों का कनेक्शन ID दें ताकि हमारी टीम सिग्नल ठीक कर सके।",
      explanation: "Once connected, the fraudster views OTP SMS alerts and types credentials remotely.",
      explanationKn: "ಸಂಪರ್ಕಗೊಂಡ ನಂತರ, ವಂಚಕರು OTP SMS ಗಳನ್ನು ನೋಡಬಹುದು ಮತ್ತು ದೂರದಿಂದಲೇ ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಬಹುದು.",
      explanationHi: "कनेक्ट होने के बाद, जालसाज OTP SMS देख सकता है और दूर से लॉगिन जानकारी का उपयोग कर सकता है।"
    }
  }
];
