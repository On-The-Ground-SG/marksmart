# 05 - App Structure: AI Marking Assistant

*Organize screens, navigation, and content hierarchy*

---

## App Overview

**App Name:** MarkSmart

**Platform:** ☑ Web ☐ iOS ☐ Android ☐ PWA

**Primary Navigation Pattern:**
- ☐ Bottom Tab Bar (mobile)
- ☑ Side Navigation (web/tablet) — for Teacher view
- ☐ Top Navigation Bar
- ☐ Hamburger Menu
- ☑ Hub & Spoke (wizard/flow-based) — for Student view
- ☐ Single Page (simple apps)

**Design Rationale:**
- Teachers need persistent navigation to switch between rubrics and submissions
- Students have a simple linear flow (enter code → upload → view feedback), so hub-and-spoke works better
- Two distinct experiences: Teacher Dashboard vs Student Portal

---

## Screen Inventory

### Teacher Screens (MVP)

| Screen Name | Purpose | Access From | Priority |
|-------------|---------|-------------|----------|
| T1: Dashboard | Overview of all rubrics and pending reviews | Login, Side nav | MVP |
| T2: Rubric List | View all created rubrics | Dashboard, Side nav | MVP |
| T3: Create Rubric | Create new rubric with criteria | Rubric List | MVP |
| T4: Rubric Detail | View rubric settings and submissions | Rubric List | MVP |
| T5: Submission List | View all submissions for a rubric | Rubric Detail | MVP |
| T6: Review Feedback | Review/edit AI feedback for one submission | Submission List | MVP |
| T7: Class Analytics | View class-wide patterns | Rubric Detail | V1.0 |

### Student Screens (MVP)

| Screen Name | Purpose | Access From | Priority |
|-------------|---------|-------------|----------|
| S1: Enter Code | Enter teacher's rubric code | Login/Landing | MVP |
| S2: Upload Essay | Upload file for submission | Enter Code (valid) | MVP |
| S3: Submission Status | View status of submission | Upload Essay, My Submissions | MVP |
| S4: Feedback Report | View detailed feedback | Submission Status (when ready) | MVP |
| S5: My Submissions | List of past submissions | Side nav / Menu | MVP |

### System Screens

| Screen Name | Purpose | Priority |
|-------------|---------|----------|
| Login | User authentication (teacher vs student) | MVP |
| Register | New user signup | MVP |
| Forgot Password | Password recovery | MVP |
| Settings | Account settings, preferences | MVP |
| Help/Support | FAQ, contact info | V1.0 |
| 404 / Error | Handle invalid routes | MVP |

---

## Site Map / Screen Hierarchy

### Teacher View

```
├── 🔐 Auth
│   ├── Login
│   ├── Register (Teacher)
│   └── Forgot Password
│
├── 🏠 Teacher Dashboard (T1)
│   ├── Quick Stats (pending reviews, total submissions)
│   ├── Recent Activity
│   └── Quick Actions
│       ├── → Create New Rubric
│       └── → View Pending Reviews
│
├── 📋 Rubrics (T2)
│   ├── Rubric List View
│   │   ├── Filter by subject
│   │   ├── Sort by date/name
│   │   └── → Create New Rubric (T3)
│   │
│   └── Rubric Detail (T4)
│       ├── Rubric Info (code, criteria, settings)
│       ├── Edit Rubric
│       ├── Submissions List (T5)
│       │   ├── Filter by status
│       │   └── → Review Feedback (T6)
│       │       ├── View Essay
│       │       ├── View AI Feedback
│       │       ├── Edit Feedback
│       │       └── Approve / Regenerate
│       └── Class Analytics (T7) [V1.0]
│
└── ⚙️ Settings
    ├── Account (name, email, password)
    ├── Preferences (default subject, notification settings)
    └── Help & Support
```

### Student View

```
├── 🔐 Auth
│   ├── Login
│   ├── Register (Student)
│   └── Forgot Password
│
├── 🏠 Student Home (S1)
│   └── Enter Assignment Code
│       ├── Valid → Upload Essay (S2)
│       └── Invalid → Error message
│
├── 📤 Upload Essay (S2)
│   ├── File Upload (PDF/DOCX)
│   ├── Optional: Enter Name/ID
│   └── Submit → Submission Status (S3)
│
├── 📊 Submission Status (S3)
│   ├── Processing...
│   ├── Awaiting Teacher Review
│   └── Feedback Ready → View Report (S4)
│
├── 📝 Feedback Report (S4)
│   ├── Overall Summary
│   ├── Rubric Breakdown
│   ├── Sentence-Level Feedback
│   ├── Paragraph-Level Feedback
│   └── Download as PDF [V1.0]
│
├── 📚 My Submissions (S5)
│   └── List of past submissions with status
│
└── ⚙️ Settings
    ├── Account
    └── Help
```

