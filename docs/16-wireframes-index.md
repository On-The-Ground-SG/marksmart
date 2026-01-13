# 16 - Interactive Wireframes

*Visual mockups for design review and developer handoff*

---

## Overview

These React-based wireframes provide interactive demonstrations of key screens. They are designed to:

1. **Communicate design intent** to stakeholders
2. **Test interactions** before development
3. **Serve as reference** for developers
4. **Validate user flows** with test users

---

## Wireframe Inventory

| File | Screen | User | Key Features |
|------|--------|------|--------------|
| `teacher-dashboard.jsx` | Teacher Dashboard | Teacher | Stats cards, rubric list, activity feed, copy code |
| `student-enter-code.jsx` | Enter Code + Upload | Student | Code validation, file upload, success state |
| `create-rubric.jsx` | Create Rubric Wizard | Teacher | 3-step form, criteria management, code generation |
| `feedback-report.jsx` | Feedback Report | Student | Expandable sections, rubric breakdown, annotations |
| `review-feedback.jsx` | Review Feedback | Teacher | Split view, inline editing, approve flow |

---

## Screen Details

### Teacher Dashboard (teacher-dashboard.jsx)

**Purpose:** Central hub for teachers to see pending work and manage rubrics.

**Key Interactions:**
- Click stats cards to navigate to filtered views
- Copy rubric codes with one click
- View recent activity
- Quick access to create new rubric

**States Demonstrated:**
- Default (with data)
- Copy code feedback ("Copied!")

---

### Student Enter Code + Upload (student-enter-code.jsx)

**Purpose:** Simple flow for students to submit essays.

**Key Interactions:**
- Enter 6-character code
- Validation feedback
- File drag-and-drop
- Upload progress
- Success confirmation

**States Demonstrated:**
- Empty code field
- Invalid code error
- Valid code → Upload screen
- File selected
- Uploading
- Submitted success

---

### Create Rubric Wizard (create-rubric.jsx)

**Purpose:** Guide teachers through rubric creation.

**Key Interactions:**
- 3-step progress indicator
- Form validation
- Add/remove criteria
- Weight calculation (must total 100%)
- Code generation success

**States Demonstrated:**
- Step 1: Basic info
- Step 2: Criteria (with validation)
- Step 3: Custom instructions
- Success modal with generated code

---

### Feedback Report (feedback-report.jsx)

**Purpose:** Display detailed feedback to students.

**Key Interactions:**
- Expand/collapse sections
- Progress bars for scores
- Hover annotations in essay view
- Download PDF button

**States Demonstrated:**
- Default (rubric expanded)
- All sections expanded
- Hover states on annotations

---

### Review Feedback (review-feedback.jsx)

**Purpose:** Teacher reviews and edits AI feedback before release.

**Key Interactions:**
- Split-screen view (essay left, feedback right)
- Click to edit any feedback section
- Inline text editing
- Regenerate button
- Approve confirmation modal
- Previous/Next navigation

**States Demonstrated:**
- Default (viewing)
- Editing mode
- Approve confirmation
- Success (released)

---

## Technical Notes

### Framework
- **React** with functional components
- **Tailwind CSS** for styling
- **No external dependencies** (for portability)

### Color System Used
```
Primary: #2563EB (blue-600)
Success: #16A34A (green-600)
Warning: #D97706 (amber-600)
Error: #DC2626 (red-600)
Background: #F8FAFC (slate-50)
Surface: #FFFFFF
Border: #E2E8F0 (slate-200)
Text: #1E293B (slate-800)
```

### Typography
- Font: System UI (Tailwind default)
- Headings: font-bold or font-semibold
- Body: Regular weight

---

## Usage Instructions

### For Stakeholder Review
1. Copy wireframe code into any React environment
2. Or use Claude's artifact system to render directly
3. Click through interactions to test flows
4. Note any feedback for design iterations

### For Developer Handoff
1. Use as reference for component structure
2. Extract Tailwind classes for styling
3. Implement actual data fetching and state management
4. Connect to backend APIs

---

## Not Included in Wireframes

The following screens are simpler and can be built directly from specifications:

- Login/Register (standard auth forms)
- Settings (simple form)
- Rubric List (table view)
- Submission List (table view)
- My Submissions (simple list)

---

## Next Steps

1. [ ] Review wireframes with stakeholders
2. [ ] Gather feedback on interactions
3. [ ] Iterate on problem areas
4. [ ] Handoff to development
5. [ ] Build component library

---

*Supplementary to: [08-screen-specifications.md](08-screen-specifications-ai-marking-assistant.md)*
