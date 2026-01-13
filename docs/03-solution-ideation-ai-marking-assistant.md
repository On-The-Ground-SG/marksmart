# 03 - Solution Ideation: AI Marking Assistant

*Generate possibilities before committing to one*

---

## How Might We... (HMW)

### Core HMW Questions

| HMW Question | Priority |
|--------------|----------|
| How might we help teachers provide detailed feedback **without** spending 10+ minutes per essay? | High |
| How might we reduce the time from submission to feedback return from weeks to days? | High |
| How might we maintain feedback consistency even when marking essay #140? | High |
| How might we give teachers visibility into class-wide patterns and gaps? | Medium |
| How might we help students understand feedback **specifically** rather than generically? | Medium |
| How might we handle handwritten essays without creating extra work for teachers? | Medium |
| How might we give teachers **control** over AI-generated feedback so they trust it? | High |

### Reframe the Problem

**Amplify:** If we made marking WORSE, what would that look like?
- AI generates feedback teachers can't modify → Loss of professional authority
- Generic feedback that applies to any essay → Students learn nothing
- Feedback arrives even later → Students have completely forgotten
- No connection between rubric and feedback → Incoherent grades

**Reverse these to find requirements:**
- Teachers MUST be able to review and edit all feedback
- Feedback MUST reference specific parts of the student's work
- System MUST be fast enough to return feedback within 1-3 days
- Feedback MUST align precisely with teacher-defined rubrics

---

## The Selected Solution Concept

### Concept Name: "MarkSmart" — Code-Based AI Marking Assistant

**One-liner:** 
Teachers create rubrics with unique codes; students submit work using codes; AI generates detailed, multi-level feedback that teachers review and approve.

**Core Innovation:**
The **code-based rubric system** separates concerns cleanly:
- **Teachers** own the criteria (create, customize, control)
- **Students** simply enter a code (no rubric exposure until feedback)
- **AI** applies the criteria consistently (no fatigue, no bias)
- **Teacher review** maintains authority (AI suggests, human approves)

---

## How It Works (User Journey)

### Teacher Flow

```
1. CREATE RUBRIC
   Teacher defines marking criteria for an assignment
   ├── Subject: History / Literature / Geography / etc.
   ├── Criteria: Evidence use, Argument structure, Historical accuracy...
   ├── Weightings: How important is each criterion?
   ├── Custom instructions: "Watch for source bias understanding"
   └── SAVE → Generates unique CODE (e.g., "HST2345")

2. SHARE CODE
   Teacher tells students: "Submit using code HST2345"

3. REVIEW SUBMISSIONS
   When students submit:
   ├── AI processes essay (OCR if needed)
   ├── AI generates multi-level feedback based on rubric
   ├── Teacher reviews AI feedback in dashboard
   ├── Teacher can APPROVE, EDIT, or REGENERATE feedback
   └── Teacher releases feedback to students

4. VIEW ANALYTICS
   Teacher sees:
   ├── Individual student reports
   ├── Class-wide patterns ("80% struggled with sourcing")
   └── Common errors and suggested teaching focus
```

### Student Flow

```
1. ENTER CODE
   Student enters teacher's code (e.g., "HST2345")
   
2. UPLOAD WORK
   Student uploads essay:
   ├── Typed: PDF, DOCX, Google Doc link
   └── Handwritten: Photo or scanned PDF
   
3. WAIT FOR FEEDBACK
   (AI processes immediately, but teacher review may take 1-2 days)
   
4. RECEIVE FEEDBACK REPORT
   Student gets:
   ├── Overall grade/score
   ├── Sentence-level annotations
   ├── Paragraph-level summaries
   ├── Section-level analysis
   ├── Rubric criteria breakdown
   ├── Alternative approaches suggested
   └── Model answer (if teacher enabled)
```

---

## Key Features (Detailed)

### 1. Code-Based Rubric System

**How it works:**
- Teacher creates a rubric → System generates unique code (e.g., "HST2345")
- Student enters code when uploading → System knows which rubric to apply
- Rubrics can be reused across classes and semesters

