# 04 - Feature Scoping: AI Marking Assistant

*Define what to build, in what order*

---

## Solution Summary

**Selected Concept:** MarkSmart — Code-Based AI Marking Assistant

**Core Value Proposition:**
> Teachers create rubric codes; students submit work using codes; AI generates detailed multi-level feedback that teachers review before releasing — **saving 70-80% of marking time while maintaining feedback quality**.

---

## Feature Brainstorm

*ALL possible features (before prioritizing)*

| # | Feature | User Benefit | Complexity |
|---|---------|--------------|------------|
| 1 | Teacher rubric creation | Customizable marking criteria | M |
| 2 | Unique rubric codes | Easy assignment linking | S |
| 3 | Student essay upload (typed) | Simple submission | S |
| 4 | Student essay upload (handwritten/OCR) | Handles real exam conditions | L |
| 5 | AI feedback generation | Saves marking time | L |
| 6 | Multi-level feedback (sentence/para/section) | Detailed, actionable feedback | L |
| 7 | Teacher review interface | Maintains teacher control | M |
| 8 | Teacher edit/modify feedback | Personalization capability | M |
| 9 | Student feedback report view | Clear feedback delivery | M |
| 10 | Class submission list view | Teacher workflow management | S |
| 11 | Class-wide analytics | Identify common gaps | M |
| 12 | Model answer generation | Shows students excellence | M |
| 13 | Alternative approaches suggestion | Promotes deeper learning | M |
| 14 | Rubric templates library | Faster rubric creation | M |
| 15 | Subject-specific pre-built rubrics | Quick start for teachers | M |
| 16 | Department admin dashboard | School-level management | L |
| 17 | Cross-class analytics | Department insights | L |
| 18 | LMS integration (Google Classroom) | Seamless workflow | L |
| 19 | Plagiarism check integration | Academic integrity | M |
| 20 | Student progress tracking | Growth over time | M |
| 21 | Bulk essay upload | Process entire class at once | M |
| 22 | Export feedback to PDF | Print/share capability | S |
| 23 | Handwriting quality assessment | Separate penmanship feedback | S |
| 24 | Email notifications | Alert when feedback ready | S |
| 25 | Mobile-responsive design | Flexible access | M |

---

## MoSCoW Prioritization

### Must Have (MVP)
*Without these, the app doesn't solve the core problem*

| Feature | Why Essential | Acceptance Criteria |
|---------|---------------|---------------------|
| **Teacher rubric creation** | Core functionality — teachers define criteria | Teacher can create rubric with multiple criteria, weightings, and custom instructions |
| **Unique rubric codes** | Links students to correct rubric | System generates unique code; student can enter code to connect |
| **Student essay upload (typed)** | Primary input method | Support PDF, DOCX upload; file size up to 10MB |
| **AI feedback generation** | Core value proposition | AI produces coherent, rubric-aligned feedback within 60 seconds |
| **Multi-level feedback** | Differentiation — detailed analysis | Feedback includes sentence annotations, paragraph summaries, and overall assessment |
| **Teacher review interface** | Trust requirement — teacher must approve | Teacher sees AI feedback, can approve/reject/edit before release |
| **Student feedback report view** | Delivers value to students | Student can view organized feedback with clear navigation |
| **Class submission list** | Basic workflow management | Teacher sees all submissions for a rubric code with status |
| **Basic auth (teacher/student)** | Access control | Separate teacher and student logins; teacher cannot see other teachers' data |

### Should Have (V1.0 release)
*Important but can wait for polish release*

| Feature | Why Important | Dependency |
|---------|---------------|------------|
| **Handwritten essay OCR** | Many exams are handwritten | Requires OCR API integration |
| **Model answer generation** | Students want to see excellence | Requires AI capability |
| **Basic class analytics** | Teachers need to see patterns | Requires data aggregation |
| **Export feedback to PDF** | Teachers need to print/share | Requires PDF generation |
| **Email notifications** | UX improvement | Requires email service |

