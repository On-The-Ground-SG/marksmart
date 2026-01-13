// TypeScript types for MarkSmart

export type UserRole = "TEACHER" | "STUDENT";

export type Subject =
  | "HISTORY"
  | "LITERATURE"
  | "GEOGRAPHY"
  | "SOCIAL_STUDIES"
  | "ENGLISH";

export type SubmissionStatus =
  | "PROCESSING"
  | "AWAITING_REVIEW"
  | "FEEDBACK_READY"
  | "ERROR";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface Rubric {
  id: string;
  teacherId: string;
  name: string;
  subject: Subject;
  code: string;
  description: string | null;
  customInstructions: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  criteria?: Criterion[];
}

export interface Criterion {
  id: string;
  rubricId: string;
  name: string;
  description: string | null;
  weight: number;
  order: number;
  createdAt: Date;
}

export interface Submission {
  id: string;
  rubricId: string;
  studentIdentifier: string | null;
  fileUrl: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  extractedText: string | null;
  status: SubmissionStatus;
  errorMessage: string | null;
  createdAt: Date;
  updatedAt: Date;
  rubric?: Rubric;
  feedback?: Feedback | null;
}

export interface Feedback {
  id: string;
  submissionId: string;
  gradeLetter: string;
  gradePercentage: number;
  overallSummary: string;
  strengths: string[];
  improvements: string[];
  criteriaScores: CriteriaScore[];
  detailedFeedback: ParagraphFeedback[];
  sentenceAnnotations: SentenceAnnotation[] | null;
  isEdited: boolean;
  approvedById: string | null;
  approvedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CriteriaScore {
  criterionId: string;
  criterionName: string;
  score: number;
  maxScore: number;
  percentage: number;
  explanation: string;
}

export interface ParagraphFeedback {
  paragraphNumber: number;
  paragraphPreview: string;
  feedback: string;
  suggestions: string[];
}

export interface SentenceAnnotation {
  sentence: string;
  issueType: "grammar" | "clarity" | "evidence" | "argument" | "style";
  comment: string;
  suggestion: string;
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

// Form types
export interface CreateRubricInput {
  name: string;
  subject: Subject;
  description?: string;
  customInstructions?: string;
  criteria: {
    name: string;
    description?: string;
    weight: number;
  }[];
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  email: string;
  password: string;
  name: string;
  role: UserRole;
}
