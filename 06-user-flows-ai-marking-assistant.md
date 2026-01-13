# 06 - User Flows: AI Marking Assistant

*Document step-by-step journeys through the app*

---

## Flow Documentation Guide

Each user flow captures:
- **Entry point** — Where the user starts
- **Steps** — Sequential actions
- **Decision points** — Where the path branches
- **Exit point** — Successful completion
- **Error paths** — What happens when things go wrong

---

## Flow 1: Teacher Creates Rubric (Primary Happy Path)

*The foundation of everything — teachers must create rubrics first*

### Flow Overview

| Attribute | Value |
|-----------|-------|
| **Flow Name** | Create Rubric |
| **User** | Teacher (Rachel) |
| **Goal** | Create a marking rubric and get a shareable code |
| **Entry Point** | Dashboard or Rubric List |
| **Success Criteria** | Rubric saved with unique code displayed |
| **Estimated Time** | 5-10 minutes |

### Step-by-Step Flow

```
┌─────────────────┐
│  Teacher on     │
│  Dashboard      │
└────────┬────────┘
         │
         │ Clicks "Create New Rubric"
         ▼
┌─────────────────┐
│  Create Rubric  │
│  Form (Step 1)  │
│  - Name         │
│  - Subject      │
│  - Description  │
└────────┬────────┘
         │
         │ Clicks "Next"
         ▼
┌─────────────────┐
│  Add Criteria   │
│  (Step 2)       │
│  - Criterion 1  │
│  - Criterion 2  │
│  - Weightings   │
└────────┬────────┘
         │
         │ Clicks "Add Criterion" (repeat)
         │ Clicks "Next" when done
         ▼
┌─────────────────┐
│  Custom         │
│  Instructions   │
│  (Step 3)       │
└────────┬────────┘
         │
         │ Clicks "Save & Generate Code"
         ▼
    ◇ Validation OK?
   ╱           ╲
  Yes          No
   │            │
   │            ▼
   │     ┌──────────────┐
   │     │ Show Errors  │
   │     │ (fix fields) │
   │     └──────────────┘
   │            │
   │            └──── back to form
   ▼
┌─────────────────┐
│  Success!       │
│  Code: HST2345  │
│  [Copy Code]    │
└─────────────────┘
```

### Detailed Steps

| Step | Screen | User Action | System Response | Notes |
|------|--------|-------------|-----------------|-------|
| 1 | Dashboard | Click "Create New Rubric" | Navigate to Create Rubric form | |
| 2 | Create Rubric (Step 1) | Enter rubric name | Validate not empty | Required |
| 3 | Create Rubric (Step 1) | Select subject from dropdown | Store selection | History, Literature, etc. |
| 4 | Create Rubric (Step 1) | Enter description (optional) | Store text | Max 500 chars |
| 5 | Create Rubric (Step 1) | Click "Next" | Navigate to Step 2 | Validate Step 1 |
| 6 | Add Criteria (Step 2) | Enter criterion name | Add to list | |
| 7 | Add Criteria (Step 2) | Enter criterion description | Store text | Guides AI |
| 8 | Add Criteria (Step 2) | Set weighting (%) | Update total | Must sum to 100% |
| 9 | Add Criteria (Step 2) | Click "Add Another Criterion" | Add new empty row | Min 1, Max 10 |
| 10 | Add Criteria (Step 2) | Click "Next" | Validate weightings = 100% | |
| 11 | Custom Instructions (Step 3) | Enter special instructions | Store text | Max 500 chars |
| 12 | Custom Instructions (Step 3) | Click "Save & Generate Code" | Generate unique code, save rubric | |
| → | Success Modal | View code, click "Copy Code" | Copy to clipboard | ✓ Success |

### Decision Points

| Decision | Condition | Path A | Path B |
|----------|-----------|--------|--------|
| Validation (Step 1) | Name is empty? | Show error, stay | Proceed to Step 2 |
| Validation (Step 2) | Weightings ≠ 100%? | Show error, stay | Proceed to Step 3 |
| Validation (Step 2) | No criteria added? | Show error, stay | Proceed to Step 3 |

### Error Handling

| Error | Trigger | User Sees | Recovery |
|-------|---------|-----------|----------|
| Empty name | Submit Step 1 | "Rubric name is required" | Enter name |
| Weightings ≠ 100% | Submit Step 2 | "Weightings must total 100% (currently X%)" | Adjust weightings |
| No criteria | Submit Step 2 | "Add at least one criterion" | Add criterion |
| Save failed | Server error | "Couldn't save rubric. Please try again." | Retry button |