### Could Have (V1.1 Future)
*Nice to have if time/budget allows*

| Feature | User Request? | Effort |
|---------|---------------|--------|
| Alternative approaches suggestion | TBD | M |
| Subject-specific pre-built rubrics | Likely | M |
| Rubric templates library | Likely | M |
| Student progress tracking | Likely | M |
| Bulk essay upload | Maybe | M |
| Mobile app | Maybe | L |

### Won't Have (Out of Scope)
*Explicitly not building these*

| Feature | Why Excluded |
|---------|--------------|
| Real-time writing feedback | Too complex; focus on post-submission |
| LMS integration | Adds complexity; standalone first |
| Plagiarism detection | Other tools do this well; integrate later |
| Department admin dashboard | Enterprise feature; not MVP |
| Cross-class analytics | Requires multiple classes; V2 feature |
| Automated grade assignment | Teacher must retain grading authority |

---

## MVP Definition

### The Single Most Important Flow

*What's the ONE thing users must be able to do?*

> **Teacher** can **create a rubric**, share the code, and **review AI-generated feedback** for student submissions in **5-10 minutes per class** (instead of 2-5 hours).

### MVP Feature Set

| Feature | Included | Notes |
|---------|----------|-------|
| Teacher creates rubric with code | ☑ | Core |
| Student uploads typed essay | ☑ | PDF/DOCX only for MVP |
| AI generates multi-level feedback | ☑ | Core value |
| Teacher reviews/edits feedback | ☑ | Trust requirement |
| Student views feedback report | ☑ | Value delivery |
| Class submission list | ☑ | Basic workflow |
| Basic authentication | ☑ | Teacher vs student access |
| Handwritten OCR | ☐ | V1.0, not MVP |
| Model answer | ☐ | V1.0, not MVP |
| Class analytics | ☐ | V1.0, not MVP |

### What MVP Does NOT Include

*Be explicit about what's cut*

- ❌ Handwritten essay support (OCR) — typed essays only for MVP
- ❌ Model answer generation — teachers must provide their own initially
- ❌ Class-wide analytics — individual feedback only
- ❌ Alternative approaches — straight feedback only
- ❌ Progress tracking — single submission view
- ❌ Bulk upload — one essay at a time
- ❌ Mobile app — web only

---

## Feature Cards (MVP)

### Feature 1: Teacher Rubric Creation

**User Story:**
> As a **teacher**, I want to **create a custom rubric with my marking criteria**, so that **the AI knows exactly what standards to apply when generating feedback**.

**Acceptance Criteria:**
- [ ] Teacher can add rubric title and description
- [ ] Teacher can select subject type (History, Literature, Geography, Social Studies, English)
- [ ] Teacher can add multiple criteria (up to 10)
- [ ] Each criterion has: name, description, weighting (%)
- [ ] Weightings must total 100%
- [ ] Teacher can add custom instructions (free text, up to 500 words)
- [ ] On save, system generates unique 6-character code (letters + numbers)
- [ ] Teacher can copy code to share with students

**Edge Cases:**
- What if teacher forgets to add criteria? → Minimum 1 criterion required
- What if weightings don't add up to 100%? → Show error, prevent save
- What if code collision? → System ensures uniqueness

**Dependencies:**
- Requires: Database for rubric storage
- Blocks: AI feedback generation (needs rubric to reference)

---

### Feature 2: Student Essay Upload

**User Story:**
> As a **student**, I want to **upload my essay using my teacher's code**, so that **I can receive detailed feedback on my work**.

**Acceptance Criteria:**
- [ ] Student enters 6-character rubric code
- [ ] System validates code exists and is active
- [ ] Student can upload PDF or DOCX file (up to 10MB)
- [ ] Student can enter optional identifier (name/ID — for display only, not stored permanently)
- [ ] System confirms successful upload
- [ ] Student can view submission status (Processing / Awaiting Review / Feedback Ready)

