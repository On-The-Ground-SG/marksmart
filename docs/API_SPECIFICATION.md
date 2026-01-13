# MarkSmart API Specification

Complete API documentation for the MarkSmart application.

---

## Overview

### Base URL

```
Development: http://localhost:3000/api
Production: https://marksmart.app/api
```

### Authentication

All endpoints (except auth and code validation) require authentication via session cookie.

### Response Format

All responses follow this structure:

```typescript
// Success
{
  "success": true,
  "data": { ... }
}

// Error
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human readable message"
  }
}
```

### Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| UNAUTHORIZED | 401 | Not authenticated |
| FORBIDDEN | 403 | Not authorized for this resource |
| NOT_FOUND | 404 | Resource not found |
| VALIDATION_ERROR | 400 | Invalid request data |
| INTERNAL_ERROR | 500 | Server error |

---

## Authentication Endpoints

### POST /api/auth/register

Register a new user account.

**Request:**
```typescript
{
  email: string;      // Valid email
  password: string;   // Min 8 characters
  name: string;       // User's display name
  role: 'TEACHER' | 'STUDENT';
}
```

**Response:**
```typescript
{
  success: true,
  data: {
    user: {
      id: string;
      email: string;
      name: string;
      role: 'TEACHER' | 'STUDENT';
    }
  }
}
```

**Errors:**
- `VALIDATION_ERROR`: Invalid email or password too short
- `CONFLICT`: Email already registered

---

### POST /api/auth/login

Authenticate user and create session.

**Request:**
```typescript
{
  email: string;
  password: string;
}
```

**Response:**
```typescript
{
  success: true,
  data: {
    user: {
      id: string;
      email: string;
      name: string;
      role: 'TEACHER' | 'STUDENT';
    }
  }
}
```

**Errors:**
- `UNAUTHORIZED`: Invalid credentials

---

### POST /api/auth/logout

End user session.

**Response:**
```typescript
{
  success: true
}
```

---

### GET /api/auth/me

Get current authenticated user.

**Response:**
```typescript
{
  success: true,
  data: {
    user: {
      id: string;
      email: string;
      name: string;
      role: 'TEACHER' | 'STUDENT';
    }
  }
}
```

---

## Rubric Endpoints

### GET /api/rubrics

List all rubrics for authenticated teacher.

**Auth Required:** Yes (Teacher only)

**Query Parameters:**
| Param | Type | Default | Description |
|-------|------|---------|-------------|
| subject | string | - | Filter by subject |
| sort | string | 'createdAt' | Sort field |
| order | 'asc' \| 'desc' | 'desc' | Sort order |
| search | string | - | Search by name |

**Response:**
```typescript
{
  success: true,
  data: {
    rubrics: [
      {
        id: string;
        name: string;
        subject: string;
        code: string;
        description: string | null;
        isActive: boolean;
        createdAt: string;
        _count: {
          submissions: number;
        };
        pendingCount: number;  // Count of AWAITING_REVIEW
      }
    ]
  }
}
```

---

### POST /api/rubrics

Create a new rubric.

**Auth Required:** Yes (Teacher only)

**Request:**
```typescript
{
  name: string;              // 3-100 characters
  subject: 'HISTORY' | 'LITERATURE' | 'GEOGRAPHY' | 'SOCIAL_STUDIES' | 'ENGLISH';
  description?: string;      // Max 500 characters
  customInstructions?: string; // Max 500 characters
  criteria: [
    {
      name: string;          // 2-50 characters
      description?: string;  // Max 200 characters
      weight: number;        // 1-100, all must sum to 100
    }
  ]
}
```

**Response:**
```typescript
{
  success: true,
  data: {
    rubric: {
      id: string;
      name: string;
      subject: string;
      code: string;          // Generated 6-character unique code
      description: string | null;
      customInstructions: string | null;
      isActive: boolean;
      createdAt: string;
      criteria: [
        {
          id: string;
          name: string;
          description: string | null;
          weight: number;
          order: number;
        }
      ]
    }
  }
}
```

**Errors:**
- `VALIDATION_ERROR`: Missing required fields or weights don't sum to 100

---

### GET /api/rubrics/[id]

Get rubric details.

**Auth Required:** Yes (Teacher only, must own rubric)

**Response:**
```typescript
{
  success: true,
  data: {
    rubric: {
      id: string;
      name: string;
      subject: string;
      code: string;
      description: string | null;
      customInstructions: string | null;
      isActive: boolean;
      createdAt: string;
      updatedAt: string;
      criteria: [
        {
          id: string;
          name: string;
          description: string | null;
          weight: number;
          order: number;
        }
      ];
      _count: {
        submissions: number;
      }
    }
  }
}
```