**Why it's valuable:**
- Students can't see rubric before submitting (prevents "gaming")
- Teacher maintains control over criteria
- Easy to share: "Just enter code HST2345"
- Rubrics are portable across assignments

**Rubric Structure:**
```
RUBRIC: HST2345
├── Subject: History
├── Assignment Type: Source-Based Question
├── Criteria:
│   ├── Source Analysis (30%)
│   │   ├── Identifies purpose
│   │   ├── Considers context
│   │   └── Evaluates reliability
│   ├── Historical Knowledge (30%)
│   │   ├── Relevant facts cited
│   │   └── Accuracy of information
│   ├── Argument Structure (25%)
│   │   ├── Clear thesis
│   │   ├── Logical flow
│   │   └── Supported conclusions
│   └── Writing Quality (15%)
│       ├── Grammar and spelling
│       └── Clarity of expression
├── Custom Instructions:
│   └── "Focus on whether students identify source bias"
└── Model Answer: (optional) [Attached]
```

---

### 2. Multi-Level Feedback Analysis

**Feedback happens at 3 levels:**

**Sentence Level:**
- Grammar and spelling errors
- Unclear phrasing
- Missing evidence where claimed

*Example:*
> "This claim about trade routes **lacks supporting evidence**. Consider citing specific trade goods or volume data from Source B."

**Paragraph Level:**
- Topic sentence clarity
- Evidence integration
- Paragraph coherence

*Example:*
> "This paragraph attempts to discuss both trade AND cultural exchange, but **jumps between topics without clear transitions**. Consider splitting into two focused paragraphs."

**Section/Overall Level:**
- Argument structure
- Rubric criterion assessment
- Areas of strength and weakness

*Example:*
> "**Source Analysis: 7/10** — You correctly identify the author's purpose but don't consider how the 1920s context might bias their view of colonial trade."

---

### 3. OCR for Handwritten Essays