**Edge Cases:**
- What if code is invalid? → Show error "Code not found. Check with your teacher."
- What if file too large? → Show error "File exceeds 10MB limit"
- What if file is corrupted? → Show error "Unable to read file. Please try another format."
- What if student submits twice to same code? → Allow (teacher sees both as separate submissions)

**Dependencies:**
- Requires: Rubric code system
- Blocks: AI feedback generation

---

### Feature 3: AI Feedback Generation

**User Story:**
> As a **teacher**, I want the **AI to automatically generate detailed feedback based on my rubric**, so that **I don't have to write feedback from scratch for every essay**.

**Acceptance Criteria:**
- [ ] System extracts text from uploaded PDF/DOCX
- [ ] System sends essay text + rubric to AI (Claude API)
- [ ] AI generates feedback at 3 levels:
  - Sentence-level: Specific comments on grammar, evidence, clarity
  - Paragraph-level: Topic coherence, structure assessment
  - Overall: Rubric criteria breakdown with scores and explanations
- [ ] Feedback generation completes within 60 seconds
- [ ] Feedback is stored and linked to submission
- [ ] Submission status updates to "Awaiting Review"

**Edge Cases:**
- What if essay is too long (>5000 words)? → Truncate or chunk processing
- What if AI API fails? → Retry 3 times, then show error to teacher
- What if essay is in wrong language? → AI should flag for teacher review
- What if essay is mostly blank? → AI generates feedback noting insufficient content

**Dependencies:**
- Requires: Essay text extraction, AI API integration
- Blocks: Teacher review interface

---

### Feature 4: Teacher Review Interface

**User Story:**
> As a **teacher**, I want to **review and edit AI-generated feedback before releasing it to students**, so that **I maintain quality control and can add personal touches**.

**Acceptance Criteria:**
- [ ] Teacher sees list of submissions awaiting review
- [ ] Teacher can click to view individual submission with AI feedback
- [ ] Teacher sees: Student identifier, essay preview, AI feedback (all 3 levels)
- [ ] Teacher can APPROVE feedback (releases to student as-is)
- [ ] Teacher can EDIT any part of feedback before approving
- [ ] Teacher can REGENERATE feedback (triggers new AI generation)
- [ ] Teacher can add personal comments (appended to AI feedback)
- [ ] After approval, submission status changes to "Feedback Ready"

**Edge Cases:**
- What if teacher edits but doesn't save? → Prompt "You have unsaved changes"
- What if teacher wants to reject submission entirely? → Allow "Request Resubmission" action
- What if teacher approves accidentally? → Allow "Unreleased" action within 24 hours

**Dependencies:**
- Requires: AI feedback generation
- Blocks: Student feedback view

---

### Feature 5: Student Feedback Report View

**User Story:**
> As a **student**, I want to **view my feedback in a clear, organized format**, so that **I understand exactly what to improve and how**.

**Acceptance Criteria:**
- [ ] Student can see feedback report when status is "Feedback Ready"
- [ ] Report shows:
  - Overall score/assessment summary
  - Rubric criteria breakdown (each criterion with score and explanation)
  - Detailed feedback organized by section (Sentence → Paragraph → Overall)
  - Original essay with inline annotations highlighted
- [ ] Student can navigate between sections easily
- [ ] Report is readable on desktop and tablet (mobile responsive nice-to-have)
- [ ] Student can download/print feedback as PDF (V1.0)

**Edge Cases:**
- What if student loses link? → Can re-enter code and see previous submissions
- What if feedback is very long? → Collapsible sections with expand/collapse

**Dependencies:**
- Requires: Teacher approval
- Blocks: None (end of flow)

---

### Feature 6: Class Submission List (Teacher View)

**User Story:**
> As a **teacher**, I want to **see all submissions for a specific rubric code**, so that **I can manage my marking workflow efficiently**.

**Acceptance Criteria:**
- [ ] Teacher can view list of all rubric codes they've created
- [ ] Clicking a rubric code shows all submissions
- [ ] Each submission shows: Student identifier, submission date, status
- [ ] Status types: Processing, Awaiting Review, Feedback Ready
- [ ] Teacher can filter by status
- [ ] Teacher can sort by date or name