---

## Flow 2: Student Submits Essay

### Flow Overview

| Attribute | Value |
|-----------|-------|
| **Flow Name** | Submit Essay |
| **User** | Student (Marcus) |
| **Goal** | Upload essay using teacher's code |
| **Entry Point** | Student Home / Enter Code |
| **Success Criteria** | Essay uploaded, status shows "Processing" |
| **Estimated Time** | 1-2 minutes |

### Step-by-Step Flow

```
┌─────────────────┐
│  Student Home   │
│  (Enter Code)   │
└────────┬────────┘
         │
         │ Enter 6-character code
         ▼
    ◇ Code valid?
   ╱           ╲
  Yes          No
   │            │
   │            ▼
   │     ┌──────────────┐
   │     │ "Code not    │
   │     │  found"      │
   │     └──────────────┘
   │            │
   │            └──── retry
   ▼
┌─────────────────┐
│  Upload Essay   │
│  - Assignment   │
│    info shown   │
│  - File upload  │
│  - Name (opt)   │
└────────┬────────┘
         │
         │ Select file, click "Submit"
         ▼
    ◇ File valid?
   ╱           ╲
  Yes          No
   │            │
   │            ▼
   │     ┌──────────────┐
   │     │ "Invalid     │
   │     │  file type"  │
   │     └──────────────┘
   ▼
┌─────────────────┐
│  Uploading...   │
│  [Progress bar] │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Success!       │
│  Status:        │
│  Processing...  │
└─────────────────┘
```

### Detailed Steps

| Step | Screen | User Action | System Response | Notes |
|------|--------|-------------|-----------------|-------|
| 1 | Enter Code | Type 6-character code | Validate format | Letters + numbers |
| 2 | Enter Code | Click "Continue" | Check code exists in database | |
| 3 | (if invalid) | | Show error message | "Code not found" |
| 4 | Upload Essay | View assignment details | Display rubric name, subject | Confirms correct assignment |
| 5 | Upload Essay | Click "Choose File" or drag-drop | Open file picker | |
| 6 | Upload Essay | Select PDF or DOCX | Validate file type and size | Max 10MB |
| 7 | Upload Essay | (Optional) Enter name/ID | Store for display | Not stored long-term |
| 8 | Upload Essay | Click "Submit Essay" | Upload file to server | Show progress |
| 9 | (uploading) | | Progress bar | |
| 10 | Submission Status | | Show "Processing..." status | Auto-refresh |
| → | | | AI begins feedback generation | ✓ Success |

### Error Handling

| Error | Trigger | User Sees | Recovery |
|-------|---------|-----------|----------|
| Invalid code | Code doesn't exist | "Code not found. Check with your teacher." | Re-enter code |
| Wrong file type | Not PDF/DOCX | "Please upload a PDF or Word document" | Choose different file |
| File too large | >10MB | "File exceeds 10MB limit" | Compress or split file |
| Upload failed | Network error | "Upload failed. Please try again." | Retry button |
| Code expired | Teacher deactivated | "This assignment is no longer accepting submissions" | Contact teacher |

---

## Flow 3: Teacher Reviews and Approves Feedback

*The critical quality control step*

### Flow Overview

| Attribute | Value |
|-----------|-------|
| **Flow Name** | Review Feedback |
| **User** | Teacher (Rachel) |
| **Goal** | Review AI feedback and release to student |
| **Entry Point** | Dashboard (Pending Reviews) or Submission List |
| **Success Criteria** | Feedback approved and released to student |
| **Estimated Time** | 2-5 minutes per submission |

### Step-by-Step Flow

```
┌─────────────────┐
│  Dashboard      │
│  "3 Pending     │
│   Reviews"      │
└────────┬────────┘
         │
         │ Click pending count
         ▼
┌─────────────────┐
│  Submission     │
│  List (filtered │
│  to Awaiting    │
│  Review)        │
└────────┬────────┘
         │
         │ Click a submission
         ▼
┌─────────────────┐
│  Review Screen  │
│  - Essay view   │
│  - AI feedback  │
│    (editable)   │
└────────┬────────┘
         │
         │ Read essay and feedback
         ▼
    ◇ Feedback OK?
   ╱     │      ╲
  Yes  Needs    Poor
   │   Edit    Quality
   │    │        │
   │    ▼        ▼
   │  ┌─────┐  ┌─────────┐
   │  │Edit │  │Regenerate│
   │  │text │  │ feedback │
   │  └──┬──┘  └────┬────┘
   │     │          │
   │     └────┬─────┘
   │          │
   ▼          ▼
┌─────────────────┐
│  Click          │
│  "Approve &     │
│   Release"      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  ✓ Released!    │
│  Student can    │
│  now view       │
└─────────────────┘
```

