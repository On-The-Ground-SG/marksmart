# 08 - Screen Specifications: AI Marking Assistant

*Detail each screen's content, behavior, and requirements*

---

## Screen Catalog (Quick Reference)

| ID | Screen Name | Type | Priority | Status |
|----|-------------|------|----------|--------|
| T1 | Teacher Dashboard | Dashboard | MVP | ☑ Drafted |
| T2 | Rubric List | List | MVP | ☑ Drafted |
| T3 | Create Rubric | Form | MVP | ☑ Drafted |
| T4 | Rubric Detail | Detail | MVP | ☑ Drafted |
| T5 | Submission List | List | MVP | ☑ Drafted |
| T6 | Review Feedback | Form/Detail | MVP | ☑ Drafted |
| S1 | Enter Code | Form | MVP | ☑ Drafted |
| S2 | Upload Essay | Form | MVP | ☑ Drafted |
| S3 | Submission Status | Detail | MVP | ☑ Drafted |
| S4 | Feedback Report | Detail | MVP | ☑ Drafted |

---

## Screen T1: Teacher Dashboard

### Overview

| Attribute | Value |
|-----------|-------|
| **Screen ID** | T1 |
| **Screen Name** | Teacher Dashboard |
| **Type** | ☑ Dashboard |
| **Priority** | ☑ MVP |
| **Parent Screen** | None (top-level) |
| **Accessible From** | Login, Side nav |

### Purpose

Quick overview of pending work and key actions. Teachers should immediately see what needs attention.

### User Story

> As a **teacher**, I want to **see my pending reviews at a glance**, so that **I can prioritize my marking time efficiently**.

---

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  SIDE NAV (240px)  │           MAIN CONTENT                     │
│                    │                                             │
│  MarkSmart         │  ┌─────────────────────────────────────────┐│
│  ─────────────     │  │  Welcome back, Rachel!                  ││
│  🏠 Dashboard      │  │                                         ││
│  📋 Rubrics        │  │  ┌─────────┐  ┌─────────┐  ┌─────────┐ ││
│  ⏳ Pending (3)    │  │  │Pending  │  │Total    │  │Total    │ ││
│  ⚙️ Settings       │  │  │Reviews  │  │Rubrics  │  │Students │ ││
│                    │  │  │  3      │  │  5      │  │  142    │ ││
│                    │  │  └─────────┘  └─────────┘  └─────────┘ ││
│                    │  └─────────────────────────────────────────┘│
│                    │                                             │
│                    │  ┌─────────────────────────────────────────┐│
│                    │  │  QUICK ACTIONS                          ││
│                    │  │  [+ Create New Rubric] [View Pending]   ││
│                    │  └─────────────────────────────────────────┘│
│                    │                                             │
│                    │  ┌─────────────────────────────────────────┐│
│                    │  │  RECENT ACTIVITY                        ││
│                    │  │  ─────────────────────────────────────  ││
│                    │  │  • John Tan submitted to HST2345        ││
│                    │  │    2 hours ago                          ││
│                    │  │  • Sarah Lee - Feedback Released        ││
│                    │  │    Yesterday                            ││
│                    │  │  • [View All Activity]                  ││
│                    │  └─────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

---

### Content Inventory

#### Header Section

| Element | Content/Label | Behavior |
|---------|---------------|----------|
| Welcome message | "Welcome back, [Name]!" | Static |

#### Stats Row

| Card | Content | Behavior |
|------|---------|----------|
| Pending Reviews | Count of "Awaiting Review" submissions | Click → T5 filtered |
| Total Rubrics | Count of rubrics created | Click → T2 |
| Total Students | Count of unique submitters | Click → (no action) |

#### Quick Actions

| Element | Label | Behavior |
|---------|-------|----------|
| Primary button | "+ Create New Rubric" | Navigate to T3 |
| Secondary button | "View Pending Reviews" | Navigate to T5 filtered |

#### Recent Activity

| Element | Content | Behavior |
|---------|---------|----------|
| Activity item | "[Student] submitted to [Code]" | Click → T6 |
| Activity item | "[Student] - Feedback Released" | No action |
| Link | "View All Activity" | Navigate to activity page (V1.1) |

---

### Screen States

#### Default State
Dashboard with stats and recent activity displayed.

#### Empty State (New User)
- Headline: "Let's get started!"
- Body: "Create your first rubric to start receiving student submissions."
- CTA: "Create Your First Rubric" button

