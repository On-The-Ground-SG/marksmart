# 14 - Copy & Microcopy Guide

*All UI text, messages, and content specifications*

---

## Voice & Tone Guidelines

### Brand Voice

| Attribute | Description | Example |
|-----------|-------------|---------|
| **Supportive** | Encouraging, helpful, never condescending | "Great progress! Here's how to make it even better." |
| **Clear** | Simple language, no jargon | "Share this code" not "Distribute this identifier" |
| **Professional** | Educational context, trustworthy | Avoid slang, maintain credibility |
| **Efficient** | Respect teachers' time | Short, actionable messages |

### Tone by Context

| Context | Tone | Example |
|---------|------|---------|
| Success messages | Warm, celebratory | "Your rubric is ready! Here's your code." |
| Error messages | Calm, helpful | "We couldn't save your rubric. Check your connection and try again." |
| Instructions | Direct, clear | "Enter the 6-character code from your teacher." |
| Empty states | Encouraging, action-oriented | "No submissions yet. Share your code to get started." |
| Feedback to students | Constructive, balanced | Always start with strengths |

---

## Navigation & Headers

### Page Titles

| Screen | Title | Subtitle (if applicable) |
|--------|-------|--------------------------|
| Teacher Dashboard | "Dashboard" | — |
| Rubric List | "My Rubrics" | — |
| Create Rubric | "Create New Rubric" | — |
| Rubric Detail | "[Rubric Name]" | — |
| Submission List | "Submissions" | "[Rubric Name]" |
| Review Feedback | "Review Feedback" | "[Student Name] • [Code]" |
| Student Home | "Submit Your Essay" | — |
| Upload Essay | "Upload Essay" | "[Assignment Name]" |
| Submission Status | "Submission Status" | — |
| Feedback Report | "Your Feedback" | "[Assignment Name]" |
| My Submissions | "My Submissions" | — |
| Settings | "Settings" | — |

### Navigation Labels

| Item | Label |
|------|-------|
| Home/Dashboard | "Dashboard" |
| Rubrics | "Rubrics" |
| Pending Reviews | "Pending" |
| Settings | "Settings" |
| New Submission | "Submit Essay" |
| My Submissions | "My Submissions" |
| Help | "Help" |
| Logout | "Log out" |

---

## Buttons & Actions

### Primary Actions

| Context | Button Label | Notes |
|---------|--------------|-------|
| Create rubric | "Create Rubric" | |
| Save rubric (step progress) | "Next" | During wizard |
| Save rubric (final) | "Save & Generate Code" | |
| Copy code | "Copy Code" | Or icon with "Copied!" feedback |
| Submit essay | "Submit Essay" | |
| Approve feedback | "Approve & Release" | |
| Regenerate feedback | "Regenerate" | |
| View feedback | "View Feedback" | |
| Download | "Download PDF" | |

### Secondary Actions

| Context | Button Label |
|---------|--------------|
| Cancel | "Cancel" |
| Back | "Back" |
| Edit | "Edit" |
| Delete | "Delete" |
| Clear filters | "Clear filters" |
| View all | "View All" |

### Destructive Actions

| Context | Button Label | Confirmation |
|---------|--------------|--------------|
| Delete rubric | "Delete" | "Delete this rubric?" |
| Remove submission | "Remove" | "Remove this submission?" |
| Reset | "Reset" | Contextual |

---

## Form Labels & Placeholders

### Create Rubric Form

| Field | Label | Placeholder | Helper Text |
|-------|-------|-------------|-------------|
| Rubric name | "Rubric Name" | "e.g., History SBQ Assessment" | — |
| Subject | "Subject" | "Select subject..." | — |
| Description | "Description" | "Describe the assignment (optional)" | "This helps students understand the assignment" |
| Criterion name | "Criterion Name" | "e.g., Source Analysis" | — |
| Criterion description | "Description" | "What does this criterion assess?" | — |
| Criterion weight | "Weight" | "30" | "%" suffix |
| Custom instructions | "Custom Instructions" | "Add special instructions for the AI marker..." | "Optional but recommended" |