---

### PUT /api/rubrics/[id]

Update a rubric.

**Auth Required:** Yes (Teacher only, must own rubric)

**Note:** Can only update if no submissions exist.

**Request:**
```typescript
{
  name?: string;
  description?: string;
  customInstructions?: string;
  isActive?: boolean;
  criteria?: [
    {
      id?: string;           // Include for existing, omit for new
      name: string;
      description?: string;
      weight: number;
    }
  ]
}
```

**Response:**
```typescript
{
  success: true,
  data: {
    rubric: { ... }  // Updated rubric
  }
}
```

**Errors:**
- `FORBIDDEN`: Cannot edit rubric with existing submissions
- `NOT_FOUND`: Rubric not found

---

### DELETE /api/rubrics/[id]

Delete a rubric and all associated data.

**Auth Required:** Yes (Teacher only, must own rubric)

**Response:**
```typescript
{
  success: true
}
```

---

## Code Validation Endpoint

### POST /api/validate-code

Check if a rubric code exists and is active.

**Auth Required:** No (public endpoint for students)

**Request:**
```typescript
{
  code: string;  // 6-character alphanumeric
}
```

**Response (Success):**
```typescript
{
  success: true,
  data: {
    valid: true,
    rubric: {
      id: string;
      name: string;
      subject: string;
      code: string;
    }
  }
}
```

**Response (Invalid):**
```typescript
{
  success: true,
  data: {
    valid: false,
    reason: 'Code not found' | 'Assignment is no longer accepting submissions'
  }
}
```

---

## Submission Endpoints

### POST /api/submissions

Submit a new essay.

**Auth Required:** Yes (Student only)

**Request:** `multipart/form-data`
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| code | string | Yes | 6-character rubric code |
| file | File | Yes | PDF or DOCX, max 10MB |
| studentIdentifier | string | No | Optional name/ID |

**Response:**
```typescript
{
  success: true,
  data: {
    submission: {
      id: string;
      rubricId: string;
      studentIdentifier: string | null;
      fileName: string;
      fileType: string;
      status: 'PROCESSING';
      createdAt: string;
    }
  }
}
```

**Errors:**
- `VALIDATION_ERROR`: Invalid code, invalid file type, file too large
- `NOT_FOUND`: Code not found or inactive

---

### GET /api/submissions

List submissions.

**Auth Required:** Yes

**For Teachers:** Returns submissions for their rubrics
**For Students:** Returns their own submissions

**Query Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| rubricId | string | Filter by rubric (teacher only) |
| status | string | Filter by status |

**Response:**
```typescript
{
  success: true,
  data: {
    submissions: [
      {
        id: string;
        rubricId: string;
        studentIdentifier: string | null;
        fileName: string;
        fileType: string;
        status: 'PROCESSING' | 'AWAITING_REVIEW' | 'FEEDBACK_READY' | 'ERROR';
        createdAt: string;
        rubric: {
          name: string;
          code: string;
          subject: string;
        }
      }
    ]
  }
}
```

---

### GET /api/submissions/[id]

Get submission details.

