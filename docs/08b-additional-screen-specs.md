# 08B - Additional Screen Specifications

*Detailed specifications for remaining screens*

---

## Screen T4: Rubric Detail

### Overview

| Attribute | Value |
|-----------|-------|
| **Screen ID** | T4 |
| **Screen Name** | Rubric Detail |
| **Type** | ☑ Detail |
| **Priority** | ☑ MVP |
| **Parent Screen** | Rubric List (T2) |
| **Accessible From** | Rubric List, Dashboard quick link |

### Purpose

View rubric configuration, share code, and access submissions for this rubric.

### User Story

> As a **teacher**, I want to **view my rubric details and easily share the code**, so that **I can manage this assignment and direct students to submit**.

---

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  HEADER                                                         │
│  ← Back to Rubrics    History SBQ Assessment    [Edit] [Delete] │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  ASSIGNMENT CODE                                            ││
│  │                                                              ││
│  │  ┌───────────────────────────────┐                          ││
│  │  │        HST2345                │  [📋 Copy]               ││
│  │  └───────────────────────────────┘                          ││
│  │                                                              ││
│  │  Share this code with your students                         ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  RUBRIC DETAILS                                             ││
│  │                                                              ││
│  │  Subject: History                                           ││
│  │  Created: January 10, 2026                                  ││
│  │  Description: End of term SBQ assessment covering trade...  ││
│  │                                                              ││
│  │  ─────────────────────────────────────────────────────────  ││
│  │                                                              ││
│  │  MARKING CRITERIA                                           ││
│  │                                                              ││
│  │  1. Source Analysis (30%)                                   ││
│  │     Ability to identify purpose, context, and reliability   ││
│  │                                                              ││
│  │  2. Historical Knowledge (30%)                              ││
│  │     Accuracy of facts and dates cited                       ││
│  │                                                              ││
│  │  3. Argument Structure (25%)                                ││
│  │     Clear thesis and logical flow                           ││
│  │                                                              ││
│  │  4. Writing Quality (15%)                                   ││
│  │     Grammar, spelling, and clarity                          ││
│  │                                                              ││
│  │  ─────────────────────────────────────────────────────────  ││
│  │                                                              ││
│  │  CUSTOM INSTRUCTIONS                                        ││
│  │  "Pay special attention to whether students identify        ││
│  │   source bias. This is a common weakness."                  ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  SUBMISSIONS                                    [View All →]││
│  │                                                              ││
│  │  12 total  •  3 awaiting review  •  9 completed             ││
│  │                                                              ││
│  │  Recent:                                                    ││
│  │  • Marcus Wong — Awaiting Review — 2 hours ago              ││
│  │  • Sarah Lee — Feedback Ready — Yesterday                   ││
│  │  • John Tan — Feedback Ready — Yesterday                    ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### Content Inventory

#### Header

| Element | Content/Label | Behavior |
|---------|---------------|----------|
| Back link | "← Back to Rubrics" | Navigate to T2 |
| Title | Rubric name | Static |
| Edit button | "Edit" | Navigate to edit mode |
| Delete button | "Delete" | Show confirmation modal |

#### Assignment Code Card

| Element | Content | Behavior |
|---------|---------|----------|
| Code display | 6-character code (large) | Static |
| Copy button | "📋 Copy" | Copy to clipboard, show toast |
| Helper text | "Share this code with your students" | Static |

#### Rubric Details Card

| Element | Content | Behavior |
|---------|---------|----------|
| Subject | Subject badge | Static |
| Created date | Formatted date | Static |
| Description | Full text | Static |
| Criteria list | Name + weight + description | Static |
| Custom instructions | Full text | Static |

#### Submissions Summary Card

| Element | Content | Behavior |
|---------|---------|----------|
| Stats | "X total • Y awaiting review • Z completed" | Static |
| Recent list | Last 3 submissions | Click → T6 |
| View All link | "View All →" | Navigate to T5 |

---

### Interactions

| Element | Interaction | Result |
|---------|-------------|--------|
| Copy button | Click | Copy code, show "Copied!" toast |
| Edit button | Click | Navigate to edit form |
| Delete button | Click | Show confirmation modal |
| Submission row | Click | Navigate to T6 (Review) |
| View All | Click | Navigate to T5 |

---

### Screen States

#### Default State
Full rubric details displayed with submission summary.

#### No Submissions
- Submissions card shows: "No submissions yet"
- Helper text: "Share your code with students to start receiving essays."

#### Delete Confirmation Modal
```
┌───────────────────────────────────────┐
│                                       │
│      Delete this rubric?              │
│                                       │
│  This will permanently delete the     │
│  rubric and all associated            │
│  submissions. This cannot be undone.  │
│                                       │
│  [Cancel]           [Delete Rubric]   │
│                                       │
└───────────────────────────────────────┘
```

---

## Screen T5: Submission List

### Overview

