export type Language = 'en' | 'kn' | 'hi';

export type UserRole = 'all' | 'student' | 'senior';

export interface ScamInfo {
  id: string;
  title: string;
  titleKn: string;
  titleHi: string;
  category: string;
  categoryKn?: string;
  categoryHi?: string;
  targetAudience: 'students' | 'seniors' | 'everyone';
  icon: string;
  severity: 'high' | 'critical' | 'medium';
  shortDesc: string;
  shortDescKn: string;
  shortDescHi: string;
  howItWorks: string[];
  howItWorksKn: string[];
  howItWorksHi: string[];
  warningSigns: string[];
  warningSignsKn: string[];
  warningSignsHi: string[];
  preventionTips: string[];
  preventionTipsKn: string[];
  preventionTipsHi: string[];
  realExample: {
    message: string;
    messageKn?: string;
    messageHi?: string;
    sender: string;
    senderKn?: string;
    senderHi?: string;
    explanation: string;
    explanationKn?: string;
    explanationHi?: string;
  };
}

export interface QuizQuestion {
  id: number;
  question: string;
  questionKn: string;
  questionHi: string;
  scenario?: string;
  scenarioKn?: string;
  scenarioHi?: string;
  options: {
    id: string;
    text: string;
    textKn: string;
    textHi: string;
    isCorrect: boolean;
  }[];
  explanation: string;
  explanationKn: string;
  explanationHi: string;
  category: string;
  categoryKn?: string;
  categoryHi?: string;
}

export interface AnalysisResult {
  riskLevel: 'SAFE' | 'SUSPICIOUS' | 'CRITICAL';
  riskScore: number; // 0 to 100
  threatType: string;
  redFlags: string[];
  safeIndicators: string[];
  actionAdvice: string[];
  summary: string;
  detectedKeywords: string[];
}

export interface EmergencyStep {
  id: string;
  title: string;
  subtitle: string;
  actionItems: string[];
  priority: 'immediate' | 'next_hour' | 'within_24h';
  contacts: { label: string; number: string; type: 'call' | 'web' | 'sms' }[];
}

export interface TeamMember {
  name: string;
  usn: string;
  email: string;
  department: string;
  role: string;
}

export interface DailyAlertSource {
  title: string;
  url: string;
}

export interface DailyScamAlertData {
  alertDate: string;
  threatTitle: string;
  threatCategory: string;
  severity: 'ADVISORY' | 'HIGH' | 'CRITICAL';
  targetAudience: string;
  summary: string;
  sampleLure: string;
  warningSigns: string[];
  protectionSteps: string[];
  sources: DailyAlertSource[];
  generatedAt: string;
}