**Auth Required:** Yes (must own submission or be the rubric's teacher)

**Response:**
```typescript
{
  success: true,
  data: {
    submission: {
      id: string;
      rubricId: string;
      studentIdentifier: string | null;
      fileUrl: string;
      fileName: string;
      fileType: string;
      extractedText: string | null;  // Only for teachers
      status: string;
      errorMessage: string | null;
      createdAt: string;
      updatedAt: string;
      rubric: {
        id: string;
        name: string;
        code: string;
        subject: string;
        criteria: [...]
      };
      feedback: { ... } | null;
    }
  }
}
```

---

## Feedback Endpoints

### GET /api/submissions/[id]/feedback

Get feedback for a submission.

**Auth Required:** Yes (student must own submission, or teacher must own rubric)

**For Students:** Only returns if status is `FEEDBACK_READY`

**Response:**
```typescript
{
  success: true,
  data: {
    feedback: {
      id: string;
      gradeLetter: string;
      gradePercentage: number;
      overallSummary: string;
      strengths: string[];
      improvements: string[];
      criteriaScores: [
        {
          criterionId: string;
          criterionName: string;
          score: number;
          maxScore: number;
          percentage: number;
          explanation: string;
        }
      ];
      detailedFeedback: [
        {
          paragraphNumber: number;
          paragraphPreview: string;
          feedback: string;
          suggestions: string[];
        }
      ];
      sentenceAnnotations: [...] | null;
      isEdited: boolean;
      approvedAt: string | null;
      createdAt: string;
    }
  }
}
```

---

### PUT /api/submissions/[id]/feedback

Update feedback (teacher editing before approval).

**Auth Required:** Yes (Teacher only, must own rubric)

**Request:**
```typescript
{
  gradeLetter?: string;
  gradePercentage?: number;
  overallSummary?: string;
  strengths?: string[];
  improvements?: string[];
  criteriaScores?: [...];
  detailedFeedback?: [...];
}
```

**Response:**
```typescript
{
  success: true,
  data: {
    feedback: { ... }  // Updated feedback
  }
}
```

---

### POST /api/feedback/generate

Trigger AI feedback generation for a submission.

**Auth Required:** Yes (Internal/Teacher)

**Request:**
```typescript
{
  submissionId: string;
}
```

**Response:**
```typescript
{
  success: true,
  data: {
    message: 'Feedback generation started'
  }
}
```

**Note:** This is typically called automatically when a submission is created.

---

### POST /api/feedback/approve

Approve and release feedback to student.

**Auth Required:** Yes (Teacher only, must own rubric)

**Request:**
```typescript
{
  submissionId: string;
}
```

**Response:**
```typescript
{
  success: true,
  data: {
    submission: {
      id: string;
      status: 'FEEDBACK_READY';
    };
    feedback: {
      approvedAt: string;
      approvedById: string;
    }
  }
}
```

---

### POST /api/feedback/regenerate

Request new AI feedback generation.

**Auth Required:** Yes (Teacher only, must own rubric)

**Request:**
```typescript
{
  submissionId: string;
}
```

**Response:**
```typescript
{
  success: true,
  data: {
    message: 'Regeneration started',
    submission: {
      id: string;
      status: 'PROCESSING';
    }
  }
}
```

---

## Dashboard Endpoints

### GET /api/dashboard/teacher

Get teacher dashboard data.

**Auth Required:** Yes (Teacher only)

**Response:**
```typescript
{
  success: true,
  data: {
    stats: {
      pendingReviews: number;
      totalRubrics: number;
      totalSubmissions: number;
    };
    recentActivity: [
      {
        type: 'submission' | 'approval';
        submissionId: string;
        studentIdentifier: string | null;
        rubricCode: string;
        rubricName: string;
        timestamp: string;
      }
    ];
    recentRubrics: [
      {
        id: string;
        name: string;
        code: string;
        subject: string;
        submissionCount: number;
        pendingCount: number;
      }
    ]
  }
}
```

---

### GET /api/dashboard/student

Get student dashboard data.

**Auth Required:** Yes (Student only)

**Response:**
```typescript
{
  success: true,
  data: {
    submissions: [
      {
        id: string;
        rubricName: string;
        rubricCode: string;
        subject: string;
        status: string;
        createdAt: string;
        feedbackReady: boolean;
      }
    ]
  }
}
```

---

## Rate Limits

| Endpoint | Limit | Window |
|----------|-------|--------|
| POST /api/auth/* | 10 | 15 min |
| POST /api/submissions | 20 | 1 hour |
| POST /api/feedback/generate | 100 | 1 hour |
| POST /api/feedback/regenerate | 10 | 1 hour |
| All other endpoints | 100 | 1 min |

---

## Webhook (Optional - V1.0)

### POST /api/webhooks/feedback-ready

Called when feedback is approved and ready for student.

**Payload:**
```typescript
{
  event: 'feedback.ready';
  submissionId: string;
  studentEmail?: string;  // If available
  rubricName: string;
}
```

This can trigger email notifications.

---

## TypeScript Types

```typescript
// src/types/api.ts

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
  role: 'TEACHER' | 'STUDENT';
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
  fileType: 'pdf' | 'docx';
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
  issueType: 'grammar' | 'clarity' | 'evidence' | 'argument' | 'style';
  comment: string;
  suggestion: string;
}

export type Subject =
  | 'HISTORY'
  | 'LITERATURE'
  | 'GEOGRAPHY'
  | 'SOCIAL_STUDIES'
  | 'ENGLISH';

export type SubmissionStatus =
  | 'PROCESSING'
  | 'AWAITING_REVIEW'
  | 'FEEDBACK_READY'
  | 'ERROR';
```

---

*Related: [BUILD_PLAN.md](./BUILD_PLAN.md) | [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)*