| Attribute | Value |
|-----------|-------|
| **Screen ID** | T5 |
| **Screen Name** | Submission List |
| **Type** | ☑ List |
| **Priority** | ☑ MVP |
| **Parent Screen** | Rubric Detail (T4) |
| **Accessible From** | Rubric Detail, Dashboard (Pending Reviews), Side nav |

### Purpose

View and manage all submissions for a specific rubric.

### User Story

> As a **teacher**, I want to **see all submissions for an assignment**, so that **I can track progress and review feedback efficiently**.

---

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  HEADER                                                         │
│  ← Back    Submissions: HST2345              [Bulk Actions ▼]   │
├─────────────────────────────────────────────────────────────────┤
│  STATS BAR                                                      │
│  12 total  |  3 awaiting review  |  9 feedback ready  |  0 errors│
├─────────────────────────────────────────────────────────────────┤
│  FILTERS                                                        │
│  [All Status ▼]  [Sort: Newest ▼]  [🔍 Search by name...]       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  ☐  Marcus Wong                                          │  │
│  │      Submitted 2 hours ago                               │  │
│  │      essay_marcus_wong.pdf (2.3 MB)                      │  │
│  │      [Awaiting Review]                         [Review →]│  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  ☐  Sarah Lee                                            │  │
│  │      Submitted yesterday                                 │  │
│  │      history_sbq_sarah.docx (1.1 MB)                     │  │
│  │      [Feedback Ready] ✓                        [View →]  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  ☐  John Tan                                             │  │
│  │      Submitted yesterday                                 │  │
│  │      john_history_essay.pdf (1.8 MB)                     │  │
│  │      [Feedback Ready] ✓                        [View →]  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  ☐  Emily Chen                                           │  │
│  │      Submitted 2 days ago                                │  │
│  │      emily_essay.pdf (890 KB)                            │  │
│  │      [Processing...] ○○○                                 │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ─────────────────────────────────────────────────────────────  │
│  Showing 1-12 of 12                               [Load More]   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### Content Inventory

#### Stats Bar

| Stat | Content | Behavior |
|------|---------|----------|
| Total | "X total" | Static |
| Awaiting | "X awaiting review" | Click to filter |
| Ready | "X feedback ready" | Click to filter |
| Errors | "X errors" | Click to filter (if any) |

#### Filters

| Filter | Options | Default |
|--------|---------|---------|
| Status | All, Processing, Awaiting Review, Feedback Ready, Error | All |
| Sort | Newest, Oldest, Name A-Z | Newest |
| Search | Text input | Empty |

#### Submission Row

| Element | Content | Behavior |
|---------|---------|----------|
| Checkbox | Selection | Multi-select for bulk actions |
| Student name | Identifier | Static |
| Timestamp | Relative time | Static |
| File info | Name + size | Static |
| Status badge | Current status | Static |
| Action button | "Review →" or "View →" | Navigate to T6 |

#### Bulk Actions (Dropdown)

| Action | Available When | Behavior |
|--------|---------------|----------|
| Approve All Selected | Awaiting Review selected | Bulk approve |
| Regenerate Selected | Awaiting Review selected | Bulk regenerate |
| Delete Selected | Any selected | Confirm + delete |

---

### Screen States

#### Empty State
- Icon: Empty inbox
- Headline: "No submissions yet"
- Body: "Share code HST2345 with students to start receiving essays."
- CTA: "Copy Code" button

#### Filtered Empty
- Headline: "No submissions match your filters"
- Body: "Try adjusting your filters or search terms."
- CTA: "Clear Filters" link

#### Loading State
- Skeleton rows (5 rows)

---

## Screen S3: Submission Status

### Overview

| Attribute | Value |
|-----------|-------|
| **Screen ID** | S3 |
| **Screen Name** | Submission Status |
| **Type** | ☑ Detail |
| **Priority** | ☑ MVP |
| **Parent Screen** | Upload Essay (S2) |
| **Accessible From** | After upload, My Submissions list |

### Purpose

Show student their submission status and notify when feedback is ready.

### User Story

> As a **student**, I want to **know the status of my submission**, so that **I know when to check back for feedback**.

---

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  HEADER                                                         │
│  ← Back to My Submissions              History SBQ Assessment   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│                      ┌─────────────────┐                        │
│                      │                 │                        │
│                      │     ⏳          │                        │
│                      │                 │                        │
│                      └─────────────────┘                        │
│                                                                 │
│                   Awaiting Teacher Review                       │
│                                                                 │
│           Your essay has been analyzed and is now               │
│           waiting for your teacher to review the feedback.      │
│                                                                 │
│           You'll receive an email when it's ready.              │
│                                                                 │
│  ─────────────────────────────────────────────────────────────  │
│                                                                 │
│  SUBMISSION DETAILS                                             │
│                                                                 │
│  Assignment: History SBQ Assessment                             │
│  Code: HST2345                                                  │
│  Submitted: January 13, 2026 at 2:45 PM                         │
│  File: essay_marcus_wong.pdf (2.3 MB)                           │
│                                                                 │
│  ─────────────────────────────────────────────────────────────  │
│                                                                 │
│  STATUS TIMELINE                                                │
│                                                                 │
│  ✓ Uploaded                          2:45 PM                    │
│  ✓ Text extracted                    2:45 PM                    │
│  ✓ AI analysis complete              2:46 PM                    │
│  ○ Teacher review                    Pending                    │
│  ○ Feedback ready                    —                          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### Status Variations