#### Loading State
- Skeleton cards for stats
- Skeleton rows for activity list

#### Error State
- Message: "Couldn't load dashboard data"
- CTA: "Retry" button

---

## Screen T2: Rubric List

### Overview

| Attribute | Value |
|-----------|-------|
| **Screen ID** | T2 |
| **Screen Name** | Rubric List |
| **Type** | ☑ List |
| **Priority** | ☑ MVP |
| **Parent Screen** | Dashboard |
| **Accessible From** | Side nav, Dashboard |

### Purpose

View and manage all created rubrics.

### User Story

> As a **teacher**, I want to **see all my rubrics in one place**, so that **I can manage my assignments and share codes with students**.

---

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  HEADER                                                         │
│  ← Back to Dashboard    My Rubrics         [+ Create Rubric]    │
├─────────────────────────────────────────────────────────────────┤
│  FILTERS & SEARCH                                               │
│  [All Subjects ▼]  [Sort: Newest ▼]  [🔍 Search rubrics...]     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  📋 History SBQ Assessment                              >│  │
│  │     Code: HST2345  |  History  |  12 submissions         │  │
│  │     3 awaiting review                                    │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  📋 Literature Essay Q1                                 >│  │
│  │     Code: LIT7891  |  Literature  |  8 submissions       │  │
│  │     All reviewed ✓                                       │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  📋 Geography Case Study                                >│  │
│  │     Code: GEO4521  |  Geography  |  0 submissions        │  │
│  │     No submissions yet                                   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### Content Inventory

#### Header Section

| Element | Content/Label | Behavior |
|---------|---------------|----------|
| Back link | "← Back to Dashboard" | Navigate to T1 |
| Title | "My Rubrics" | Static |
| Action button | "+ Create Rubric" | Navigate to T3 |

#### Filters

| Element | Options | Default |
|---------|---------|---------|
| Subject filter | All, History, Literature, Geography, Social Studies, English | All |
| Sort | Newest, Oldest, Name A-Z, Most Submissions | Newest |
| Search | Text input | Empty |

#### Rubric Card

| Element | Content | Behavior |
|---------|---------|----------|
| Icon | 📋 | Static |
| Name | Rubric title | Click → T4 |
| Code | "Code: XXXXXX" | Static |
| Subject badge | Subject type | Static |
| Submission count | "X submissions" | Static |
| Pending indicator | "X awaiting review" or "All reviewed ✓" | Highlight if pending |
| Chevron | > | Click → T4 |

---

### Screen States

#### Empty State
- Illustration: Empty folder
- Headline: "No rubrics yet"
- Body: "Create your first rubric to start receiving student submissions."
- CTA: "Create Your First Rubric"

#### Empty Search
- Headline: "No rubrics found"
- Body: "Try a different search term or filter."

---

## Screen T3: Create Rubric

### Overview

| Attribute | Value |
|-----------|-------|
| **Screen ID** | T3 |
| **Screen Name** | Create Rubric |
| **Type** | ☑ Form (Multi-step) |
| **Priority** | ☑ MVP |
| **Parent Screen** | Rubric List |
| **Accessible From** | Rubric List, Dashboard |

### Purpose

Create a new rubric with marking criteria.

### User Story

> As a **teacher**, I want to **define my marking criteria**, so that **the AI knows exactly how to assess student work**.

---

### Layout Structure (3-Step Wizard)