**Edge Cases:**
- What if no submissions yet? → Show "No submissions yet. Share your code with students."
- What if many submissions (100+)? → Pagination

**Dependencies:**
- Requires: Rubric system, submission system
- Blocks: None

---

## Effort vs. Impact Matrix

```
HIGH IMPACT
    │
    │  [Quick Wins]          │    [Major Projects]
    │  • Rubric codes        │    • AI feedback generation
    │  • Class submission    │    • Multi-level analysis
    │    list                │    • Teacher review interface
    │  • Basic auth          │    
    │                        │    
────┼────────────────────────┼─────────────────────────────
    │                        │
    │  [Fill-Ins]            │    [Time Sinks]
    │  • Email notifications │    • LMS integration
    │  • PDF export          │    • Department admin
    │                        │    • Real-time feedback
    │                        │
    └────────────────────────────────────────────────── HIGH EFFORT
```

| Feature | Impact (H/M/L) | Effort (H/M/L) | Quadrant |
|---------|----------------|----------------|----------|
| AI feedback generation | H | H | Major Project (core) |
| Multi-level analysis | H | H | Major Project (core) |
| Teacher review interface | H | M | Major Project (core) |
| Rubric code system | H | S | Quick Win |
| Student upload | H | S | Quick Win |
| Class submission list | M | S | Quick Win |
| Basic auth | H | M | Quick Win |
| OCR for handwriting | M | H | Time Sink (defer) |
| LMS integration | M | H | Time Sink (defer) |
| Department admin | L | H | Time Sink (defer) |

---

## Scope Lock

### This is the MVP. Full stop.

**Features included:**
1. Teacher rubric creation with unique codes
2. Student essay upload (typed PDF/DOCX only)
3. AI feedback generation (multi-level)
4. Teacher review/edit interface
5. Student feedback report view
6. Class submission list for teachers
7. Basic teacher/student authentication

**Estimated effort:** 4-6 weeks for MVP with one developer

**Anything else is V1.0 or later.**

### Scope Creep Prevention

| New Request | Response |
|-------------|----------|
| "Can we also add handwritten support?" | "Added to V1.0 backlog — requires OCR integration" |
| "What about Google Classroom integration?" | "Let's validate MVP first, then prioritize integrations" |
| "Can teachers grade the AI feedback?" | "Teacher review step covers this — they can edit grades" |
| "What if parents want to see feedback?" | "V1.1 consideration — for now, students share with parents" |

---

## Subject-Specific Rubric Criteria (Reference)

*To inform rubric template creation in V1.0*

### History
- Historical accuracy
- Source analysis (purpose, context, reliability)
- Causation understanding
- Use of historical evidence
- Argument structure
- Contextualization

### Literature
- Textual analysis
- Theme identification
- Literary device recognition
- Quote integration
- Argument development
- Writing style

### Geography
- Geographic terminology
- Spatial reasoning
- Data interpretation
- Cause-and-effect understanding
- Case study application
- Map/diagram analysis

### Social Studies
- Concept understanding
- Critical thinking
- Evidence evaluation
- Perspective recognition
- Current affairs connection
- Civic awareness

### English (General Writing)
- Grammar and mechanics
- Sentence structure
- Paragraph organization
- Thesis clarity
- Tone and voice
- Vocabulary usage

---

## Validation Checklist

- [x] MVP solves the core problem (teachers save time, students get detailed feedback)
- [x] All Must Haves are genuinely essential (removed anything optional)
- [x] Each feature has clear acceptance criteria
- [x] We've said "no" to at least 3 tempting features (OCR, model answers, analytics)
- [x] Scope is achievable within timeline/budget (4-6 weeks for MVP)
- [x] Primary persona can complete their main task (create rubric → review feedback)

---

*Previous: [03-solution-ideation.md](03-solution-ideation.md) | Next: [05-app-structure.md](05-app-structure.md)*