### Authentication Forms

| Field | Label | Placeholder |
|-------|-------|-------------|
| Email | "Email" | "you@school.edu" |
| Password | "Password" | "••••••••" |
| Name | "Full Name" | "Your name" |
| Role | "I am a..." | — (radio: Teacher / Student) |

### Student Forms

| Field | Label | Placeholder | Helper Text |
|-------|-------|-------------|-------------|
| Assignment code | "Assignment Code" | "e.g., HST2345" | "Get this from your teacher" |
| Name/ID | "Your Name (optional)" | "e.g., Marcus Wong" | "Helps your teacher identify your work" |
| File upload | — | "Drag and drop your file here, or click to browse" | "PDF or Word document, max 10MB" |

---

## Error Messages

### Form Validation

| Error | Message |
|-------|---------|
| Required field empty | "[Field name] is required" |
| Email invalid | "Please enter a valid email address" |
| Password too short | "Password must be at least 8 characters" |
| Rubric name too short | "Rubric name must be at least 3 characters" |
| Weights don't sum to 100 | "Weights must total 100% (currently [X]%)" |
| No criteria added | "Add at least one criterion" |
| File wrong type | "Please upload a PDF or Word document" |
| File too large | "File must be less than 10MB" |
| Code not found | "Code not found. Check with your teacher." |
| Code expired | "This assignment is no longer accepting submissions" |

### System Errors

| Error | Message | CTA |
|-------|---------|-----|
| Network error | "Connection lost. Check your internet and try again." | "Retry" |
| Server error | "Something went wrong. Please try again." | "Retry" |
| AI generation failed | "We couldn't generate feedback. Please try again." | "Retry" |
| Session expired | "Your session has expired. Please log in again." | "Log in" |
| Permission denied | "You don't have access to this page." | "Go to Dashboard" |
| Not found | "Page not found." | "Go to Dashboard" |

### Contextual Errors

| Context | Error | Message |
|---------|-------|---------|
| Login | Wrong password | "Incorrect password. Try again or reset your password." |
| Login | Account not found | "No account found with this email. Want to register?" |
| Upload | Processing failed | "We couldn't read your file. Try a different file or contact support." |
| Review | Save failed | "Couldn't save your changes. Your edits are saved locally." |

---

## Success Messages

### Toast Notifications

| Action | Message | Duration |
|--------|---------|----------|
| Code copied | "Copied!" | 2s |
| Rubric saved | "Rubric saved" | 3s |
| Feedback approved | "Feedback released to student" | 3s |
| Changes saved | "Changes saved" | 2s |
| Essay uploaded | "Essay uploaded successfully" | 3s |
| Settings updated | "Settings saved" | 2s |

### Success Modals

**Rubric Created:**
```
✓ Rubric Created!

Your assignment code is:

    HST2345

Share this code with your students
so they can submit their essays.

[Copy Code]
[Go to Rubric]
```

**Feedback Released:**
```
✓ Feedback Released

The student will receive an email
notification that their feedback is ready.

[Review Next] [Back to List]
```

**Essay Submitted:**
```
✓ Essay Submitted!

Your essay is being analyzed.
You'll receive an email when
feedback is ready.

[View Status]
```

---

## Empty States

### Rubric List (Empty)

**Headline:** "No rubrics yet"  
**Body:** "Create your first marking rubric to start receiving student submissions."  
**CTA:** "Create Your First Rubric"

### Submission List (Empty)

**Headline:** "No submissions yet"  
**Body:** "Share code [CODE] with your students to start receiving essays."  
**CTA:** "Copy Code"

### My Submissions - Student (Empty)

**Headline:** "No submissions yet"  
**Body:** "Enter your teacher's assignment code to submit your first essay."  
**CTA:** "Enter Code"

### Search/Filter (No Results)