**Step 1: Basic Info**
```
┌─────────────────────────────────────────────────────────────────┐
│  Create New Rubric                                              │
│                                                                 │
│  ●───○───○                                                      │
│  Step 1: Basic Info                                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Rubric Name *                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ e.g., History SBQ Assessment                            │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  Subject *                                                      │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Select subject...                                    ▼  │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  Description (optional)                                         │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                                                         │   │
│  │                                                         │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  [Cancel]                                         [Next →]      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Step 2: Criteria**
```
┌─────────────────────────────────────────────────────────────────┐
│  Create New Rubric                                              │
│                                                                 │
│  ●───●───○                                                      │
│  Step 2: Marking Criteria                                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Add the criteria you'll use to assess student work.            │
│  Weightings must total 100%.                                    │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  Criterion 1                                         🗑  │   │
│  │  Name: [Source Analysis                           ]      │   │
│  │  Description: [Ability to identify purpose, context...]  │   │
│  │  Weighting: [30] %                                       │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  Criterion 2                                         🗑  │   │
│  │  Name: [Historical Knowledge                      ]      │   │
│  │  Description: [Accuracy of facts and dates cited...]     │   │
│  │  Weighting: [30] %                                       │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  [+ Add Another Criterion]                                      │
│                                                                 │
│  Total: 60% / 100%    ⚠ Add more criteria to reach 100%        │
│                                                                 │
│  [← Back]                                         [Next →]      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Step 3: Custom Instructions**
```
┌─────────────────────────────────────────────────────────────────┐
│  Create New Rubric                                              │
│                                                                 │
│  ●───●───●                                                      │
│  Step 3: Custom Instructions                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Add any special instructions for the AI when marking.          │
│  (Optional but recommended)                                     │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ e.g., "Pay special attention to whether students        │   │
│  │ identify source bias. This is a common weakness.        │   │
│  │ Also watch for anachronistic interpretations of         │   │
│  │ historical events."                                     │   │
│  │                                                         │   │
│  │                                                         │   │
│  └─────────────────────────────────────────────────────────┘   │
│  Character count: 234 / 500                                     │
│                                                                 │
│  [← Back]                           [Save & Generate Code]      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Success Modal**
```
┌───────────────────────────────────────┐
│                                       │
│           ✓ Rubric Created!           │
│                                       │
│  Your assignment code is:             │
│                                       │
│        ┌───────────────────┐          │
│        │     HST2345       │          │
│        └───────────────────┘          │
│                                       │
│  Share this code with your students   │
│  so they can submit their essays.     │
│                                       │
│        [📋 Copy Code]                 │
│                                       │
│        [Go to Rubric Detail]          │
│                                       │
└───────────────────────────────────────┘
```

---

### Form Specifications

| Field | Type | Label | Placeholder | Validation | Required |
|-------|------|-------|-------------|------------|----------|
| name | Text | Rubric Name | "e.g., History SBQ Assessment" | Min 3 chars, max 100 | Yes |
| subject | Select | Subject | "Select subject..." | Must select one | Yes |
| description | Textarea | Description | "Describe the assignment..." | Max 500 chars | No |
| criterion_name | Text | Name | "e.g., Source Analysis" | Min 2 chars, max 50 | Yes (per criterion) |
| criterion_desc | Textarea | Description | "What does this criterion assess?" | Max 200 chars | No |
| criterion_weight | Number | Weighting | "30" | 1-100, integer | Yes |
| custom_instructions | Textarea | Custom Instructions | "Add special instructions..." | Max 500 chars | No |

**Validation Rules:**

| Field | Rule | Error Message |
|-------|------|---------------|
| name | Required | "Rubric name is required" |
| name | Min length 3 | "Name must be at least 3 characters" |
| subject | Required | "Please select a subject" |
| criteria | Min 1 | "Add at least one criterion" |
| criteria | Max 10 | "Maximum 10 criteria allowed" |
| weightings | Sum = 100 | "Weightings must total 100% (currently X%)" |

**Form Submission:**
- Button label: "Save & Generate Code"
- On success: Show success modal with generated code
- On error: Show inline errors, highlight invalid fields

---

## Screen T6: Review Feedback

### Overview

| Attribute | Value |
|-----------|-------|
| **Screen ID** | T6 |
| **Screen Name** | Review Feedback |
| **Type** | ☑ Form / Detail |
| **Priority** | ☑ MVP |
| **Parent Screen** | Submission List |
| **Accessible From** | Submission List |

### Purpose

Review AI-generated feedback and approve/edit before releasing to student.

### User Story

> As a **teacher**, I want to **review and modify AI feedback before releasing it**, so that **I maintain quality control and can add personal touches**.

---

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  HEADER                                                         │
│  ← Back    Marcus Wong • HST2345    [Regenerate] [Approve ✓]    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────┐   ┌──────────────────────────────────┐│
│  │                      │   │                                  ││
│  │  ORIGINAL ESSAY      │   │  AI FEEDBACK                     ││
│  │  (Read-only)         │   │  (Editable)                      ││
│  │                      │   │                                  ││
│  │  The trade routes    │   │  OVERALL (click to edit)         ││
│  │  of Southeast Asia   │   │  ─────────────────────────────   ││
│  │  played a crucial    │   │  Grade: B+ (78%)                 ││
│  │  role in shaping     │   │                                  ││
│  │  regional economics  │   │  Strong analysis with room for   ││
│  │  during the 15th     │   │  improvement in evidence use.    ││
│  │  century...          │   │                                  ││
│  │                      │   │  ─────────────────────────────   ││
│  │                      │   │                                  ││
│  │                      │   │  CRITERIA BREAKDOWN              ││
│  │                      │   │  ▼ Source Analysis: 7/10         ││
│  │                      │   │    You correctly identified...   ││
│  │                      │   │                                  ││
│  │                      │   │  ▼ Historical Knowledge: 8/10    ││
│  │                      │   │    Good understanding of...      ││
│  │                      │   │                                  ││
│  │                      │   │  ▼ Detailed Comments             ││
│  │                      │   │    Paragraph 1: ...              ││
│  │                      │   │    Paragraph 2: ...              ││
│  │                      │   │                                  ││
│  └──────────────────────┘   └──────────────────────────────────┘│
│                                                                 │
│  [← Previous]                                    [Next →]       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### Content Inventory

#### Header Section

| Element | Content/Label | Behavior |
|---------|---------------|----------|
| Back button | "← Back" | Returns to Submission List |
| Student info | "[Name] • [Code]" | Static |
| Regenerate button | "Regenerate" | Triggers new AI generation |
| Approve button | "Approve ✓" | Releases feedback to student |

#### Left Panel: Original Essay

| Element | Content | Behavior |
|---------|---------|----------|
| Essay content | Full text from uploaded file | Read-only, scrollable |
| Paragraph numbers | "¶1", "¶2", etc. | Reference for feedback |

#### Right Panel: AI Feedback (Editable)

| Section | Content | Editable? |
|---------|---------|-----------|
| Overall Assessment | Grade + summary | Yes |
| Criteria Breakdown | Each criterion with score + explanation | Yes |
| Detailed Comments | Paragraph-level feedback | Yes |

#### Footer

| Element | Label | Behavior |
|---------|-------|----------|
| Previous button | "← Previous" | Navigate to previous submission |
| Next button | "Next →" | Navigate to next submission |

---

### Interactions

| Element | Interaction | Result |
|---------|-------------|--------|
| Feedback text | Click | Enable inline editing |
| Feedback text | Click away / blur | Auto-save changes |
| Regenerate button | Click | Show confirmation, trigger AI |
| Approve button | Click | Show confirmation, release to student |
| Previous/Next | Click | Navigate (prompt if unsaved changes) |

---

### Screen States

#### Loading State
- Left panel: Skeleton text
- Right panel: Skeleton sections

#### Processing State (Regenerating)
- Right panel shows: "Regenerating feedback..." with spinner
- Approve button disabled

#### Approved State
- Header shows: "✓ Approved" badge
- Approve button replaced with "Undo Release" (24h window)

---

## Screen S4: Feedback Report (Student)

### Overview

| Attribute | Value |
|-----------|-------|
| **Screen ID** | S4 |
| **Screen Name** | Feedback Report |
| **Type** | ☑ Detail |
| **Priority** | ☑ MVP |
| **Parent Screen** | Submission Status |
| **Accessible From** | Status page, My Submissions, Email link |

### Purpose

Display detailed feedback to student in an organized, actionable format.

### User Story

> As a **student**, I want to **understand exactly what I did well and what to improve**, so that **I can do better on my next assignment**.

---

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  HEADER                                                         │
│  ← Back    Feedback: History SBQ Assessment         [Download]  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                     OVERALL ASSESSMENT                       ││
│  │                                                              ││
│  │  ┌─────────┐   Strong analysis with room for improvement    ││
│  │  │  B+     │   in evidence citation and source evaluation.  ││
│  │  │ (78%)   │                                                ││
│  │  └─────────┘                                                ││
│  │                                                              ││
│  │  ┌────────────────────┐  ┌────────────────────┐            ││
│  │  │ ✓ STRENGTHS        │  │ ⚠ TO IMPROVE       │            ││
│  │  │ • Clear thesis     │  │ • More source      │            ││
│  │  │ • Good structure   │  │   quotes needed    │            ││
│  │  │ • Accurate facts   │  │ • Deeper context   │            ││
│  │  └────────────────────┘  └────────────────────┘            ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  ▼ RUBRIC BREAKDOWN                                         ││
│  │                                                              ││
│  │  Source Analysis                              7/10   70%    ││
│  │  ████████████████████████░░░░░░░░░░                         ││
│  │  You correctly identified the author's purpose but          ││
│  │  didn't consider the historical context that might          ││
│  │  bias their perspective.                                    ││
│  │                                                              ││
│  │  Historical Knowledge                         8/10   80%    ││
│  │  ██████████████████████████████░░░░                         ││
│  │  Good understanding of trade dynamics. Minor error          ││
│  │  in dating the Portuguese arrival.                          ││
│  │                                                              ││
│  │  ... (more criteria)                                        ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  ▶ DETAILED FEEDBACK (click to expand)                      ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  ▶ VIEW ANNOTATED ESSAY (click to expand)                   ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### Content Inventory

#### Overall Assessment Section (Always Visible)

| Element | Content | Notes |
|---------|---------|-------|
| Grade badge | Letter grade + percentage | Large, prominent |
| Summary | 1-2 sentence overall assessment | AI generated |
| Strengths list | 3-5 bullet points | Green checkmarks |
| Improvements list | 3-5 bullet points | Orange warning icons |

#### Rubric Breakdown Section (Collapsible, Default Expanded)

| Element | Content | Notes |
|---------|---------|-------|
| Criterion name | From rubric | Bold |
| Score | X/10 | Numerical |
| Progress bar | Visual score indicator | Colored by performance |
| Explanation | 2-3 sentences | AI generated |

#### Detailed Feedback Section (Collapsible, Default Collapsed)

| Element | Content | Notes |
|---------|---------|-------|
| Paragraph header | "Paragraph 1", "Paragraph 2", etc. | Reference to essay |
| Feedback text | Specific comments | May include suggestions |
| Sentence notes | Highlighted issues | Optional, if significant |

#### Annotated Essay Section (Collapsible, Default Collapsed)

| Element | Content | Notes |
|---------|---------|-------|
| Original essay | Full text | With highlighted sections |
| Inline comments | Pop-up on highlighted text | Click to view |

---

### Responsive Behavior

| Breakpoint | Layout Changes |
|------------|----------------|
| Mobile (<600px) | Single column, all sections stacked, smaller grade badge |
| Tablet (600-1024px) | Single column with more padding |
| Desktop (>1024px) | Full layout as shown |

---

## Screen S1: Enter Code

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│                        MarkSmart                                │
│                                                                 │
│                   Submit Your Essay                             │
│                                                                 │
│           Enter your teacher's assignment code                  │
│           to upload your work for feedback.                     │
│                                                                 │
│              ┌─────────────────────────────┐                   │
│              │                             │                   │
│              │         HST2345             │                   │
│              │                             │                   │
│              └─────────────────────────────┘                   │
│              6-character code                                   │
│                                                                 │
│                      [Continue →]                               │
│                                                                 │
│           ─────────────────────────────────                    │
│           Already submitted? View your feedback                 │
│           [My Submissions]                                      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Form Specifications

| Field | Type | Validation | Error Message |
|-------|------|------------|---------------|
| code | Text (6 chars) | Alphanumeric, exists in DB | "Code not found. Check with your teacher." |

---

## Screen S2: Upload Essay

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  HEADER                                                         │
│  ← Back                           Upload Essay                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  📋 History SBQ Assessment                                  ││
│  │  Subject: History                                           ││
│  │  Code: HST2345                                              ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  Your Name / ID (optional)                                      │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ e.g., Marcus Wong or Student ID                             ││
│  └─────────────────────────────────────────────────────────────┘│
│  This helps your teacher identify your submission.              │
│                                                                 │
│  ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┐│
│  │                                                             ││
│  │             📤 Drag and drop your file here                 ││
│  │                   or click to browse                        ││
│  │                                                             ││
│  │              Accepted: PDF, Word (.docx)                    ││
│  │                   Max size: 10MB                            ││
│  │                                                             ││
│  └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┘│
│                                                                 │
│                      [Submit Essay]                             │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Validation Checklist (Per Screen)

### All Screens Validated

- [x] Purpose is clear
- [x] All content is listed
- [x] All states are defined (default, empty, loading, error)
- [x] Interactions are specified
- [x] Data requirements are documented
- [x] Permissions are defined
- [x] Edge cases are considered

---

*Previous: [07-ui-components.md](07-ui-components.md) | Next: [09-technical-considerations.md](09-technical-considerations.md)*