#### Processing State
```
        ┌─────────────────┐
        │     ○○○○○       │
        │   Processing    │
        └─────────────────┘
        
      Analyzing your essay...
      
This usually takes 30-60 seconds.
```

#### Awaiting Review State
```
        ┌─────────────────┐
        │       ⏳        │
        │                 │
        └─────────────────┘
        
    Awaiting Teacher Review
    
Your essay has been analyzed and is now
waiting for your teacher to review.
```

#### Feedback Ready State
```
        ┌─────────────────┐
        │       ✓        │
        │     Ready!      │
        └─────────────────┘
        
      Your Feedback is Ready!
      
      [View Feedback Report]
```

#### Error State
```
        ┌─────────────────┐
        │       ⚠        │
        │                 │
        └─────────────────┘
        
    Something went wrong
    
We couldn't process your essay. Please try
uploading again or contact your teacher.

      [Try Again]  [Contact Teacher]
```

---

### Content Inventory

| Section | Content | Behavior |
|---------|---------|----------|
| Status icon | Visual indicator | Animated if processing |
| Status title | Current status name | Static |
| Status description | Explanation text | Static |
| Submission details | Assignment, code, date, file | Static |
| Timeline | Progress steps | Updates in real-time |

---

## Screen S5: My Submissions (Student)

### Overview

| Attribute | Value |
|-----------|-------|
| **Screen ID** | S5 |
| **Screen Name** | My Submissions |
| **Type** | ☑ List |
| **Priority** | ☑ MVP |
| **Parent Screen** | Student Home |
| **Accessible From** | Side nav, bottom nav |

### Purpose

View history of all submissions across all assignments.

### User Story

> As a **student**, I want to **see all my past submissions**, so that **I can track my work and access previous feedback**.

---

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  HEADER                                                         │
│  My Submissions                              [+ New Submission]  │
├─────────────────────────────────────────────────────────────────┤
│  FILTERS                                                        │
│  [All Status ▼]  [Sort: Newest ▼]                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  📋 History SBQ Assessment                               │  │
│  │     Code: HST2345                                        │  │
│  │     Submitted: Today at 2:45 PM                          │  │
│  │                                                          │  │
│  │     [Awaiting Review]                                    │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  📋 Literature Essay: Hamlet                             │  │
│  │     Code: LIT7891                                        │  │
│  │     Submitted: January 10, 2026                          │  │
│  │                                                          │  │
│  │     [Feedback Ready] ✓                    [View Feedback]│  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  📋 Geography Case Study                                 │  │
│  │     Code: GEO4521                                        │  │
│  │     Submitted: January 5, 2026                           │  │
│  │                                                          │  │
│  │     [Feedback Ready] ✓   Grade: B+ (78%)  [View Feedback]│  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ─────────────────────────────────────────────────────────────  │
│  Showing 1-3 of 3 submissions                                   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### Content Inventory

#### Header

| Element | Content | Behavior |
|---------|---------|----------|
| Title | "My Submissions" | Static |
| New button | "+ New Submission" | Navigate to S1 |

#### Filters

| Filter | Options | Default |
|--------|---------|---------|
| Status | All, Processing, Awaiting Review, Feedback Ready | All |
| Sort | Newest, Oldest | Newest |

#### Submission Card

| Element | Content | Behavior |
|---------|---------|----------|
| Icon | 📋 | Static |
| Assignment name | Rubric name | Static |
| Code | "Code: XXXXXX" | Static |
| Timestamp | Submission date | Static |
| Status badge | Current status | Static |
| Grade (if ready) | "Grade: X (Y%)" | Only if feedback ready |
| View button | "View Feedback" | Navigate to S4 |

---

### Screen States

#### Empty State
- Icon: Empty folder
- Headline: "No submissions yet"
- Body: "Enter your teacher's assignment code to submit your first essay."
- CTA: "Enter Code" button → S1

#### Card States

| Status | Badge Color | Additional Info |
|--------|-------------|-----------------|
| Processing | Amber | Show spinner |
| Awaiting Review | Blue | — |
| Feedback Ready | Green | Show grade if available |
| Error | Red | Show "Retry" option |

---

## Validation Checklist

All additional screens validated:

- [x] T4: Rubric Detail — Purpose, layout, interactions defined
- [x] T5: Submission List — Filters, bulk actions, states defined
- [x] S3: Submission Status — All status variations covered
- [x] S5: My Submissions — List with filters, card states

---

*Supplementary to: [08-screen-specifications.md](08-screen-specifications-ai-marking-assistant.md)*
