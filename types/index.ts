// Security Assessment Types
export interface SecurityFormData {
  ssl: 'A+' | 'A' | 'B' | 'C' | 'D' | 'F';
  header: 'A+' | 'A' | 'B' | 'C' | 'D' | 'F';
  malware: 'Green' | 'Yellow' | 'Red';
  cookie: 'Ok' | 'Not Ok';
  waf: 'Yes' | 'No';
  email: 'Ok' | 'Not Ok';
  cms?: string;
}

export interface Vulnerability {
  id: string;
  title: string;
  severity: 'High' | 'Medium' | 'Low';
  evidence: string;
  recommendation_id: string;
}

export interface Recommendation {
  id: string;
  title: string;
  priority: 'High' | 'Medium' | 'Low';
  estimated_difficulty: 'Low' | 'Medium' | 'High';
  estimated_cost_tier: 'Free' | 'Low(<1M VND/yr)' | 'Medium(1-5M VND/yr)' | 'High(>5M VND/yr)';
  how_to: string[];
}

export interface SecurityAssessment {
  overall: 'Rất yếu' | 'Trung bình' | 'Khá';
  score: number;
  vulnerabilities: Vulnerability[];
  recommendations: Recommendation[];
  explanations: {
    why_overall: string;
    scoring_rule: string;
  };
  raw_input_echo: SecurityFormData;
}

export interface SecurityCheckCard {
  id: string;
  title: string;
  description: string;
  toolName: string;
  toolUrl: string;
  instructions: string[];
  warningText: string;
}