### Detailed Steps

| Step | Screen | User Action | System Response | Notes |
|------|--------|-------------|-----------------|-------|
| 1 | Dashboard | Click "Pending Reviews" count | Navigate to filtered list | |
| 2 | Submission List | View list of awaiting review | Display submissions | |
| 3 | Submission List | Click a submission row | Navigate to Review screen | |
| 4 | Review Feedback | Read essay (left panel) | Display original essay | Scrollable |
| 5 | Review Feedback | Read AI feedback (right panel) | Display structured feedback | |
| 6a | Review Feedback | (if OK) Click "Approve & Release" | Save and release | |
| 6b | Review Feedback | (if needs edit) Click on feedback text | Enable editing | |
| 7b | Review Feedback | Edit text | Autosave draft | |
| 8b | Review Feedback | Click "Approve & Release" | Save edits and release | |
| 6c | Review Feedback | (if poor) Click "Regenerate" | Trigger new AI generation | Takes ~30s |
| 7c | Review Feedback | Wait for regeneration | Show loading state | |
| 8c | Review Feedback | Review new feedback | Display updated feedback | |
| → | | | Student receives notification | ✓ Success |

### Decision Points

| Decision | Condition | Action |
|----------|-----------|--------|
| Feedback quality | Approve as-is? | Click "Approve & Release" |
| Minor edits needed | Edit directly | Edit text, then approve |
| Major issues | Regenerate needed | Click "Regenerate", wait, review again |
| Request resubmission | Essay unreadable/wrong | Click "Request Resubmission" |

### Error Handling

| Error | Trigger | User Sees | Recovery |
|-------|---------|-----------|----------|
| Regeneration failed | AI API error | "Couldn't regenerate. Try again?" | Retry or approve existing |
| Save failed | Server error | "Couldn't save changes. Retry?" | Retry button |
| Already approved | Double-click | Ignored (already processed) | N/A |

---

## Flow 4: Student Views Feedback Report

### Flow Overview

| Attribute | Value |
|-----------|-------|
| **Flow Name** | View Feedback |
| **User** | Student (Marcus) |
| **Goal** | Understand feedback to improve next time |
| **Entry Point** | Notification email, My Submissions, or Status page |
| **Success Criteria** | Student reads and understands feedback |
| **Estimated Time** | 5-15 minutes |

### Step-by-Step Flow

```
┌─────────────────┐
│  Email:         │
│  "Feedback      │
│   Ready!"       │
└────────┬────────┘
         │
         │ Click link in email
         ▼
┌─────────────────┐
│  Login (if      │
│  not already)   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Feedback       │
│  Report         │
│  - Summary      │
│  - Breakdown    │
│  - Details      │
└────────┬────────┘
         │
         │ Navigate sections
         ▼
┌─────────────────────────────────────┐
│  OVERALL SUMMARY                     │
│  - Score/Grade                       │
│  - Key Strengths                     │
│  - Key Areas for Improvement         │
├─────────────────────────────────────┤
│  RUBRIC BREAKDOWN (collapsible)      │
│  - Criterion 1: X/10                 │
│  - Criterion 2: X/10                 │
│  - ...                               │
├─────────────────────────────────────┤
│  DETAILED FEEDBACK (collapsible)     │
│  - Paragraph 1 feedback              │
│  - Paragraph 2 feedback              │
│  - Sentence-level notes              │
├─────────────────────────────────────┤
│  ANNOTATED ESSAY (collapsible)       │
│  - Original text with highlights     │
└─────────────────────────────────────┘
```

### Detailed Steps

| Step | Screen | User Action | System Response | Notes |
|------|--------|-------------|-----------------|-------|
| 1 | Email | Click "View Feedback" link | Open app in browser | Deep link |
| 2 | Login | Enter credentials (if needed) | Authenticate | May be already logged in |
| 3 | Feedback Report | View Overall Summary | Display summary section | Always visible |
| 4 | Feedback Report | Click "Rubric Breakdown" | Expand/collapse section | |
| 5 | Feedback Report | Read criterion details | View scores and explanations | |
| 6 | Feedback Report | Click "Detailed Feedback" | Expand/collapse section | |
| 7 | Feedback Report | Read paragraph feedback | View specific comments | |
| 8 | Feedback Report | Click "View Annotated Essay" | Expand/collapse section | |
| 9 | Feedback Report | Review highlighted essay | See inline comments | |
| 10 | Feedback Report | (Optional) Download PDF | Generate and download | V1.0 |
| → | | Student understands feedback | | ✓ Success |