---

## Navigation Design

### Teacher Primary Navigation (Side Nav)

| Position | Label | Icon | Destination |
|----------|-------|------|-------------|
| 1 | Dashboard | 🏠 Home | T1: Dashboard |
| 2 | Rubrics | 📋 List | T2: Rubric List |
| 3 | Pending Reviews | ⏳ Clock | T5: Filtered Submission List (Awaiting Review) |
| 4 | Settings | ⚙️ Gear | Settings |

### Student Primary Navigation (Minimal)

| Position | Label | Icon | Destination |
|----------|-------|------|-------------|
| 1 | New Submission | ➕ Plus | S1: Enter Code |
| 2 | My Submissions | 📚 Folder | S5: My Submissions |
| 3 | Settings | ⚙️ Gear | Settings |

### Secondary Navigation

| Item | Location | Purpose |
|------|----------|---------|
| Help & Support | Settings dropdown | Access documentation |
| Logout | Settings dropdown / Avatar menu | Sign out |
| Account Settings | Settings page | Manage account details |

### Contextual Navigation

| Context | Navigation Elements |
|---------|---------------------|
| Rubric List | Filter (by subject), Sort (date/name), Search |
| Submission List | Filter (by status), Sort (date/name) |
| Review Feedback | Back to List, Previous/Next submission, Approve, Regenerate |
| Feedback Report | Back to Status, Download PDF, Navigate sections |
| Forms (Create Rubric) | Cancel, Save Draft, Save & Generate Code |

---

## Content Hierarchy

### Teacher Dashboard Content

| Section | Content | Priority | User Action |
|---------|---------|----------|-------------|
| Pending Reviews Alert | Count of submissions awaiting review | 1 | Click to view list |
| Quick Stats | Total rubrics, total submissions, avg review time | 2 | View only |
| Recent Activity | Last 5 submissions with status | 3 | Click to review |
| Quick Actions | "Create Rubric" and "View All Rubrics" buttons | 4 | Navigate |

### Rubric List - Information Priority

| Primary Info | Secondary Info | Tertiary/Hidden |
|--------------|----------------|-----------------|
| Rubric name | Subject type | Created date |
| Code | Submission count | Last activity |
| Pending reviews count | | Full criteria list |

### Submission List - Information Priority

| Primary Info | Secondary Info | Tertiary/Hidden |
|--------------|----------------|-----------------|
| Student identifier | Submission date | File name |
| Status (badge) | Time since submission | File size |

### Feedback Report - Information Sections

| Section | Content | Collapsible? |
|---------|---------|--------------|
| Overall Summary | Grade/score, key strengths, key areas for improvement | No |
| Rubric Breakdown | Each criterion with score and explanation | Yes (expanded by default) |
| Detailed Feedback | Sentence and paragraph annotations | Yes (collapsed by default) |
| Essay with Annotations | Original essay with highlighted comments | Yes |

---

## Navigation Patterns

### How Users Move Through the App

**Entry Points:**
- App launch → Login screen
- Deep link (rubric code) → S1: Enter Code (pre-filled)
- Email notification → Specific feedback report
- Returning user → Dashboard (teacher) or My Submissions (student)

**Common Journeys:**

| Journey | Path |
|---------|------|
| Teacher creates rubric | Dashboard → Rubrics → Create Rubric → Save → Copy Code |
| Teacher reviews feedback | Dashboard → Pending Reviews → Select Submission → Review → Approve |
| Student submits essay | Enter Code → Upload → Confirm → Status |
| Student views feedback | My Submissions → Select → View Report |

**Exit Points:**
- Task completion → Return to Dashboard/Home
- Logout → Login screen
- Background → Session maintained (auto-logout after 24h)

---

## Search & Discovery

### Global Search
- [x] App has global search (Teacher view only)
- Scope: Rubrics by name, Submissions by student identifier
- Results show: Rubric name + code, or Student identifier + rubric + status

### Filtering & Sorting

| Screen | Filter Options | Sort Options | Default Sort |
|--------|----------------|--------------|--------------|
| Rubric List | Subject (All, History, Literature, Geography, Social Studies, English) | Name A-Z, Date Created, Submission Count | Date Created (newest) |
| Submission List | Status (All, Processing, Awaiting Review, Feedback Ready) | Date Submitted, Student Name | Date Submitted (newest) |
| My Submissions (Student) | Status (All, Processing, Awaiting Review, Feedback Ready) | Date Submitted | Date Submitted (newest) |

