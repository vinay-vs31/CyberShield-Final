import { AnalysisResult } from '../types';

export interface SampleMessage {
  id: string;
  title: string;
  category: string;
  text: string;
  expectedRisk: 'SAFE' | 'SUSPICIOUS' | 'CRITICAL';
}

export const sampleMessages: SampleMessage[] = [
  {
    id: 'kbc-lottery',
    title: 'KBC / Prize Winner SMS',
    category: 'Lottery Scam',
    text: 'Congratulations! You won ₹25,00,000 in KBC lucky draw. Click http://kbc-winner-claim.xyz and enter your bank OTP to release funds immediately.',
    expectedRisk: 'CRITICAL'
  },
  {
    id: 'bescom-electricity',
    title: 'Electricity Power Cutoff Threat',
    category: 'Phishing SMS',
    text: 'Dear consumer, your electricity bill is unpaid. Power will be disconnected tonight at 9:30 PM. Call electricity officer at 9845123991 or download bill APK at bit.ly/bescom-pay-bill',
    expectedRisk: 'CRITICAL'
  },
  {
    id: 'upi-receive-qr',
    title: 'OLX Buyer "Scan QR to Receive"',
    category: 'UPI Trap',
    text: 'Sir I am transferring ₹8,500 advance for your laptop. Please scan this PhonePe QR code and enter your 4-digit UPI PIN to receive the payment into your bank.',
    expectedRisk: 'CRITICAL'
  },
  {
    id: 'telegram-job',
    title: 'Work-from-Home YouTube Like Job',
    category: 'Student Job Trap',
    text: 'Hi Dear! Earn ₹2,000 to ₹5,000 daily from home. Just like and subscribe YouTube videos. No experience needed. Join our Telegram manager @vip_task_work and deposit ₹500 to activate VIP task.',
    expectedRisk: 'CRITICAL'
  },
  {
    id: 'screen-share',
    title: 'Bank KYC Screen Sharing Request',
    category: 'Screen Sharing Trap',
    text: 'Your SBI YONO account will be blocked today due to pending KYC. Download AnyDesk app from Play Store and provide 9-digit remote code to our verification officer on call.',
    expectedRisk: 'CRITICAL'
  },
  {
    id: 'legit-bank',
    title: 'Genuine Bank Transaction Alert',
    category: 'Authentic Alert',
    text: 'Your HDFC Bank A/c ending 8219 has been debited for Rs 350.00 on 07-Oct at Supermarket via UPI. Avl Bal: Rs 14,250.70. If not done by you, call 18002583838 or SMS BLOCK to 5676712.',
    expectedRisk: 'SAFE'
  }
];

