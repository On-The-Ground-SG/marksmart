# MarkSmart Implementation Plan

**AI-Powered Essay Feedback for Teachers**

This document provides a complete implementation roadmap for building the MarkSmart application from scratch using GitHub and modern web technologies.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Implementation Phases](#implementation-phases)
5. [Database Schema](#database-schema)
6. [API Endpoints](#api-endpoints)
7. [Frontend Components](#frontend-components)
8. [AI Integration](#ai-integration)
9. [Environment Setup](#environment-setup)
10. [Deployment](#deployment)
11. [Testing Strategy](#testing-strategy)

---

## Project Overview

### What is MarkSmart?

MarkSmart is a web application that helps teachers save time on essay marking by:

1. **Teachers create rubrics** with unique codes (e.g., HST2345)
2. **Students submit essays** using the code
3. **AI generates detailed, multi-level feedback** aligned to the rubric
4. **Teachers review and approve** before release
5. **Students receive actionable feedback** within days, not weeks

### Key Differentiator

Teacher maintains control — AI assists, doesn't replace. All feedback requires teacher approval.

### Success Metrics

| Metric | Target |
|--------|--------|
| Time per essay | 2-3 min (vs 10-20 min manual) |
| Feedback turnaround | 1-3 days (vs 2-4 weeks) |
| AI approval rate | 80%+ without edits |
| Teacher satisfaction | 4+/5 |

---

## Tech Stack

### Recommended Stack

| Layer | Technology | Rationale |
|-------|------------|-----------|
| **Frontend** | Next.js 14 (App Router) | React-based, SSR, excellent DX |
| **Styling** | Tailwind CSS + shadcn/ui | Matches design specs, rapid development |
| **Backend** | Next.js API Routes | Unified codebase, serverless-ready |
| **Database** | PostgreSQL (Supabase) | Relational data, built-in auth |
| **Auth** | Supabase Auth | Email/password, session management |
| **AI** | Anthropic Claude API | High-quality feedback generation |
| **File Storage** | Supabase Storage or Cloudflare R2 | S3-compatible, cost-effective |
| **File Parsing** | pdf-parse, mammoth.js | Extract text from PDF/DOCX |
| **Email** | Resend or SendGrid | Transactional emails |
| **Hosting** | Vercel | Optimized for Next.js |

### Alternative: Full-Stack Framework

If you prefer a simpler setup:
- **T3 Stack**: Next.js + tRPC + Prisma + Tailwind
- **Supabase full-stack**: Use Supabase for DB, Auth, Storage, and Edge Functions

---

## Project Structure

```
marksmart/
├── .github/
│   └── workflows/
│       └── ci.yml                 # GitHub Actions CI/CD
├── prisma/
│   └── schema.prisma              # Database schema
├── public/
│   └── ...                        # Static assets
├── src/
│   ├── app/                       # Next.js App Router
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── register/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── (teacher)/
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx       # T1: Teacher Dashboard
│   │   │   ├── rubrics/
│   │   │   │   ├── page.tsx       # T2: Rubric List
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx   # T3: Create Rubric
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx   # T4: Rubric Detail
│   │   │   │       └── submissions/
│   │   │   │           ├── page.tsx    # T5: Submission List
│   │   │   │           └── [subId]/
│   │   │   │               └── page.tsx # T6: Review Feedback
│   │   │   └── layout.tsx
│   │   ├── (student)/
│   │   │   ├── submit/
│   │   │   │   └── page.tsx       # S1: Enter Code
│   │   │   ├── upload/
│   │   │   │   └── [code]/
│   │   │   │       └── page.tsx   # S2: Upload Essay
│   │   │   ├── status/
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx   # S3: Submission Status
│   │   │   ├── feedback/
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx   # S4: Feedback Report
│   │   │   ├── submissions/
│   │   │   │   └── page.tsx       # S5: My Submissions
│   │   │   └── layout.tsx
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   └── [...nextauth]/
│   │   │   │       └── route.ts
│   │   │   ├── rubrics/
│   │   │   │   ├── route.ts       # GET (list), POST (create)
│   │   │   │   └── [id]/
│   │   │   │       └── route.ts   # GET, PUT, DELETE
│   │   │   ├── submissions/
│   │   │   │   ├── route.ts       # POST (submit essay)
│   │   │   │   └── [id]/
│   │   │   │       ├── route.ts   # GET submission
│   │   │   │       └── feedback/
│   │   │   │           └── route.ts # GET/PUT feedback
│   │   │   ├── feedback/
│   │   │   │   ├── generate/
│   │   │   │   │   └── route.ts   # POST: trigger AI
│   │   │   │   └── approve/
│   │   │   │       └── route.ts   # POST: approve feedback
│   │   │   └── validate-code/
│   │   │       └── route.ts       # POST: check if code exists
│   │   ├── layout.tsx
│   │   └── page.tsx               # Landing page
│   ├── components/
│   │   ├── ui/                    # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── select.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── progress.tsx
│   │   │   ├── skeleton.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── accordion.tsx
│   │   ├── layout/
│   │   │   ├── sidebar.tsx        # Teacher sidebar nav
│   │   │   ├── header.tsx
│   │   │   └── student-nav.tsx    # Student navigation
│   │   ├── rubric/
│   │   │   ├── rubric-card.tsx
│   │   │   ├── rubric-form.tsx    # Multi-step wizard
│   │   │   ├── criterion-row.tsx
│   │   │   └── code-display.tsx
│   │   ├── submission/
│   │   │   ├── submission-card.tsx
│   │   │   ├── status-badge.tsx
│   │   │   └── file-upload.tsx
│   │   ├── feedback/
│   │   │   ├── feedback-editor.tsx
│   │   │   ├── feedback-report.tsx
│   │   │   ├── overall-summary.tsx
│   │   │   ├── criteria-breakdown.tsx
│   │   │   └── detailed-feedback.tsx
│   │   └── common/
│   │       ├── loading-spinner.tsx
│   │       ├── empty-state.tsx
│   │       └── error-boundary.tsx
│   ├── lib/
│   │   ├── db.ts                  # Database client (Prisma)
│   │   ├── auth.ts                # Auth utilities
│   │   ├── claude.ts              # Claude API client
│   │   ├── file-parser.ts         # PDF/DOCX text extraction
│   │   ├── code-generator.ts      # Generate unique 6-char codes
│   │   ├── email.ts               # Email sending utilities
│   │   └── utils.ts               # General utilities
│   ├── hooks/
│   │   ├── use-auth.ts
│   │   ├── use-rubrics.ts
│   │   └── use-submissions.ts
│   └── types/
│       └── index.ts               # TypeScript types
├── .env.example
├── .env.local                     # Local environment variables
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## Implementation Phases

### Phase 1: Foundation (Week 1-2)

**Goal:** Set up project infrastructure and authentication

#### Tasks:

1. **Project Setup**
   - [ ] Initialize Next.js project with TypeScript
   - [ ] Install and configure Tailwind CSS
   - [ ] Set up shadcn/ui components
   - [ ] Configure ESLint and Prettier
   - [ ] Set up Git repository

2. **Database Setup**
   - [ ] Create Supabase project
   - [ ] Define Prisma schema (see DATABASE_SCHEMA.md)
   - [ ] Run initial migrations
   - [ ] Set up database connection

3. **Authentication**
   - [ ] Configure Supabase Auth
   - [ ] Create login page
   - [ ] Create registration page (teacher/student role selection)
   - [ ] Implement protected routes
   - [ ] Create forgot password flow

4. **Layout Components**
   - [ ] Build teacher sidebar navigation
   - [ ] Build student navigation
   - [ ] Create common layout components
   - [ ] Implement responsive design

**Deliverable:** Working auth flow with role-based routing

---

### Phase 2: Core Flow - Teacher (Week 2-3)

**Goal:** Teacher can create rubrics and view submissions

#### Tasks:

1. **Teacher Dashboard (T1)**
   - [ ] Build dashboard page with stats cards
   - [ ] Implement pending reviews count
   - [ ] Create recent activity feed
   - [ ] Add quick action buttons

2. **Rubric List (T2)**
   - [ ] Build rubric list page
   - [ ] Implement subject filtering
   - [ ] Add sorting options
   - [ ] Create rubric card component
   - [ ] Handle empty state

3. **Create Rubric Wizard (T3)**
   - [ ] Build 3-step form wizard
   - [ ] Step 1: Basic info (name, subject, description)
   - [ ] Step 2: Criteria (dynamic add/remove, weighting validation)
   - [ ] Step 3: Custom instructions
   - [ ] Generate unique 6-character code on save
   - [ ] Show success modal with code

4. **Rubric Detail (T4)**
   - [ ] Display rubric information
   - [ ] Show associated submissions
   - [ ] Allow editing rubric (if no submissions)
   - [ ] Copy code functionality

5. **Submission List (T5)**
   - [ ] List all submissions for a rubric
   - [ ] Filter by status
   - [ ] Show student identifier, date, status
   - [ ] Click to review

**Deliverable:** Teacher can create rubrics, get codes, and see submissions

---

### Phase 3: Core Flow - Student (Week 3-4)

**Goal:** Student can submit essays and view status

#### Tasks:

1. **Enter Code (S1)**
   - [ ] Build code entry page
   - [ ] Validate code exists via API
   - [ ] Handle invalid code error
   - [ ] Navigate to upload on success

2. **Upload Essay (S2)**
   - [ ] Display assignment info (from code)
   - [ ] Build file upload component (drag & drop)
   - [ ] Validate file type (PDF, DOCX) and size (10MB)
   - [ ] Optional student name/ID field
   - [ ] Submit and redirect to status

3. **File Processing**
   - [ ] Extract text from PDF using pdf-parse
   - [ ] Extract text from DOCX using mammoth.js
   - [ ] Store extracted text in database
   - [ ] Handle extraction errors gracefully

4. **Submission Status (S3)**
   - [ ] Show current status (Processing, Awaiting Review, Ready)
   - [ ] Auto-refresh status
   - [ ] Link to feedback report when ready

5. **My Submissions (S5)**
   - [ ] List all student's submissions
   - [ ] Show status for each
   - [ ] Click to view status/feedback

**Deliverable:** Student can submit essays and track status

---

### Phase 4: AI Integration (Week 4-5)

**Goal:** AI generates quality feedback based on rubric

#### Tasks:

1. **Claude API Integration**
   - [ ] Set up Claude API client
   - [ ] Implement rate limiting and retry logic
   - [ ] Handle API errors gracefully

2. **Feedback Generation**
   - [ ] Build prompt template (see AI_PROMPTS.md)
   - [ ] Send essay + rubric to Claude
   - [ ] Parse structured JSON response
   - [ ] Store feedback in database
   - [ ] Update submission status to "Awaiting Review"

3. **Background Processing**
   - [ ] Trigger feedback generation on submission
   - [ ] Show "Processing" status with progress indicator
   - [ ] Handle timeout (>60 seconds)
   - [ ] Implement queue system for high load (optional)

4. **Feedback Data Structure**
   - [ ] Overall grade and summary
   - [ ] Strengths and improvements lists
   - [ ] Criteria scores with explanations
   - [ ] Paragraph-level feedback
   - [ ] Sentence annotations (optional)

**Deliverable:** AI generates structured feedback for submissions

---

### Phase 5: Review & Release (Week 5-6)

**Goal:** Teacher reviews, edits, and releases feedback

#### Tasks:

1. **Review Feedback Screen (T6)**
   - [ ] Split view: essay (left) + feedback (right)
   - [ ] Read-only essay display with paragraph numbers
   - [ ] Editable feedback sections
   - [ ] Inline editing for all feedback text
   - [ ] Auto-save edits

2. **Approval Flow**
   - [ ] "Approve & Release" button
   - [ ] Confirmation dialog
   - [ ] Update status to "Feedback Ready"
   - [ ] Store approval timestamp and approver

3. **Regenerate Feedback**
   - [ ] "Regenerate" button
   - [ ] Confirmation dialog
   - [ ] Trigger new AI generation
   - [ ] Show loading state

4. **Navigation**
   - [ ] Previous/Next submission buttons
   - [ ] Unsaved changes warning
   - [ ] Back to submission list

5. **Student Feedback Report (S4)**
   - [ ] Overall summary card (grade, strengths, improvements)
   - [ ] Rubric breakdown with progress bars
   - [ ] Detailed feedback (collapsible)
   - [ ] Annotated essay view (collapsible)
   - [ ] Responsive layout

**Deliverable:** Complete end-to-end flow working

---

### Phase 6: Polish & Testing (Week 6-7)

**Goal:** Production-ready application

#### Tasks:

1. **Error Handling**
   - [ ] Add error boundaries
   - [ ] Implement toast notifications
   - [ ] Handle network errors gracefully
   - [ ] Add loading skeletons

2. **Performance**
   - [ ] Optimize database queries
   - [ ] Add caching where appropriate
   - [ ] Lazy load components
   - [ ] Optimize bundle size

3. **Testing**
   - [ ] Write unit tests for critical functions
   - [ ] Test all user flows manually
   - [ ] Cross-browser testing
   - [ ] Mobile/tablet responsiveness

4. **Email Notifications (V1.0)**
   - [ ] Set up email service
   - [ ] "Feedback Ready" notification to students
   - [ ] Email templates

5. **Security Review**
   - [ ] Verify auth on all API routes
   - [ ] Ensure data isolation (teachers see only own data)
   - [ ] Validate all inputs
   - [ ] Review file upload security

6. **Documentation**
   - [ ] Update README with setup instructions
   - [ ] Document API endpoints
   - [ ] Create user guide

**Deliverable:** Production-ready MVP

---

## Database Schema

See [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) for complete schema definition.

### Entity Relationship Summary

```
User (1) ──────< (M) Rubric (1) ──────< (M) Criterion
                        │
                        │ (1)
                        │
                        ▼ (M)
                   Submission (1) ──────< (1) Feedback
```

---

## API Endpoints

See [API_SPECIFICATION.md](./API_SPECIFICATION.md) for complete API documentation.

### Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/rubrics | List teacher's rubrics |
| POST | /api/rubrics | Create new rubric |
| GET | /api/rubrics/[id] | Get rubric details |
| PUT | /api/rubrics/[id] | Update rubric |
| DELETE | /api/rubrics/[id] | Delete rubric |
| POST | /api/validate-code | Check if code exists |
| POST | /api/submissions | Submit essay |
| GET | /api/submissions/[id] | Get submission details |
| GET | /api/submissions/[id]/feedback | Get feedback |
| PUT | /api/submissions/[id]/feedback | Update feedback |
| POST | /api/feedback/generate | Trigger AI generation |
| POST | /api/feedback/approve | Approve and release |

---

## Frontend Components

### Design System

Colors, typography, and spacing are defined in the design documentation. Key values:

```typescript
// tailwind.config.ts
const colors = {
  primary: '#2563EB',      // Blue - main actions
  secondary: '#0891B2',    // Cyan - supporting
  accent: '#F59E0B',       // Amber - highlights
  success: '#10B981',      // Green
  warning: '#F59E0B',      // Amber
  error: '#EF4444',        // Red
  background: '#F8FAFC',   // Slate-50
  surface: '#FFFFFF',      // White
  border: '#E2E8F0',       // Slate-200
  textPrimary: '#1E293B',  // Slate-800
  textSecondary: '#64748B' // Slate-500
}
```

### Key Components to Build

| Component | Location | Priority |
|-----------|----------|----------|
| Button (variants) | ui/button.tsx | High |
| Card | ui/card.tsx | High |
| Input, Textarea, Select | ui/form.tsx | High |
| Badge (status) | ui/badge.tsx | High |
| File Upload | submission/file-upload.tsx | High |
| Rubric Card | rubric/rubric-card.tsx | High |
| Feedback Editor | feedback/feedback-editor.tsx | High |
| Sidebar | layout/sidebar.tsx | High |
| Progress Bar | ui/progress.tsx | Medium |
| Skeleton Loader | ui/skeleton.tsx | Medium |
| Toast | ui/toast.tsx | Medium |
| Modal/Dialog | ui/dialog.tsx | Medium |
| Accordion | ui/accordion.tsx | Medium |

---

## AI Integration

### Claude API Setup

```typescript
// src/lib/claude.ts
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function generateFeedback(essay: string, rubric: Rubric) {
  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4000,
    temperature: 0.3,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: buildUserPrompt(essay, rubric)
      }
    ]
  });

  return parseFeedbackResponse(response);
}
```

### Prompt Templates

See [AI_PROMPTS.md](./AI_PROMPTS.md) for complete prompt templates, including:
- System prompt for feedback generation
- Subject-specific additions (History, Literature, Geography, etc.)
- Response JSON schema
- Error handling prompts

### Cost Estimation

| Component | Tokens | Cost |
|-----------|--------|------|
| Input (prompt + essay) | ~2,400 | $0.007 |
| Output (feedback) | ~2,000 | $0.030 |
| **Total per essay** | | **~$0.037** |

---

## Environment Setup

### Required Environment Variables

```bash
# .env.local

# Database (Supabase)
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."

# Supabase
NEXT_PUBLIC_SUPABASE_URL="https://xxx.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJ..."
SUPABASE_SERVICE_ROLE_KEY="eyJ..."

# Claude API
ANTHROPIC_API_KEY="sk-ant-..."

# Email (Resend)
RESEND_API_KEY="re_..."

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Setup Steps

1. **Clone repository**
   ```bash
   git clone https://github.com/your-username/marksmart.git
   cd marksmart
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your values
   ```

4. **Set up database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```

---

## Deployment

### Vercel Deployment

1. **Connect GitHub repository to Vercel**
2. **Configure environment variables in Vercel dashboard**
3. **Deploy**

### CI/CD with GitHub Actions

```yaml
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run lint
      - run: npm run build
```

### Production Checklist

- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] SSL enabled (automatic with Vercel)
- [ ] Error monitoring set up (Sentry)
- [ ] Analytics configured
- [ ] Email service verified
- [ ] Claude API key valid and funded

---

## Testing Strategy

### Unit Tests

```bash
npm run test
```

Test coverage for:
- Code generator (unique 6-char codes)
- File parser (PDF/DOCX extraction)
- Feedback response parsing
- Validation functions

### Integration Tests

- API endpoint testing with Supertest
- Database operations with test database

### E2E Tests (Optional)

Playwright or Cypress for:
- Teacher rubric creation flow
- Student submission flow
- Review and approval flow

### Manual Testing Checklist

| Scenario | Priority | Pass? |
|----------|----------|-------|
| Teacher registers and logs in | High | [ ] |
| Teacher creates rubric (all validations) | High | [ ] |
| Teacher copies and shares code | High | [ ] |
| Student enters valid code | High | [ ] |
| Student uploads PDF essay | High | [ ] |
| Student uploads DOCX essay | High | [ ] |
| AI generates feedback | High | [ ] |
| Teacher reviews feedback | High | [ ] |
| Teacher edits feedback | High | [ ] |
| Teacher approves feedback | High | [ ] |
| Student views feedback report | High | [ ] |
| Invalid code shows error | Medium | [ ] |
| Invalid file type rejected | Medium | [ ] |
| File too large rejected | Medium | [ ] |
| Session timeout handled | Low | [ ] |

---

## Related Documents

- [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) - Complete database schema
- [API_SPECIFICATION.md](./API_SPECIFICATION.md) - API endpoint documentation
- [AI_PROMPTS.md](./AI_PROMPTS.md) - AI prompt templates (from doc 11)

## Reference Documents (Design Kit)

- 01-problem-definition-ai-marking-assistant.md
- 02-user-personas-ai-marking-assistant.md
- 03-solution-ideation-ai-marking-assistant.md
- 04-feature-scoping-ai-marking-assistant.md
- 05-app-structure-ai-marking-assistant.md
- 06-user-flows-ai-marking-assistant.md
- 07-ui-components-ai-marking-assistant.md
- 08-screen-specifications-ai-marking-assistant.md
- 09-technical-considerations-ai-marking-assistant.md
- 10-project-checklist-ai-marking-assistant.md
- 11-ai-prompt-templates.md

---

*Last updated: January 2026*
