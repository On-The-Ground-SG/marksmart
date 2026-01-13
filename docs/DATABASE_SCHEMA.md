# MarkSmart Database Schema

This document defines the complete database schema for the MarkSmart application.

---

## Overview

### Entities

| Entity | Description |
|--------|-------------|
| User | Teacher or Student account |
| Rubric | Marking criteria definition with unique code |
| Criterion | Individual marking criterion within a rubric |
| Submission | Student essay submission |
| Feedback | AI-generated feedback for a submission |

### Entity Relationships

```
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│    User     │       │   Rubric    │       │  Criterion  │
│  (Teacher)  │──1:M──│             │──1:M──│             │
└─────────────┘       └─────────────┘       └─────────────┘
                             │
                             │ 1:M
                             ▼
                      ┌─────────────┐       ┌─────────────┐
                      │ Submission  │──1:1──│  Feedback   │
                      └─────────────┘       └─────────────┘
```

---

## Prisma Schema

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}

// ============================================
// ENUMS
// ============================================

enum UserRole {
  TEACHER
  STUDENT
}

enum Subject {
  HISTORY
  LITERATURE
  GEOGRAPHY
  SOCIAL_STUDIES
  ENGLISH
}

enum SubmissionStatus {
  PROCESSING
  AWAITING_REVIEW
  FEEDBACK_READY
  ERROR
}

enum IssueType {
  GRAMMAR
  CLARITY
  EVIDENCE
  ARGUMENT
  STYLE
}

// ============================================
// MODELS
// ============================================

model User {
  id            String   @id @default(cuid())
  email         String   @unique
  passwordHash  String   @map("password_hash")
  name          String
  role          UserRole
  createdAt     DateTime @default(now()) @map("created_at")
  updatedAt     DateTime @updatedAt @map("updated_at")

  // Relations
  rubrics       Rubric[]
  approvedFeedback Feedback[] @relation("ApprovedBy")

  @@map("users")
}

model Rubric {
  id                 String   @id @default(cuid())
  teacherId          String   @map("teacher_id")
  name               String
  subject            Subject
  code               String   @unique @db.VarChar(6)
  description        String?
  customInstructions String?  @map("custom_instructions")
  isActive           Boolean  @default(true) @map("is_active")
  createdAt          DateTime @default(now()) @map("created_at")
  updatedAt          DateTime @updatedAt @map("updated_at")

  // Relations
  teacher     User         @relation(fields: [teacherId], references: [id], onDelete: Cascade)
  criteria    Criterion[]
  submissions Submission[]

  @@index([teacherId])
  @@index([code])
  @@map("rubrics")
}

model Criterion {
  id          String  @id @default(cuid())
  rubricId    String  @map("rubric_id")
  name        String
  description String?
  weight      Int     // 1-100, sum of all criteria = 100
  order       Int     @default(0)
  createdAt   DateTime @default(now()) @map("created_at")

  // Relations
  rubric Rubric @relation(fields: [rubricId], references: [id], onDelete: Cascade)

  @@index([rubricId])
  @@map("criteria")
}

model Submission {
  id                String           @id @default(cuid())
  rubricId          String           @map("rubric_id")
  studentIdentifier String?          @map("student_identifier") // Display only, not PII
  fileUrl           String           @map("file_url")
  fileName          String           @map("file_name")
  fileType          String           @map("file_type") // 'pdf' or 'docx'
  fileSize          Int              @map("file_size") // bytes
  extractedText     String?          @map("extracted_text") // Deleted after 30 days
  status            SubmissionStatus @default(PROCESSING)
  errorMessage      String?          @map("error_message")
  createdAt         DateTime         @default(now()) @map("created_at")
  updatedAt         DateTime         @updatedAt @map("updated_at")

  // Relations
  rubric   Rubric    @relation(fields: [rubricId], references: [id], onDelete: Cascade)
  feedback Feedback?

  @@index([rubricId])
  @@index([status])
  @@index([createdAt])
  @@map("submissions")
}

