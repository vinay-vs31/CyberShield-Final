import { QuizQuestion } from '../types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "You want to sell an old bicycle on OLX. A buyer says: 'I will pay you ₹5,000 right now. Scan this QR code and enter your UPI PIN to receive the money.' What should you do?",
    questionKn: "ನೀವು ಹಳೆಯ ಸೈಕಲ್ ಮಾರಾಟ ಮಾಡುತ್ತಿದ್ದೀರಿ. ಖರೀದಿದಾರ 'ನಾನು ಈಗಲೇ ₹೫,೦೦೦ ಕಳುಹಿಸುತ್ತೇನೆ. ಈ ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಯುಪಿಐ ಪಿನ್ ಹಾಕಿ' ಎನ್ನುತ್ತಾನೆ. ನೀವು ಏನು ಮಾಡಬೇಕು?",
    questionHi: "आप पुराना सामान बेच रहे हैं। खरीदार कहता है 'पैसे लेने के लिए यह क्यूआर कोड स्कैन करके यूपीआई पिन डालें।' आपको क्या करना चाहिए?",
    scenario: "Selling an item on marketplace",
    options: [
      {
        id: "a",
        text: "Scan immediately and enter UPI PIN to receive the amount.",
        textKn: "ತಕ್ಷಣ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಯುಪಿಐ ಪಿನ್ ಹಾಕಿ ಹಣ ಸ್ವೀಕರಿಸುವುದು.",
        textHi: "तुरंत स्कैन करके यूपीआई पिन डालें ताकि पैसे आ जाएं।",
        isCorrect: false
      },
      {
        id: "b",
        text: "STOP! Entering a UPI PIN always deducts money from your account. Never scan or enter PIN to receive money.",
        textKn: "ನಿಲ್ಲಿಸಿ! ಯುಪಿಐ ಪಿನ್ ಹಾಕಿದರೆ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತವಾಗುತ್ತದೆ. ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ ಪಿನ್ ಹಾಕಬಾರದು.",
        textHi: "रुकें! यूपीआई पिन डालने से हमेशा आपके खाते से पैसे कटते हैं। पैसे लेने के लिए कभी पिन नहीं डालना होता।",
        isCorrect: true
      },
      {
        id: "c",
        text: "Enter half the PIN to test if it works.",
        textKn: "ಪರೀಕ್ಷಿಸಲು ಅರ್ಧ ಪಿನ್ ಹಾಕುವುದು.",
        textHi: "जांचने के लिए आधा पिन डालना।",
        isCorrect: false
      },
      {
        id: "d",
        text: "Ask him to send the QR code on email instead.",
        textKn: "ಇಮೇಲ್‌ನಲ್ಲಿ ಕ್ಯೂಆರ್ ಕೋಡ್ ಕಳುಹಿಸಲು ಹೇಳುವುದು.",
        textHi: "ईमेल पर कोड मंगवाना।",
        isCorrect: false
      }
    ],
    explanation: "Golden UPI Rule: You NEVER need to enter a UPI PIN or scan a QR code to receive money. PIN is required strictly for sending money.",
    explanationKn: "ಚಿನ್ನದ ನಿಯಮ: ಹಣ ಪಡೆಯಲು ಯುಪಿಐ ಪಿನ್ ಅಥವಾ ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡುವ ಅಗತ್ಯವೇ ಇರುವುದಿಲ್ಲ. ಪಿನ್ ಕೇವಲ ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ.",
    explanationHi: "स्वर्ण नियम: पैसे प्राप्त करने के लिए कभी भी यूपीआई पिन डालने या क्यूआर स्कैन करने की आवश्यकता नहीं होती।",
    category: "UPI / QR Safety",
    categoryKn: "ಯುಪಿಐ / ಕ್ಯೂಆರ್ ಸುರಕ್ಷತೆ",
    categoryHi: "यूपीआई / क्यूआर सुरक्षा"
  },
  {
    id: 2,
    question: "A caller claims: 'I am calling from SBI Head Office. Your ATM card is expiring tonight. Please read out the 6-digit OTP sent to your phone to renew it.' What is the safest action?",
    questionKn: "ಕರೆ ಮಾಡಿದ ವ್ಯಕ್ತಿಯು 'ನಾನು ಎಸ್ಬಿಐ ಪ್ರಧಾನ ಕಚೇರಿಯಿಂದ ಕರೆ ಮಾಡುತ್ತಿದ್ದೇನೆ, ನಿಮ್ಮ ಎಟಿಎಂ ಕಾರ್ಡ್ ಇಂದೇ ಬಂದ್ ಆಗುತ್ತದೆ, ನವೀಕರಿಸಲು ಒಟಿಪಿ ಹೇಳಿ' ಎನ್ನುತ್ತಾನೆ. ನೀವು ಏನು ಮಾಡಬೇಕು?",
    questionHi: "फोन करने वाला कहता है कि वह बैंक से है और एटीएम रिन्यू करने के लिए मोबाइल पर आया 6 अंकों का ओटीपी बताएं। सही कदम क्या है?",
    scenario: "Urgent call from alleged bank manager",
    options: [
      {
        id: "a",
        text: "Share the OTP since it is from the official bank head office.",
        textKn: "ಅಧಿಕೃತ ಮುಖ್ಯ ಕಚೇರಿಯಿಂದ ಕರೆ ಬಂದಿರುವುದರಿಂದ ಒಟಿಪಿ ಹೇಳುವುದು.",
        textHi: "ओटीपी बता देना क्योंकि वह बैंक का अधिकारी है।",
        isCorrect: false
      },
      {
        id: "b",
        text: "Tell him 5 digits instead of 6.",
        textKn: "೬ ರ ಬದಲಿಗೆ ೫ ಅಂಕಿಗಳನ್ನು ಹೇಳುವುದು.",
        textHi: "गलत अंक बताना।",
        isCorrect: false
      },
      {
        id: "c",
        text: "Disconnect the call immediately. Real banks never ask for OTPs or passwords over the phone.",
        textKn: "ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ! ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಎಂದಿಗೂ ಫೋನ್‌ನಲ್ಲಿ ಒಟಿಪಿ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಕೇಳುವುದಿಲ್ಲ.",
        textHi: "तुरंत फोन काट दें। असली बैंक कभी भी फोन पर ओटीपी या पासवर्ड नहीं मांगते।",
        isCorrect: true
      },
      {
        id: "d",
        text: "Transfer all money to another friend first.",
        textKn: "ಮೊದಲು ಹಣವನ್ನು ಸ್ನೇಹಿತನಿಗೆ ವರ್ಗಾಯಿಸುವುದು.",
        textHi: "सारे पैसे किसी दोस्त को ट्रांसफर करना।",
        isCorrect: false
      }
    ],
    explanation: "Banks and financial institutions explicitly state that their personnel will NEVER ask for an OTP or PIN under any circumstances.",
    explanationKn: "ಯಾವುದೇ ಬ್ಯಾಂಕ್ ಸಿಬ್ಬಂದಿ ನಿಮ್ಮ ಒಟಿಪಿ ಅಥವಾ ಗೌಪ್ಯ ಪಿನ್ ಕೇಳುವ ಹಕ್ಕು ಹೊಂದಿರುವುದಿಲ್ಲ.",
    explanationHi: "बैंक के कर्मचारी कभी भी किसी भी परिस्थिति में ओटीपी नहीं मांगते।",
    category: "OTP Safety",
    categoryKn: "ಒಟಿಪಿ ಸುರಕ್ಷತೆ",
    categoryHi: "ओटीपी सुरक्षा"
  },
  {
    id: 3,
    question: "You receive an SMS from '+91 97412 88123': 'Dear Consumer, your electricity bill is unpaid. Power will be disconnected tonight at 9:30 PM. Call this number or click bit.ly/power-pay'. What should you check first?",
    questionKn: "ಒಂದು ಸಾಮಾನ್ಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಿಂದ 'ನಿಮ್ಮ ಕರೆಂಟ್ ಬಿಲ್ ಪಾವತಿಯಾಗಿಲ್ಲ, ರಾತ್ರಿ ೯:೩೦ ಕ್ಕೆ ಕರೆಂಟ್ ಕಟ್ ಆಗಲಿದೆ, ತಕ್ಷಣ bit.ly/power-pay ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ' ಎಂದು ಬಂದರೆ ಮೊದಲು ಏನು ಪರಿಶೀಲಿಸಬೇಕು?",
    questionHi: "अज्ञात नंबर से बिजली कटने और bit.ly लिंक पर बिल भरने का संदेश आए तो सबसे पहले क्या देखना चाहिए?",
    scenario: "Electricity disconnection warning SMS",
    options: [
      {
        id: "a",
        text: "Click the bit.ly link quickly before power goes out.",
        textKn: "ಕರೆಂಟ್ ಹೋಗುವ ಮುನ್ನ ಬೇಗ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡುವುದು.",
        textHi: "बिजली जाने से पहले जल्दी से लिंक खोलना।",
        isCorrect: false
      },
      {
        id: "b",
        text: "Notice that official electricity boards send SMS with registered Sender IDs (like VM-BESCOM), not 10-digit personal mobile numbers or shortened bit.ly links.",
        textKn: "ಗಮನಿಸಿ: ಅಧಿಕೃತ ಇಲಾಖೆಗಳು ಕಂಪನಿ ಹೆಸರಿನ (ಉದಾ: VM-BESCOM) ಹೆಡರ್‌ನಿಂದ ಮೆಸೇಜ್ ಕಳುಹಿಸುತ್ತವೆ, ಸಾಮಾನ್ಯ ಮೊಬೈಲ್ ನಂಬರ್ ಅಥವಾ bit.ly ಲಿಂಕ್ ಕಳುಹಿಸುವುದಿಲ್ಲ.",
        textHi: "ध्यान दें कि आधिकारिक बोर्ड कंपनी आईडी से मैसेज भेजते हैं, 10 अंकों के निजी मोबाइल नंबर या bit.ly लिंक से नहीं।",
        isCorrect: true
      },
      {
        id: "c",
        text: "Call the number and pay ₹1,000 as advance.",
        textKn: "ಆ ನಂಬರ್‌ಗೆ ಕರೆ ಮಾಡಿ ₹೧,೦೦೦ ಮುಂಗಡ ನೀಡುವುದು.",
        textHi: "नंबर पर फोन करके पैसे भेज देना।",
        isCorrect: false
      },
      {
        id: "d",
        text: "Forward the SMS to all family WhatsApp groups.",
        textKn: "ಎಲ್ಲಾ ಫ್ಯಾಮಿಲಿ ಗ್ರೂಪ್‌ಗಳಿಗೆ ಫಾರ್ವರ್ಡ್ ಮಾಡುವುದು.",
        textHi: "सभी दोस्तों को फॉरवर्ड करना।",
        isCorrect: false
      }
    ],
    explanation: "This is a massive nationwide phishing scam. Real electricity utility alerts always come from verified government sender IDs and bills should be verified on their official app.",
    explanationKn: "ಇದು ವ್ಯಾಪಕವಾಗಿ ನಡೆಯುತ್ತಿರುವ ನಕಲಿ ವಿದ್ಯುತ್ ಬಿಲ್ ದಂಧೆ. ಅಧಿಕೃತ ಆಪ್‌ನಲ್ಲಿ ಮಾತ್ರ ಬಿಲ್ ಪಾವತಿ ಪರಿಶೀಲಿಸಿ.",
    explanationHi: "यह एक फर्जी संदेश है। हमेशा आधिकारिक बिजली ऐप या बिल रसीद से ही जांच करें।",
    category: "Phishing SMS",
    categoryKn: "ಫಿಶಿಂಗ್ ಎಸ್ಎಂಎಸ್",
    categoryHi: "फ़िशिंग एसएमएस"
  },
  {
    id: 4,
    question: "A student receives a Telegram message: 'Earn ₹3,000 daily from your hostel room by rating movies. To activate your account, deposit ₹500 registration fee.' Is this a legitimate job?",
    questionKn: "ವಿದ್ಯಾರ್ಥಿಗೆ ಟೆಲಿಗ್ರಾಮ್‌ನಲ್ಲಿ 'ಮೂವಿ ರೇಟಿಂಗ್ ಮಾಡಿ ದಿನಕ್ಕೆ ₹೩,೦೦೦ ಗಳಿಸಿ, ಖಾತೆ ಸಕ್ರಿಯಗೊಳಿಸಲು ₹೫೦೦ ರಿಜಿಸ್ಟ್ರೇಷನ್ ಶುಲ್ಕ ಕಟ್ಟಿ' ಎಂದು ಬಂದರೆ ಅದು ನಿಜವಾದ ಕೆಲಸವೇ?",
    questionHi: "टेलीग्राम पर मैसेज आता है कि घर बैठे फिल्में रेट करके रोज ₹3,000 कमाएं, पहले ₹500 रजिस्ट्रेशन फीस दें। क्या यह असली नौकरी है?",
    scenario: "Work-From-Home Task Offer for Students",
    options: [
      {
        id: "a",
        text: "Yes, all modern companies charge registration fees.",
        textKn: "ಹೌದು, ಇಂದಿನ ಎಲ್ಲಾ ಕಂಪನಿಗಳೂ ರಿಜಿಸ್ಟ್ರೇಷನ್ ಶುಲ್ಕ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ.",
        textHi: "हां, सभी कंपनियां फीस लेती हैं।",
        isCorrect: false
      },
      {
        id: "b",
        text: "No! Legitimate employers NEVER charge money to hire you. This is a classic prepaid task scam.",
        textKn: "ಖಂಡಿತ ಇಲ್ಲ! ಯಾವುದೇ ನಿಜವಾದ ಕಂಪನಿ ಉದ್ಯೋಗ ನೀಡಲು ಹಣ ಕೇಳುವುದಿಲ್ಲ. ಇದು ಪ್ರೀಪೇಯ್ಡ್ ಟಾಸ್ಕ್ ವಂಚನೆ.",
        textHi: "बिल्कुल नहीं! कोई भी असली कंपनी नौकरी देने के लिए पैसे नहीं मांगती। यह प्री-पेड टास्क घोटाला है।",
        isCorrect: true
      },
      {
        id: "c",
        text: "Yes, because ₹500 is very small compared to ₹3,000 daily return.",
        textKn: "ಹೌದು, ದಿನಕ್ಕೆ ₹೩,೦೦೦ ಬರುವುದರಿಂದ ₹೫೦೦ ಕೊಡುವುದು ತಪ್ಪಲ್ಲ.",
        textHi: "हां, क्योंकि ₹500 छोटी रकम है।",
        isCorrect: false
      },
      {
        id: "d",
        text: "Pay from a credit card so it is safe.",
        textKn: "ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಮೂಲಕ ಪಾವತಿಸುವುದು.",
        textHi: "क्रेडिट कार्ड से पेमेंट करना।",
        isCorrect: false
      }
    ],
    explanation: "Rule of Thumb: If you have to pay money to get a job, it is NOT a job — it is a scam. Thousands of students lose their semester pocket money to this trick.",
    explanationKn: "ಚಿನ್ನದ ನಿಯಮ: ಕೆಲಸ ಪಡೆಯಲು ನೀವು ಹಣ ಕೊಡಬೇಕೆಂದರೆ ಅದು ಕೆಲಸವಲ್ಲ, ಮೋಸದ ಬಲೆ!",
    explanationHi: "याद रखें: यदि नौकरी पाने के लिए आपको पैसे देने पड़ें, तो वह नौकरी नहीं बल्कि एक घोटाला है।",
    category: "Student Job Scams",
    categoryKn: "ವಿದ್ಯಾರ್ಥಿ ಉದ್ಯೋಗ ವಂಚನೆ",
    categoryHi: "छात्र नौकरी घोटाले"
  },
  {
    id: 5,
    question: "You need customer support for an online shopping order. Where should you look for the phone number?",
    questionKn: "ನಿಮಗೆ ಆನ್‌ಲೈನ್ ಶಾಪಿಂಗ್ ಕಂಪನಿಯ ಗ್ರಾಹಕ ಸಹಾಯವಾಣಿ ಬೇಕಾಗಿದೆ. ನೀವು ನಂಬರ್ ಅನ್ನು ಎಲ್ಲಿ ಹುಡುಕಬೇಕು?",
    questionHi: "ऑनलाइन शॉपिंग कंपनी का कस्टमर केयर नंबर कहां खोजना चाहिए?",
    scenario: "Searching for customer care helpline",
    options: [
      {
        id: "a",
        text: "Search 'Swiggy refund customer care' on Google and call the first mobile number shown.",
        textKn: "ಗೂಗಲ್‌ನಲ್ಲಿ ಹುಡುಕಿ ಮೊದಲು ಸಿಗುವ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡುವುದು.",
        textHi: "गूगल पर सर्च करके सामने आए पहले 10 अंकों के नंबर पर फोन करना।",
        isCorrect: false
      },
      {
        id: "b",
        text: "Look for user comments on random Facebook posts.",
        textKn: "ಫೇಸ್‌ಬುಕ್ ಕಾಮೆಂಟ್‌ಗಳಲ್ಲಿ ನಂಬರ್ ಹುಡುಕುವುದು.",
        textHi: "फेसबुक कमेंट्स में खोजना।",
        isCorrect: false
      },
      {
        id: "c",
        text: "Inside the official mobile app under 'Help / Support' section, or directly on their verified website domain.",
        textKn: "ಕಂಪನಿಯ ಅಧಿಕೃತ ಮೊಬೈಲ್ ಆಪ್‌ನಲ್ಲಿರುವ 'Help / Support' ವಿಭಾಗದಲ್ಲಿ ಅಥವಾ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ.",
        textHi: "सीधे कंपनी के आधिकारिक ऐप के 'Help / Support' सेक्शन में जाकर या वेरीफाइड वेबसाइट पर।",
        isCorrect: true
      },
      {
        id: "d",
        text: "Call random WhatsApp numbers claiming to be refund managers.",
        textKn: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಿಗುವ ರಿಫಂಡ್ ಮ್ಯಾನೇಜರ್ ನಂಬರ್‌ಗೆ ಕರೆ ಮಾಡುವುದು.",
        textHi: "व्हाट्सएप पर मिले किसी नंबर पर।",
        isCorrect: false
      }
    ],
    explanation: "Scammers upload fake phone numbers to Google Search summaries and Google Maps pins. Always open the app itself to raise support tickets.",
    explanationKn: "ಗೂಗಲ್ ಸರ್ಚ್‌ನಲ್ಲಿ ವಂಚಕರು ನಕಲಿ ನಂಬರ್‌ಗಳನ್ನು ಹಾಕಿರುತ್ತಾರೆ. ಯಾವಾಗಲೂ ಅಧಿಕೃತ ಆಪ್ ಮೂಲಕವೇ ಸಂಪರ್ಕಿಸಿ.",
    explanationHi: "गूगल सर्च के नंबर अक्सर फर्जी होते हैं। हमेशा ऐप के अंदर दिए गए सपोर्ट से ही संपर्क करें।",
    category: "Fake Customer Care",
    categoryKn: "ನಕಲಿ ಕಸ್ಟಮರ್ ಕೇರ್",
    categoryHi: "नकली कस्टमर केयर"
  },
  {
    id: 6,
    question: "A technician on call says: 'Sir, to fix your bank KYC, download AnyDesk or TeamViewer on your phone and share the 9-digit code.' What happens if you do this?",
    questionKn: "ಕರೆ ಮಾಡಿದ ವ್ಯಕ್ತಿಯು 'ನಿಮ್ಮ ಕೆವೈಸಿ ಸರಿಪಡಿಸಲು AnyDesk ಅಥವಾ TeamViewer ಆಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ೯-ಅಂಕಿಯ ಕೋಡ್ ಹೇಳಿ' ಎನ್ನುತ್ತಾನೆ. ಹೀಗೆ ಮಾಡಿದರೆ ಏನಾಗುತ್ತದೆ?",
    questionHi: "कॉलर कहता है कि 'केवाईसी ठीक करने के लिए फोन में एनीडेस्क ऐप डाउनलोड करके 9 अंकों का कोड बताएं।' ऐसा करने से क्या होगा?",
    scenario: "Caller requesting remote desktop / screen sharing app",
    options: [
      {
        id: "a",
        text: "Your phone battery will charge faster.",
        textKn: "ಫೋನ್ ಬ್ಯಾಟರಿ ಬೇಗ ಚಾರ್ಜ್ ಆಗುತ್ತದೆ.",
        textHi: "फोन की बैटरी तेज चार्ज होगी।",
        isCorrect: false
      },
      {
        id: "b",
        text: "The caller gains total remote control of your screen, seeing your bank passwords and OTPs to steal all your money.",
        textKn: "ಆ ವ್ಯಕ್ತಿಗೆ ನಿಮ್ಮ ಮೊಬೈಲ್ ಸ್ಕ್ರೀನ್ ಸಂಪೂರ್ಣವಾಗಿ ಕಾಣಿಸುತ್ತದೆ. ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತು ಒಟಿಪಿ ನೋಡಿ ಎಲ್ಲಾ ಹಣವನ್ನೂ ಕದಿಯುತ್ತಾನೆ.",
        textHi: "कॉलर को आपके फोन की स्क्रीन पूरी तरह दिखने लगेगी, जिससे वह आपके बैंक पासवर्ड और ओटीपी देखकर पैसे निकाल लेगा।",
        isCorrect: true
      },
      {
        id: "c",
        text: "It improves 5G network reception.",
        textKn: "೫ಜಿ ನೆಟ್‌ವರ್ಕ್ ಸ್ಪೀಡ್ ಹೆಚ್ಚುತ್ತದೆ.",
        textHi: "नेटवर्क की स्पीड बढ़ जाएगी।",
        isCorrect: false
      },
      {
        id: "d",
        text: "It is completely harmless if you turn off bluetooth.",
        textKn: "ಬ್ಲೂಟೂತ್ ಆಫ್ ಮಾಡಿದರೆ ಯಾವುದೇ ತೊಂದರೆ ಇಲ್ಲ.",
        textHi: "ब्लूटूथ बंद रखने पर कोई खतरा नहीं है।",
        isCorrect: false
      }
    ],
    explanation: "AnyDesk and TeamViewer are remote desktop tools. Giving remote access to a stranger is equivalent to handing them your unlocked phone and wallet.",
    explanationKn: "AnyDesk ಅಥವಾ TeamViewer ಮೂಲಕ ಬೇರೆಯವರು ನಿಮ್ಮ ಫೋನ್ ಅನ್ನು ನಿಯಂತ್ರಿಸಬಹುದು. ಇದನ್ನು ಯಾರಿಗೂ ನೀಡಬಾರದು.",
    explanationHi: "रिमोट स्क्रीन ऐप का कोड देना मतलब अपना खुला हुआ फोन और बैंक खाता किसी अनजान के हवाले करना है।",
    category: "Screen Sharing Fraud",
    categoryKn: "ಸ್ಕ್ರೀನ್ ಶೇರಿಂಗ್ ವಂಚನೆ",
    categoryHi: "स्क्रीन शेयरिंग धोखाधड़ी"
  },
  {
    id: 7,
    question: "If you unfortunately lose money in an online financial scam, what is the official 24x7 National Cybercrime Helpline Number in India?",
    questionKn: "ದುರದೃಷ್ಟವಶಾತ್ ಆನ್‌ಲೈನ್ ವಂಚನೆಯಲ್ಲಿ ಹಣ ಕಳೆದುಕೊಂಡರೆ, ಭಾರತ ಸರ್ಕಾರದ ಅಧಿಕೃತ ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆ ಯಾವುದು?",
    questionHi: "ऑनलाइन वित्तीय धोखाधड़ी का शिकार होने पर तुरंत शिकायत के लिए भारत सरकार का राष्ट्रीय साइबर हेल्पलाइन नंबर क्या है?",
    scenario: "Emergency Helpline Action",
    options: [
      {
        id: "a",
        text: "100",
        textKn: "೧೦೦",
        textHi: "100",
        isCorrect: false
      },
      {
        id: "b",
        text: "1930 (National Cybercrime Reporting Helpline)",
        textKn: "೧೯೩೦ (ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ವರದಿ ಸಹಾಯವಾಣಿ)",
        textHi: "1930 (राष्ट्रीय साइबर अपराध रिपोर्टिंग हेल्पलाइन)",
        isCorrect: true
      },
      {
        id: "c",
        text: "139",
        textKn: "೧೩೯",
        textHi: "139",
        isCorrect: false
      },
      {
        id: "d",
        text: "999",
        textKn: "೯೯೯",
        textHi: "999",
        isCorrect: false
      }
    ],
    explanation: "1930 is the national cyber financial fraud helpline operated by the Ministry of Home Affairs (I4C). Reporting immediately improves the chances of freezing and recovering stolen funds, though recovery is not guaranteed. Always report fraud even if more than two hours have passed.",
    explanationKn: "1930 ಭಾರತ ಸರ್ಕಾರದ ಗೃಹ ಸಚಿವಾಲಯ (I4C) ನಡೆಸುವ ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಸಹಾಯವಾಣಿಯಾಗಿದೆ. ತಕ್ಷಣ ವರದಿ ಮಾಡುವುದರಿಂದ ಹಣವನ್ನು ತಡೆಹಿಡಿಯುವ ಮತ್ತು ಮರಳಿ ಪಡೆಯುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚುತ್ತದೆ, ಆದರೆ ಮರುಪಡೆಯುವಿಕೆ ಖಚಿತವಲ್ಲ. ಎರಡು ಗಂಟೆಗಳ ನಂತರವೂ ದೂರು ನೀಡಬೇಕು.",
    explanationHi: "1930 गृह मंत्रालय (I4C) द्वारा संचालित राष्ट्रीय साइबर हेल्पलाइन है। तुरंत रिपोर्ट करने से चोरी हुए धन को फ्रीज करने और वापस पाने की संभावना बढ़ती है, लेकिन वसूली की गारंटी नहीं है। दो घंटे से अधिक समय बीत जाने पर भी रिपोर्ट जरूर करें।",
    category: "Emergency SOS",
    categoryKn: "ತುರ್ತು ಸಹಾಯ (SOS)",
    categoryHi: "आपातकालीन सहायता (SOS)"
  },
  {
    id: 8,
    question: "What is meant by the 'Golden Hour' in cyber fraud management?",
    questionKn: "ಸೈಬರ್ ವಂಚನೆಯಲ್ಲಿ 'ಗೋಲ್ಡನ್ ಅವರ್' (ಸುವರ್ಣ ಅವಧಿ) ಎಂದರೇನು?",
    questionHi: "साइबर धोखाधड़ी में 'गोल्डन ऑवर' का क्या अर्थ है?",
    scenario: "Time sensitivity in freezing defrauded funds",
    options: [
      {
        id: "a",
        text: "The golden sunset time when scammers are asleep.",
        textKn: "ಸೂರ್ಯಾಸ್ತದ ಸಮಯ.",
        textHi: "शाम का वह समय जब जालसाज काम नहीं करते।",
        isCorrect: false
      },
      {
        id: "b",
        text: "Reporting cyber fraud immediately by calling 1930 to improve the chances of freezing and recovering stolen funds (recovery is not guaranteed, and you should still report even after 2 hours).",
        textKn: "ಕಳೆದುಹೋದ ಹಣವನ್ನು ತಡೆಹಿಡಿಯುವ ಮತ್ತು ಮರಳಿ ಪಡೆಯುವ ಸಾಧ್ಯತೆಯನ್ನು ಹೆಚ್ಚಿಸಲು ತಕ್ಷಣವೇ 1930 ಗೆ ಕರೆ ಮಾಡಿ ವರದಿ ಮಾಡುವುದು (ಮರುಪಡೆಯುವಿಕೆ ಖಚಿತವಲ್ಲ, 2 ಗಂಟೆಗಳ ನಂತರವೂ ವರದಿ ಮಾಡಬೇಕು).",
        textHi: "चोरी हुए धन को फ्रीज करने और वापस पाने की संभावनाओं को बेहतर बनाने के लिए तुरंत 1930 पर कॉल करके रिपोर्ट करना (वसूली की गारंटी नहीं है, और 2 घंटे बाद भी रिपोर्ट करनी चाहिए)।",
        isCorrect: true
      },
      {
        id: "c",
        text: "The time taken to purchase gold online.",
        textKn: "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಚಿನ್ನ ಖರೀದಿಸುವ ಸಮಯ.",
        textHi: "ऑनलाइन सोना खरीदने का समय।",
        isCorrect: false
      },
      {
        id: "d",
        text: "A 24-hour waiting period before calling police.",
        textKn: "ಪೊಲೀಸರಿಗೆ ತಿಳಿಸುವ ಮುನ್ನ ೨೪ ಗಂಟೆ ಕಾಯುವುದು.",
        textHi: "पुलिस को बताने से पहले 24 घंटे इंतजार करना।",
        isCorrect: false
      }
    ],
    explanation: "Fraudsters often move stolen money across multiple accounts quickly. Calling 1930 immediately and filing on cybercrime.gov.in improves the chances of freezing funds, though recovery is not guaranteed. Report the incident even if two hours have already passed.",
    explanationKn: "ವಂಚಕರು ಹಣವನ್ನು ಬೇಗನೆ ಬೇರೆ ಬೇರೆ ಖಾತೆಗಳಿಗೆ ವರ್ಗಾಯಿಸುತ್ತಾರೆ. ತಕ್ಷಣವೇ 1930 ಗೆ ಕರೆ ಮಾಡುವುದು ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ದೂರು ನೀಡುವುದು ಹಣ ತಡೆಹಿಡಿಯುವ ಸಾಧ್ಯತೆಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ, ಆದರೆ ಮರುಪಡೆಯುವಿಕೆ ಖಚಿತವಲ್ಲ. ಎರಡು ಗಂಟೆ ಕಳೆದಿದ್ದರೂ ದೂರು ನೀಡಿ.",
    explanationHi: "जालसाज चोरी किए गए पैसे को तेजी से कई खातों में भेजते हैं। तुरंत 1930 पर कॉल करना और cybercrime.gov.in पर शिकायत दर्ज करना धन को फ्रीज करने की संभावना बढ़ाता है, लेकिन वसूली की गारंटी नहीं होती। दो घंटे बीत जाने के बाद भी रिपोर्ट अवश्य करें।",
    category: "Emergency Response",
    categoryKn: "ತುರ್ತು ಪ್ರತಿಕ್ರಿಯೆ",
    categoryHi: "आपातकालीन प्रतिक्रिया"
  }
];