**Technical approach:**
- Use AI vision models (e.g., Claude's vision, GPT-4V, or dedicated OCR) to transcribe handwriting
- Provide confidence scores for unclear sections
- Allow teacher to verify uncertain transcriptions

**Handwriting quality feedback:**
- If handwriting is messy, note this separately
- "Readability: 3/5 — Some words were difficult to interpret. Clearer handwriting would ensure your ideas are understood."

**Fallback handling:**
- If word is unreadable: [UNCLEAR: "???"] with best guess
- Teacher can override transcription before feedback generation

---

### 4. Class-Wide Analytics

**For individual teachers:**
- Which rubric criteria does the class struggle with most?
- Common error patterns (e.g., "15 students made the same evidence mistake")
- Grade distribution
- Improvement trends over time

**For department heads (V1.1):**
- Cross-class comparisons
- Rubric effectiveness analysis
- Department-wide gap identification

---

### 5. Model Answer Generation

**What it is:**
- AI generates an "ideal" answer based on the rubric
- Shows students what excellence looks like
- Teacher can edit or provide their own model

**Why it helps:**
- Students often say "I don't know what you want"
- Seeing excellence demystifies expectations
- Can be shown AFTER feedback (not before) to prevent copying

---

### 6. Alternative Approaches Suggestion

**What it is:**
- After showing what was wrong, AI suggests what COULD have been done differently
- "Your essay argued chronologically. An alternative approach would be thematic..."

**Why it helps:**
- Moves beyond "what's wrong" to "what's possible"
- Promotes deeper learning and creative thinking
- Shows writing is about choices, not just rules

---

## Concept Evaluation

### Why This Concept Wins

| Criteria | Score (1-5) | Reasoning |
|----------|-------------|-----------|
| Solves core problem (time savings) | 5 | AI does the heavy lifting; teacher just reviews |
| User would adopt it | 4 | Code system is simple; review step maintains trust |
| Technically feasible | 4 | Uses existing AI/OCR tech; main risk is OCR accuracy |
| Within budget/timeline | 4 | MVP is achievable; AI API costs manageable |
| Scalable/maintainable | 4 | Code system scales naturally |
| Competitive advantage | 5 | Code-based rubric system is unique in market |

### What We're Intentionally NOT Building (V1)

| Feature | Why Excluded |
|---------|--------------|
| Real-time writing feedback (during typing) | Scope creep; focus on post-submission first |
| LMS integration | Adds complexity; standalone first |
| Automated grade calculation | Teachers should retain grading authority |
| Plagiarism detection | Existing tools do this; integrate later |
| Student-to-student comparison | Privacy concerns; not core value |

---

## Privacy & Data Design

### Key Privacy Principles

| Principle | Implementation |
|-----------|----------------|
| **Minimal storage** | Essays processed, feedback generated, then essay text deleted (only metadata kept) |
| **No name in database** | Student names shown in UI but NOT stored long-term; use anonymous IDs |
| **Teacher controls data** | Teachers can delete student submissions anytime |
| **Transparent AI use** | Clear disclosure that AI assists (not replaces) teacher judgment |

### Data Flow

```
Student uploads essay
        ↓
Essay processed (OCR if needed)
        ↓
AI generates feedback (references rubric)
        ↓
Teacher reviews feedback
        ↓
Feedback released to student
        ↓
Essay text DELETED after 30 days
(Only feedback and metadata retained)
```

---

## MVP Feature Scope

### Must Have (MVP)

1. ✅ Teacher rubric creation with codes
2. ✅ Student essay upload (typed files)
3. ✅ AI feedback generation (multi-level)
4. ✅ Teacher review/edit interface
5. ✅ Student feedback report view
6. ✅ Basic class list view for teacher

### Should Have (V1.0)

1. ⬜ Handwritten essay OCR support
2. ⬜ Model answer generation
3. ⬜ Alternative approaches suggestion
4. ⬜ Basic class analytics

### Could Have (V1.1+)

1. ⬜ Department admin features
2. ⬜ Cross-class analytics
3. ⬜ Rubric templates library
4. ⬜ LMS integrations
5. ⬜ Mobile app

---

## Technical Architecture (High Level)

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (Web)                        │
│  ┌──────────┐  ┌──────────────┐  ┌──────────────────┐   │
│  │ Teacher  │  │   Student    │  │  Admin (future)  │   │
│  │   UI     │  │     UI       │  │       UI         │   │
│  └──────────┘  └──────────────┘  └──────────────────┘   │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                    BACKEND (API)                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │    Auth      │  │   Rubric     │  │  Submission  │   │
│  │   Service    │  │   Service    │  │   Service    │   │
│  └──────────────┘  └──────────────┘  └──────────────┘   │
│                                                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │   Feedback   │  │  Analytics   │  │    File      │   │
│  │   Service    │  │   Service    │  │   Storage    │   │
│  └──────────────┘  └──────────────┘  └──────────────┘   │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                 EXTERNAL SERVICES                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │  AI/LLM API  │  │   OCR API    │  │   Database   │   │
│  │  (Claude)    │  │   (Vision)   │  │  (Postgres)  │   │
│  └──────────────┘  └──────────────┘  └──────────────┘   │
└─────────────────────────────────────────────────────────┘
```

---

## Risk Analysis

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| AI feedback quality not good enough | Medium | High | Extensive prompt engineering; teacher review as safety net |
| OCR can't read messy handwriting | Medium | Medium | Confidence scores; teacher override; handwriting criterion |
| Teachers don't trust AI feedback | Medium | High | Mandatory review step; transparency about AI role |
| High AI API costs at scale | Medium | Medium | Batch processing; caching; tiered pricing |
| Privacy concerns from schools | Low | High | Clear data policies; minimal storage; no names in DB |
| Competitor launches similar feature | Medium | Medium | Code-based system is defensible; move fast |

---

## Validation Before Proceeding

- [x] Solution directly addresses the defined problem (time + quality)
- [x] Primary persona (teacher) would understand and use this
- [x] Core value is clear and compelling (save time, maintain quality)
- [x] We can build an MVP within constraints (using existing AI/OCR)
- [x] We've considered alternatives and this is best fit

---

*Previous: [02-user-personas.md](02-user-personas.md) | Next: [04-feature-scoping.md](04-feature-scoping.md)*
