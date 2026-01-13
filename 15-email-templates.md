# 15 - Email Templates

*Notification email content and design*

---

## Email Design Guidelines

### Brand Consistency

| Element | Specification |
|---------|---------------|
| Logo | MarkSmart logo, 120px wide, centered |
| Primary color | #2563EB (buttons, links) |
| Background | #F8FAFC |
| Card background | #FFFFFF |
| Text color | #1E293B |
| Font | System fonts (Arial, Helvetica, sans-serif) |

### Layout Structure

```
┌─────────────────────────────────────────┐
│              LOGO                        │
├─────────────────────────────────────────┤
│                                         │
│          [MAIN CONTENT]                 │
│                                         │
│           [CTA BUTTON]                  │
│                                         │
├─────────────────────────────────────────┤
│          Footer & Links                 │
└─────────────────────────────────────────┘
```

---

## Email 1: Feedback Ready (Student)

**Trigger:** Teacher approves feedback  
**Recipient:** Student (via submission email or account email)  
**Priority:** MVP

### Subject Line Options

- "Your feedback for [Assignment Name] is ready"
- "Feedback ready: [Assignment Name]"
- "[Teacher Name] has reviewed your essay"

### Email Content

```html
Subject: Your feedback for History SBQ Assessment is ready

─────────────────────────────────────────

[MarkSmart Logo]

─────────────────────────────────────────

Hi Marcus,

Great news! Your teacher has reviewed your essay and 
your feedback is ready to view.

┌─────────────────────────────────────────┐
│                                         │
│  ASSIGNMENT                             │
│  History SBQ Assessment                 │
│                                         │
│  SUBMITTED                              │
│  January 13, 2026                       │
│                                         │
│  GRADE                                  │
│  B+ (78%)                               │
│                                         │
│         [View Your Feedback]            │
│                                         │
└─────────────────────────────────────────┘

Your feedback includes:
• Overall assessment and grade
• Scores for each marking criterion
• Specific suggestions for improvement

Questions? Reply to this email or contact your teacher.

─────────────────────────────────────────

MarkSmart — AI-powered essay feedback

[Unsubscribe] | [Privacy Policy]
```

### Plain Text Version

```
Your feedback for History SBQ Assessment is ready

Hi Marcus,

Great news! Your teacher has reviewed your essay and your feedback is ready to view.

Assignment: History SBQ Assessment
Submitted: January 13, 2026
Grade: B+ (78%)

View your feedback: [LINK]

Your feedback includes:
- Overall assessment and grade
- Scores for each marking criterion
- Specific suggestions for improvement

Questions? Reply to this email or contact your teacher.

—
MarkSmart
```

---

## Email 2: Submission Received (Student)

**Trigger:** Student successfully uploads essay  
**Recipient:** Student  
**Priority:** V1.0

### Subject Line

- "Essay submitted: [Assignment Name]"

### Email Content

```html
Subject: Essay submitted: History SBQ Assessment

─────────────────────────────────────────

[MarkSmart Logo]

─────────────────────────────────────────

Hi Marcus,

We've received your essay submission. Here's what happens next:

┌─────────────────────────────────────────┐
│                                         │
│  ✓ SUBMITTED                            │
│  History SBQ Assessment                 │
│  Code: HST2345                          │
│                                         │
│  FILE                                   │
│  essay_marcus_wong.pdf (2.3 MB)         │
│                                         │
│  SUBMITTED                              │
│  January 13, 2026 at 2:45 PM            │
│                                         │
└─────────────────────────────────────────┘

WHAT'S NEXT?

1. Your essay is being analyzed (takes about 1 minute)
2. Your teacher will review the feedback
3. We'll email you when feedback is ready

Track your submission status anytime:

         [View Submission Status]

─────────────────────────────────────────

MarkSmart — AI-powered essay feedback

[Unsubscribe] | [Privacy Policy]
```

---

## Email 3: Pending Reviews Reminder (Teacher)

**Trigger:** Scheduled (3 days after submissions received)  
**Recipient:** Teacher  
**Priority:** V1.0

### Subject Line

- "You have [X] essays waiting for review"
- "Pending reviews: [X] essays need your attention"

### Email Content

```html
Subject: You have 5 essays waiting for review

─────────────────────────────────────────

[MarkSmart Logo]

─────────────────────────────────────────

Hi Rachel,

You have 5 essays waiting for your review. Students are 
eager to receive their feedback!

┌─────────────────────────────────────────┐
│                                         │
│  PENDING REVIEWS                        │
│                                         │
│  History SBQ Assessment (HST2345)       │
│  3 submissions • Oldest: 3 days ago     │
│                                         │
│  Literature Essay Q1 (LIT7891)          │
│  2 submissions • Oldest: 2 days ago     │
│                                         │
│         [Review Submissions]            │
│                                         │
└─────────────────────────────────────────┘

Quick tip: Reviews typically take 2-3 minutes per essay. 
The AI has already done the heavy lifting!

─────────────────────────────────────────

MarkSmart — AI-powered essay feedback

[Unsubscribe from reminders] | [Email Settings]
```

---

## Email 4: Welcome Email (New User)

**Trigger:** Account creation  
**Recipient:** New teacher or student  
**Priority:** V1.0

### Teacher Version

