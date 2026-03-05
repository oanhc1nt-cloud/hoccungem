
export enum CompetencyType {
  LANGUAGE = 'Ngôn ngữ',
  MATH = 'Tính toán',
  SCIENCE = 'Khoa học',
  PROBLEM_SOLVING = 'Giải quyết vấn đề',
  COMMUNICATION = 'Giao tiếp',
  AUTONOMY = 'Tự chủ và tự học'
}

export interface AnalysisResult {
  studentName: string;
  grade: number;
  subject: string;
  strengths: string[];
  weaknesses: string[];
  suggestedRoadmap: RoadmapStep[];
}

export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  competency: CompetencyType;
  duration: string;
  resources: string[];
}

export interface SuggestionPackage {
  id: string;
  timestamp: number;
  imagePreview?: string;
  analysis: AnalysisResult;
  status: 'pending' | 'approved' | 'rejected';
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface Topic {
  id: string;
  name: string;
  description: string;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  topics: Topic[];
}