model Feedback {
  id                 String   @id @default(cuid())
  submissionId       String   @unique @map("submission_id")

  // Overall Assessment
  gradeLetter        String   @map("grade_letter") // A+, A, A-, B+, etc.
  gradePercentage    Int      @map("grade_percentage") // 0-100
  overallSummary     String   @map("overall_summary")
  strengths          String[] // Array of strength points
  improvements       String[] // Array of improvement areas

  // Detailed Feedback (stored as JSON)
  criteriaScores     Json     @map("criteria_scores") // CriteriaScore[]
  detailedFeedback   Json     @map("detailed_feedback") // ParagraphFeedback[]
  sentenceAnnotations Json?   @map("sentence_annotations") // SentenceAnnotation[] (optional)

  // Metadata
  isEdited           Boolean  @default(false) @map("is_edited")
  approvedById       String?  @map("approved_by_id")
  approvedAt         DateTime? @map("approved_at")
  createdAt          DateTime @default(now()) @map("created_at")
  updatedAt          DateTime @updatedAt @map("updated_at")

  // Relations
  submission Submission @relation(fields: [submissionId], references: [id], onDelete: Cascade)
  approvedBy User?      @relation("ApprovedBy", fields: [approvedById], references: [id])

  @@index([submissionId])
  @@map("feedback")
}
```

---

## JSON Field Types

### CriteriaScore

```typescript
interface CriteriaScore {
  criterionId: string;
  criterionName: string;
  score: number;          // 0-10
  maxScore: number;       // Always 10
  percentage: number;     // 0-100
  explanation: string;    // 2-3 sentences
}
```

Example:
```json
[
  {
    "criterionId": "clx123...",
    "criterionName": "Source Analysis",
    "score": 7,
    "maxScore": 10,
    "percentage": 70,
    "explanation": "You correctly identified the author's purpose but didn't consider how the historical context might bias their perspective on colonial trade policies."
  },
  {
    "criterionId": "clx456...",
    "criterionName": "Historical Knowledge",
    "score": 8,
    "maxScore": 10,
    "percentage": 80,
    "explanation": "Good understanding of trade dynamics in Southeast Asia. Minor error in dating the Portuguese arrival to Malacca."
  }
]
```

### ParagraphFeedback

```typescript
interface ParagraphFeedback {
  paragraphNumber: number;
  paragraphPreview: string;  // First 20 words
  feedback: string;
  suggestions: string[];
}
```

Example:
```json
[
  {
    "paragraphNumber": 1,
    "paragraphPreview": "The trade routes of Southeast Asia played a crucial role in shaping regional...",
    "feedback": "Strong opening paragraph that establishes the historical context well. Consider adding a more specific thesis statement.",
    "suggestions": [
      "Add a clear thesis statement at the end of this paragraph",
      "Specify which time period you'll be focusing on"
    ]
  },
  {
    "paragraphNumber": 2,
    "paragraphPreview": "Portuguese traders arrived in the region in the early 16th century, bringing...",
    "feedback": "Good use of chronological structure. The evidence about Portuguese trade is accurate but could be expanded.",
    "suggestions": [
      "Include specific dates for key events",
      "Add a primary source reference to support your claims"
    ]
  }
]
```

### SentenceAnnotation

```typescript
interface SentenceAnnotation {
  sentence: string;       // Exact sentence from essay
  issueType: 'grammar' | 'clarity' | 'evidence' | 'argument' | 'style';
  comment: string;
  suggestion: string;
}
```

Example:
```json
[
  {
    "sentence": "The trade routes were very important to the economy.",
    "issueType": "clarity",
    "comment": "The phrase 'very important' is vague and doesn't convey specific information.",
    "suggestion": "Consider using more specific language, such as 'The trade routes generated substantial revenue and facilitated cultural exchange.'"
  },
  {
    "sentence": "This effected the whole region.",
    "issueType": "grammar",
    "comment": "Incorrect word usage: 'effected' should be 'affected' in this context.",
    "suggestion": "Replace 'effected' with 'affected' - 'This affected the whole region.'"
  }
]
```

---

## Database Indexes

The schema includes indexes for common query patterns:

| Table | Index | Purpose |
|-------|-------|---------|
| rubrics | teacherId | List teacher's rubrics |
| rubrics | code | Validate student code entry |
| criteria | rubricId | Get criteria for a rubric |
| submissions | rubricId | List submissions for a rubric |
| submissions | status | Filter by status |
| submissions | createdAt | Sort by date |
| feedback | submissionId | Get feedback for submission |

---

## Data Retention Policies

| Data | Retention | Action |
|------|-----------|--------|
| User accounts | Indefinite | Manual deletion |
| Rubrics | Indefinite | Manual deletion |
| Submissions (metadata) | Indefinite | Manual deletion |
| Extracted text | 30 days | Auto-delete via scheduled job |
| Uploaded files | 90 days | Auto-delete via scheduled job |
| Feedback | Indefinite | Manual deletion |

### Cleanup Jobs

```typescript
// Scheduled job: Delete extracted text older than 30 days
await prisma.submission.updateMany({
  where: {
    createdAt: {
      lt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    },
    extractedText: {
      not: null
    }
  },
  data: {
    extractedText: null
  }
});

// Scheduled job: Delete files older than 90 days
// (Implementation depends on storage provider)
```

---

## Migration Commands

```bash
# Generate Prisma client
npx prisma generate

# Push schema to database (development)
npx prisma db push

# Create migration (production)
npx prisma migrate dev --name init

# Apply migrations (production)
npx prisma migrate deploy

# View database in Prisma Studio
npx prisma studio
```

---

## Sample Queries

### Get teacher's rubrics with submission counts

```typescript
const rubrics = await prisma.rubric.findMany({
  where: {
    teacherId: userId
  },
  include: {
    criteria: true,
    _count: {
      select: { submissions: true }
    }
  },
  orderBy: {
    createdAt: 'desc'
  }
});
```

### Get pending submissions for a rubric

```typescript
const pendingSubmissions = await prisma.submission.findMany({
  where: {
    rubricId: rubricId,
    status: 'AWAITING_REVIEW'
  },
  orderBy: {
    createdAt: 'desc'
  }
});
```

### Get submission with feedback

```typescript
const submission = await prisma.submission.findUnique({
  where: {
    id: submissionId
  },
  include: {
    rubric: {
      include: {
        criteria: true
      }
    },
    feedback: true
  }
});
```

### Validate rubric code

```typescript
const rubric = await prisma.rubric.findUnique({
  where: {
    code: code.toUpperCase()
  },
  select: {
    id: true,
    name: true,
    subject: true,
    isActive: true
  }
});
```

---

## Security Considerations

1. **Data Isolation**: Teachers can only access their own rubrics and submissions
2. **Student Privacy**: Student identifiers are display-only, not indexed
3. **Text Cleanup**: Extracted essay text is deleted after 30 days
4. **File Cleanup**: Uploaded files are deleted after 90 days
5. **Cascade Deletes**: Deleting a rubric removes all related submissions and feedback

---

*Related: [BUILD_PLAN.md](./BUILD_PLAN.md) | [API_SPECIFICATION.md](./API_SPECIFICATION.md)*