export function analyzeMessageText(text: string): AnalysisResult {
  const normalized = text.toLowerCase().trim();
  const redFlags: string[] = [];
  const safeIndicators: string[] = [];
  const actionAdvice: string[] = [];
  const detectedKeywords: string[] = [];

  let riskScore = 0;

  // 1. Critical: Asking for OTP or PIN
  if (/(enter|share|provide|send|tell)\s+(your\s+)?(otp|one[-\s]time\s+password|pin|upi\s*pin|password|cvv)/i.test(normalized)) {
    riskScore += 45;
    redFlags.push("CRITICAL: Solicits OTP, PIN, or confidential security credentials.");
    detectedKeywords.push("OTP/PIN Request");
  } else if (/otp|cvv|upi\s*pin/i.test(normalized) && /(claim|receive|win|verify|unblock)/i.test(normalized)) {
    riskScore += 35;
    redFlags.push("High Risk: Mentions OTP/PIN in connection with receiving or claiming rewards.");
    detectedKeywords.push("Credentials Trap");
  }

  // 2. Critical: Scan QR to receive money
  if (/(scan|open)\s+(this\s+)?(qr|barcode|code).*?(receive|accept|credit|get|claim)\s+(money|payment|cash|advance|rupees|rs|₹)/i.test(normalized) ||
      /(scan|enter\s+pin).*?(receive|accept|credit)/i.test(normalized)) {
    riskScore += 50;
    redFlags.push("CRITICAL: Claims you must scan a QR code or enter a PIN to RECEIVE money. This is a 100% scam trap!");
    detectedKeywords.push("QR/UPI Payment Trap");
  }

  // 3. Urgent threats & fear tactics
  if (/(disconnected|cutoff|cut off|terminated|suspended|deactivated|blocked|freeze|arrest|warrant|cbi|police|customs).*?(tonight|today|immediately|1 hour|2 hours|urgent|within)/i.test(normalized)) {
    riskScore += 30;
    redFlags.push("Urgency & Fear Tactics: Fabricates artificial deadlines (e.g. power cutoff, account freeze) to induce panic.");
    detectedKeywords.push("Fear/Urgency Pressure");
  }

  // 4. Lottery, Prize, Free Money
  if (/(won|winner|congratulations|lucky draw|kbc|lottery|jackpot|prize of|free gift).*?(₹|rs\.?|\$|\d{4,})/i.test(normalized)) {
    riskScore += 35;
    redFlags.push("Unrealistic Rewards: Promises massive prizes, lottery, or cashbacks you never participated in.");
    detectedKeywords.push("Lottery/Prize Bait");
  }

  // 5. Fake Job / Telegram prepaid tasks
  if (/(like|subscribe|rating|youtube|hotel).*?(earn|daily income|part-time|work from home).*?(₹|rs|\d{3,})/i.test(normalized) ||
      /telegram.*?(task|vip|deposit|earn)/i.test(normalized)) {
    riskScore += 35;
    redFlags.push("Student Task Scam: Typical work-from-home lure demanding trivial clicks, directing to Telegram groups.");
    detectedKeywords.push("Task/Job Scam");
  }

  // 6. Remote Screen Sharing Apps
  if (/(anydesk|teamviewer|quicksupport|rustdesk|screen share|remote control)/i.test(normalized)) {
    riskScore += 45;
    redFlags.push("Extreme Danger: Asks you to install remote access tools (AnyDesk/TeamViewer) to inspect your device.");
    detectedKeywords.push("Screen-Sharing Tool");
  }

  // 7. Suspicious Links & File downloads
  const hasBitlyOrShortener = /(bit\.ly|tinyurl\.com|t\.co|is\.gd|cutt\.ly|goo\.gl|rb\.gy)/i.test(normalized);
  const hasApk = /(\.apk|download app|install apk)/i.test(normalized);
  const hasWeirdDomain = /(\.xyz|\.top|\.club|\.live|\.buzz|\.online|\.site|\.tk|\.ga|\.ml|\.icu)/i.test(normalized);
  const hasIpAddress = /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/.test(normalized);

  if (hasBitlyOrShortener) {
    riskScore += 25;
    redFlags.push("Hidden Destination: Uses shortened links (bit.ly / tinyurl) to obscure the real website.");
    detectedKeywords.push("Shortened Link");
  }
  if (hasApk) {
    riskScore += 40;
    redFlags.push("Malware Hazard: Prompts you to sideload an APK file outside the Google Play Store.");
    detectedKeywords.push("Untrusted APK");
  }
  if (hasWeirdDomain || hasIpAddress) {
    riskScore += 30;
    redFlags.push("Suspicious Domain: Uses untrusted web domain extension (.xyz, .top) or direct numeric IP address.");
    detectedKeywords.push("Unverified Domain");
  }

  // 8. Personal 10-digit number disguised as bank/official
  if (/(\+91\s?[6-9]\d{9}|[6-9]\d{9})/.test(normalized) && /(bank|officer|bescom|ebill|kyc|head office|manager)/i.test(normalized)) {
    riskScore += 20;
    redFlags.push("Unprofessional Contact: Uses a personal 10-digit mobile number pretending to represent an institution.");
    detectedKeywords.push("Personal Mobile Masquerading");
  }

  // 9. Safe Indicators Check (Real bank transactional messages)
  if (/(avl bal|available balance|debited for|credited for|a\/c ending)/i.test(normalized) &&
      /(if not you|if not done by you|call 1800|toll-free)/i.test(normalized) &&
      !/(bit\.ly|click|claim|won|lottery|\.apk)/i.test(normalized)) {
    safeIndicators.push("Follows standard RBI bank debit notification format.");
    safeIndicators.push("Provides standard 1800 toll-free or official SMS block shortcodes.");
    riskScore = Math.max(0, riskScore - 40);
  }

  // Normalize score between 0 and 100
  riskScore = Math.min(100, Math.max(0, riskScore));

  let riskLevel: 'SAFE' | 'SUSPICIOUS' | 'CRITICAL' = 'SAFE';
  let threatType = 'Likely Safe or Genuine Communication';
  let summary = 'This message does not present obvious signs of known phishing or extortion patterns.';

  if (riskScore >= 55) {
    riskLevel = 'CRITICAL';
    threatType = 'High-Risk Cyber Scam / Fraud Alert';
    summary = 'DO NOT PROCEED. This message exhibits strong patterns of digital fraud, social engineering, or credential theft.';
    actionAdvice.push("DO NOT click any link or download attachments/APKs.");
    actionAdvice.push("NEVER share your OTP, UPI PIN, or bank passwords.");
    actionAdvice.push("Do not call any phone number listed inside this message.");
    actionAdvice.push("Delete the message and block the sender. Report on WhatsApp/SMS as spam.");
    actionAdvice.push("If in doubt, consult the National Cybercrime Portal (cybercrime.gov.in) or call 1930.");
  } else if (riskScore >= 25) {
    riskLevel = 'SUSPICIOUS';
    threatType = 'Suspicious or Potentially Malicious Content';
    summary = 'Exercise extreme caution. This message contains dubious triggers, shortened links, or unexpected offers.';
    actionAdvice.push("Verify independently by opening the official app or website directly in your browser.");
    actionAdvice.push("Never conduct transactions or enter passwords through unverified links.");
    actionAdvice.push("Ask a trusted family member or teacher to review before clicking.");
  } else {
    riskLevel = 'SAFE';
    threatType = 'Standard / Low-Risk Information';
    summary = 'No immediate fraud signatures detected. However, remain vigilant and never disclose private OTPs.';
    actionAdvice.push("Ensure the sender ID matches your registered bank or service.");
    actionAdvice.push("Keep standard 2-Factor Authentication enabled across accounts.");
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