```html
Subject: Welcome to MarkSmart

─────────────────────────────────────────

[MarkSmart Logo]

─────────────────────────────────────────

Welcome to MarkSmart, Rachel!

You're on your way to faster, more detailed essay feedback.

HERE'S HOW IT WORKS:

┌─────────────────────────────────────────┐
│                                         │
│  1. CREATE A RUBRIC                     │
│     Define your marking criteria        │
│                                         │
│  2. SHARE YOUR CODE                     │
│     Students use this to submit         │
│                                         │
│  3. REVIEW & RELEASE                    │
│     AI generates feedback, you approve  │
│                                         │
│         [Create Your First Rubric]      │
│                                         │
└─────────────────────────────────────────┘

WHAT TEACHERS ARE SAYING:

"I used to spend 20+ hours marking essays. Now it's 
under 5 hours — and the feedback is better!"
— History Teacher, Singapore

Need help? Reply to this email or visit our Help Center.

─────────────────────────────────────────

MarkSmart — AI-powered essay feedback

[Help Center] | [Privacy Policy]
```

### Student Version

```html
Subject: Welcome to MarkSmart

─────────────────────────────────────────

[MarkSmart Logo]

─────────────────────────────────────────

Welcome to MarkSmart!

You're all set to submit essays and receive detailed feedback.

HOW TO SUBMIT:

┌─────────────────────────────────────────┐
│                                         │
│  1. GET YOUR CODE                       │
│     Your teacher will give you a        │
│     6-character assignment code         │
│                                         │
│  2. UPLOAD YOUR ESSAY                   │
│     PDF or Word document                │
│                                         │
│  3. GET FEEDBACK                        │
│     We'll email you when it's ready     │
│                                         │
│         [Submit an Essay]               │
│                                         │
└─────────────────────────────────────────┘

Ready to submit? Enter your assignment code to get started.

─────────────────────────────────────────

MarkSmart — AI-powered essay feedback

[Help] | [Privacy Policy]
```

---

## Email 5: Password Reset

**Trigger:** User requests password reset  
**Recipient:** User  
**Priority:** MVP

### Email Content

```html
Subject: Reset your MarkSmart password

─────────────────────────────────────────

[MarkSmart Logo]

─────────────────────────────────────────

Hi,

We received a request to reset your password. Click 
the button below to create a new password:

         [Reset Password]

This link expires in 1 hour.

If you didn't request this, you can safely ignore 
this email. Your password won't be changed.

─────────────────────────────────────────

MarkSmart — AI-powered essay feedback
```

---

## Email Variables

### Available Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `{{user_name}}` | User's display name | "Rachel" |
| `{{user_email}}` | User's email | "rachel@school.edu" |
| `{{assignment_name}}` | Rubric name | "History SBQ Assessment" |
| `{{assignment_code}}` | 6-character code | "HST2345" |
| `{{submission_date}}` | Date submitted | "January 13, 2026" |
| `{{submission_time}}` | Time submitted | "2:45 PM" |
| `{{file_name}}` | Uploaded file name | "essay_marcus_wong.pdf" |
| `{{file_size}}` | File size | "2.3 MB" |
| `{{grade_letter}}` | Letter grade | "B+" |
| `{{grade_percentage}}` | Percentage | "78" |
| `{{pending_count}}` | Number pending | "5" |
| `{{oldest_days}}` | Days since oldest | "3" |
| `{{feedback_url}}` | Link to feedback | "[URL]" |
| `{{reset_url}}` | Password reset link | "[URL]" |
| `{{dashboard_url}}` | Link to dashboard | "[URL]" |

---

## Email Footer Templates

### Standard Footer

```html
─────────────────────────────────────────

MarkSmart — AI-powered essay feedback

[Help Center] | [Privacy Policy] | [Terms of Service]

You're receiving this email because you have a 
MarkSmart account. 

[Unsubscribe from marketing emails]

© 2026 MarkSmart. All rights reserved.
```

### Transactional Footer (cannot unsubscribe)

```html
─────────────────────────────────────────

This is a transactional email related to your 
MarkSmart account.

[Help Center] | [Privacy Policy]

© 2026 MarkSmart. All rights reserved.
```

---

## Email Delivery Settings

### SendGrid Configuration

| Setting | Value |
|---------|-------|
| From name | "MarkSmart" |
| From email | "notifications@marksmart.app" |
| Reply-to | "support@marksmart.app" |
| Category | "transactional" or "marketing" |

### Email Categories

| Email | Category | Can Unsubscribe? |
|-------|----------|------------------|
| Feedback Ready | Transactional | No |
| Submission Received | Transactional | No |
| Pending Reminder | Marketing | Yes |
| Welcome | Marketing | Yes |
| Password Reset | Transactional | No |

---

## Testing Checklist

Before launch, test each email:

- [ ] Variables populate correctly
- [ ] Links work (including deep links)
- [ ] Renders correctly in Gmail, Outlook, Apple Mail
- [ ] Mobile responsive
- [ ] Plain text version readable
- [ ] Unsubscribe link works
- [ ] SPF/DKIM configured (deliverability)
- [ ] No spam trigger words

---

*Supplementary to: [09-technical-considerations.md](09-technical-considerations-ai-marking-assistant.md)*