---

## Flow 5: First-Time User Onboarding

### Teacher Onboarding

| Step | Content | User Action | Skip-able? |
|------|---------|-------------|------------|
| 1 | Welcome! Let's create your first rubric | View | No |
| 2 | Choose your subject | Select from list | No |
| 3 | Add your marking criteria | Guided form | No |
| 4 | Your code is ready! Share it with students | Copy code | No |
| 5 | Start using MarkSmart | Enter dashboard | No |

### Student Onboarding

| Step | Content | User Action | Skip-able? |
|------|---------|-------------|------------|
| 1 | Welcome! Ready to submit your work? | View | No |
| 2 | Enter your teacher's code | Enter code | No |
| 3 | Upload your essay | Upload file | No |
| 4 | Done! We'll notify you when feedback is ready | View status | No |

### First Value Moment

**Teacher:** When they see the generated code and can share it with students
**Student:** When they receive their first detailed feedback report

---

## Flow 6: Authentication

### Login Flow

| Step | Screen | User Action | System Response |
|------|--------|-------------|-----------------|
| 1 | Login | Enter email | Validate format |
| 2 | Login | Enter password | Validate |
| 3 | Login | Select role (Teacher/Student) | Store selection |
| 4 | Login | Click "Login" | Authenticate |
| → | Dashboard/Home | ✓ Logged in | Load user data |

**Alternative Paths:**
- Forgot password → Reset password flow
- No account → Registration flow
- Wrong role selected → Redirect to correct dashboard

### Error States

| Error | User Sees | CTA |
|-------|-----------|-----|
| Wrong password | "Incorrect password" | Forgot password link |
| Account not found | "No account with this email" | Register link |
| Wrong role | "You're registered as a [role]" | Switch role link |

---

## Flow 7: Error Recovery

### Generic Error Flow

```
User encounters error
         │
         ▼
    ◇ Error type?
   ╱     │      ╲
Network  User    System
  │      Input    │
  │      │        │
  ▼      ▼        ▼
Retry  Show     Show error
       field    + Support
       error    link
```

### Specific Error Flows

| Error Type | Detection | Message | Recovery Action |
|------------|-----------|---------|-----------------|
| Validation | Form submit | Field-specific error | Fix and retry |
| Network | API timeout | "Connection lost" | Auto-retry + manual button |
| AI API | Feedback gen fails | "Couldn't generate feedback" | Retry button |
| File upload | Upload fails | "Upload failed" | Retry button |
| Not found | 404 | "Page not found" | Go to home |
| Permission | Access denied | "You don't have access" | Go to home |

---

## Edge Cases to Document

For each flow, consider:

- [x] What if user is offline? → Show error, prompt to retry when connected
- [x] What if session expires mid-flow? → Save draft, prompt re-login, restore state
- [x] What if user hits back button? → Confirm navigation if unsaved changes
- [x] What if user backgrounds the app? → Session maintained for 24 hours
- [x] What if user switches to another task? → Draft autosaved every 30 seconds
- [x] What if data is missing/incomplete? → Show appropriate empty states
- [x] What if AI API is down? → Queue submission, notify teacher when ready

---

## Flow Cross-Reference

*How flows connect to each other*

| From Flow | Trigger | To Flow |
|-----------|---------|---------|
| Login | Success (Teacher) | Dashboard |
| Login | Success (Student) | Enter Code |
| Create Rubric | Success | Dashboard or Rubric Detail |
| Submit Essay | Success | Submission Status |
| Submission Status | Feedback Ready | View Feedback Report |
| Review Feedback | Approve | Back to Submission List (next item) |
| Any | Session expire | Login |

---

## Validation Checklist

- [x] Primary flow (Create Rubric → Submit → Review → View Feedback) covers the main use case end-to-end
- [x] Each step has clear user action and system response
- [x] All decision points have defined paths
- [x] Error states have recovery paths
- [x] Flows match the screens defined in app structure
- [x] Edge cases are documented

---

*Previous: [05-app-structure.md](05-app-structure.md) | Next: [07-ui-components.md](07-ui-components.md)*
