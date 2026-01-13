// API Response Types for MarkSmart

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: "TEACHER" | "STUDENT";
}

export interface Rubric {
  id: string;
  name: string;
  subject: Subject;
  code: string;
  description: string | null;
  customInstructions: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  criteria: Criterion[];
}

export interface Criterion {
  id: string;
  name: string;
  description: string | null;
  weight: number;
  order: number;
}

export interface Submission {
  id: string;
  rubricId: string;
  studentIdentifier: string | null;
  fileUrl: string;
  fileName: string;
  fileType: "pdf" | "docx";
  status: SubmissionStatus;
  createdAt: string;
  updatedAt: string;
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
  approvedAt: string | null;
  createdAt: string;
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

// Request types
export interface CreateRubricRequest {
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

export interface UpdateRubricRequest {
  name?: string;
  description?: string;
  customInstructions?: string;
  isActive?: boolean;
  criteria?: {
    id?: string;
    name: string;
    description?: string;
    weight: number;
  }[];
}

export interface UpdateFeedbackRequest {
  gradeLetter?: string;
  gradePercentage?: number;
  overallSummary?: string;
  strengths?: string[];
  improvements?: string[];
  criteriaScores?: CriteriaScore[];
  detailedFeedback?: ParagraphFeedback[];
}