---

## Access Control

### User Roles

| Role | Access Level | Screens Available |
|------|--------------|-------------------|
| Teacher | Full (own data) | All Teacher screens, Settings |
| Student | Limited | Student screens only, own submissions |
| Admin (V1.1) | Department-wide | All + Admin dashboard |

### Permission-Based UI

| If user lacks permission... | Show instead |
|----------------------------|--------------|
| Student tries to access teacher URL | Redirect to student home |
| Teacher tries to view other teacher's rubric | 404 "Rubric not found" |
| Student tries to view others' feedback | 404 "Submission not found" |
| Feedback not yet released | Status page showing "Awaiting Review" |

### Data Isolation Rules

- Teachers can ONLY see their own rubrics and submissions
- Students can ONLY see their own submissions
- Student identifiers are visible to teachers but not stored long-term
- No cross-teacher or cross-student data visibility

---

## States to Design For

### Each Screen Needs

| State | Description | Design Implications |
|-------|-------------|---------------------|
| **Empty** | No data yet | "No rubrics yet. Create your first rubric!" with CTA |
| **Loading** | Fetching data | Skeleton loaders for lists, spinner for actions |
| **Partial** | AI processing | "Generating feedback..." with progress indicator |
| **Loaded** | Full data available | Standard view with all content |
| **Error** | Failed to load | Error message with retry button |
| **Offline** | No connection | "You're offline. Some features unavailable." |

### Screen-Specific States

| Screen | Empty State | Error State |
|--------|-------------|-------------|
| Rubric List | "No rubrics yet. Create your first one!" + CTA | "Couldn't load rubrics. Retry?" |
| Submission List | "No submissions yet. Share your code with students!" | "Couldn't load submissions. Retry?" |
| Review Feedback | N/A (always has data) | "Couldn't load feedback. Retry?" |
| My Submissions (Student) | "No submissions yet. Enter a code to get started!" | "Couldn't load submissions. Retry?" |
| Feedback Report | N/A (only shown when ready) | "Couldn't load feedback. Retry?" |

---

## Screen Relationship Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        TEACHER FLOW                              │
└─────────────────────────────────────────────────────────────────┘

  ┌──────────┐     ┌─────────────┐     ┌───────────────┐
  │  Login   │────▶│  Dashboard  │────▶│  Rubric List  │
  └──────────┘     └─────────────┘     └───────────────┘
                         │                     │
                         │                     ▼
                         │              ┌───────────────┐
                         │              │ Create Rubric │
                         │              └───────────────┘
                         │                     │
                         │                     ▼
                         │              ┌───────────────┐
                         └─────────────▶│ Rubric Detail │
                                        └───────────────┘
                                               │
                                               ▼
                                        ┌───────────────┐
                                        │Submission List│
                                        └───────────────┘
                                               │
                                               ▼
                                        ┌───────────────┐
                                        │Review Feedback│
                                        └───────────────┘
                                               │
                                               ▼
                                        ┌───────────────┐
                                        │   Approved!   │
                                        └───────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                        STUDENT FLOW                              │
└─────────────────────────────────────────────────────────────────┘

  ┌──────────┐     ┌─────────────┐     ┌───────────────┐
  │  Login   │────▶│ Enter Code  │────▶│ Upload Essay  │
  └──────────┘     └─────────────┘     └───────────────┘
                         │                     │
                         │                     ▼
                         │              ┌───────────────┐
                         │              │    Status     │
                         │              │  (Processing) │
                         │              └───────────────┘
                         │                     │
                         │                     ▼ (when ready)
                         │              ┌───────────────┐
                         │              │   Feedback    │
                         │              │    Report     │
                         │              └───────────────┘
                         │
                         ▼
                  ┌─────────────┐
                  │    My       │
                  │ Submissions │
                  └─────────────┘
```

---

## Validation Checklist

- [x] All features from scope have corresponding screens
- [x] Navigation is max 4 items (simple for both roles)
- [x] User can reach any screen in ≤3 taps/clicks
- [x] Most important actions are immediately visible (Create Rubric, Pending Reviews)
- [x] Back/exit paths are clear from every screen
- [x] Structure supports the primary user flow (create → share → review → release)
- [x] Teacher and Student experiences are cleanly separated
- [x] Access control prevents cross-user data leakage

---

*Previous: [04-feature-scoping.md](04-feature-scoping.md) | Next: [06-user-flows.md](06-user-flows.md)*