**Headline:** "No results found"  
**Body:** "Try different search terms or clear your filters."  
**CTA:** "Clear filters"

### Pending Reviews (None)

**Headline:** "All caught up!"  
**Body:** "No submissions waiting for review. Great job!"  
**CTA:** — (none needed)

---

## Status Labels

### Submission Status

| Status | Label | Color |
|--------|-------|-------|
| Processing | "Processing..." | Amber |
| Awaiting Review | "Awaiting Review" | Blue |
| Feedback Ready | "Feedback Ready" | Green |
| Error | "Error" | Red |

### Student-Facing Status Messages

| Status | Title | Description |
|--------|-------|-------------|
| Processing | "Analyzing your essay..." | "This usually takes 30-60 seconds." |
| Awaiting Review | "Awaiting Teacher Review" | "Your essay has been analyzed and is waiting for your teacher to review the feedback." |
| Feedback Ready | "Your Feedback is Ready!" | "Click below to view your detailed feedback report." |
| Error | "Something went wrong" | "We couldn't process your essay. Please try uploading again or contact your teacher." |

---

## Onboarding Copy

### Teacher Welcome

**Step 1:**
```
Welcome to MarkSmart!

Let's set up your first marking rubric.
This will only take a few minutes.

[Get Started]
```

**Step 2:**
```
What subject do you teach?

This helps us provide better feedback
for your students.

[Subject dropdown]
```

**Step 3:**
```
Your rubric is ready!

Share this code with your students:

    HST2345

[Copy Code] [Go to Dashboard]
```

### Student Welcome

**Step 1:**
```
Welcome to MarkSmart!

Submit your essays and get detailed
feedback from your teacher.

[Enter Assignment Code]
```

---

## Help Text & Tooltips

### Tooltips

| Element | Tooltip |
|---------|---------|
| Copy code button | "Copy code to clipboard" |
| Regenerate button | "Generate new AI feedback" |
| Edit feedback | "Click to edit" |
| Weight field | "Percentage of total grade" |
| Custom instructions | "Special guidance for the AI marker" |

### Help Text (Under Fields)

| Field | Help Text |
|-------|-----------|
| Subject | "Choose the subject that best matches this assignment" |
| Criterion description | "The more detail you provide, the better the feedback" |
| Custom instructions | "E.g., 'Pay attention to source reliability' or 'Students should cite at least 3 examples'" |
| Student name | "This helps your teacher identify your submission" |

---

## Email Subject Lines

| Email Type | Subject Line |
|------------|--------------|
| Feedback ready | "Your feedback for [Assignment Name] is ready" |
| Submission received | "Essay submitted: [Assignment Name]" |
| Pending reminder | "You have [X] essays waiting for review" |
| Welcome | "Welcome to MarkSmart" |
| Password reset | "Reset your MarkSmart password" |

---

## Accessibility Labels

### Screen Reader Labels

| Element | aria-label |
|---------|------------|
| Copy code button | "Copy assignment code to clipboard" |
| Status badge | "Status: [status name]" |
| Progress bar | "[X] percent complete" |
| Close modal | "Close dialog" |
| Menu toggle | "Open navigation menu" |
| Search field | "Search rubrics" |

### Alt Text

| Image/Icon | Alt Text |
|------------|----------|
| Logo | "MarkSmart" |
| Empty state illustration | "No items to display" |
| Success checkmark | "Success" |
| Error icon | "Error" |
| Processing spinner | "Loading" |

---

## Character Limits

| Field | Min | Max | Display |
|-------|-----|-----|---------|
| Rubric name | 3 | 100 | Counter at max |
| Rubric description | 0 | 500 | Counter |
| Criterion name | 2 | 50 | Counter at max |
| Criterion description | 0 | 200 | Counter |
| Custom instructions | 0 | 500 | Counter |
| Student name | 0 | 100 | — |

---

*Supplementary to: [07-ui-components.md](07-ui-components-ai-marking-assistant.md)*
