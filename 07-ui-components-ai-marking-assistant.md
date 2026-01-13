# 07 - UI Components: AI Marking Assistant

*Define reusable components and design patterns*

---

## Design Foundation

### Platform Guidelines

**Primary Platform:** ☑ Web (responsive for tablet)

**Design System Base:** 
- [x] Material Design 3 (via Tailwind + shadcn/ui)
- [ ] Apple Human Interface Guidelines
- [ ] Custom
- [ ] No-code platform default

**Design Philosophy:**
- Clean, professional aesthetic (education sector)
- High contrast for readability
- Generous whitespace to reduce cognitive load
- Clear visual hierarchy for feedback content
- Accessible (teachers may have visual impairments)

---

## Color System

### Brand Colors

| Name | Hex | Usage |
|------|-----|-------|
| Primary | #2563EB | Main actions, key UI (Blue) |
| Primary Dark | #1D4ED8 | Hover states, emphasis |
| Secondary | #0891B2 | Supporting elements (Cyan) |
| Accent | #F59E0B | Highlights, notifications (Amber) |

### Semantic Colors

| Name | Hex | Usage |
|------|-----|-------|
| Success | #10B981 | Confirmations, approved status (Green) |
| Warning | #F59E0B | Caution, pending status (Amber) |
| Error | #EF4444 | Errors, destructive actions (Red) |
| Info | #3B82F6 | Information, tips (Blue) |

### Neutrals

| Name | Hex | Usage |
|------|-----|-------|
| Background | #F8FAFC | Page/screen background (Slate-50) |
| Surface | #FFFFFF | Cards, elevated elements |
| Border | #E2E8F0 | Dividers, outlines (Slate-200) |
| Text Primary | #1E293B | Headlines, body (Slate-800) |
| Text Secondary | #64748B | Labels, captions (Slate-500) |
| Text Disabled | #94A3B8 | Inactive elements (Slate-400) |

### Status Badge Colors

| Status | Background | Text | Usage |
|--------|------------|------|-------|
| Processing | #FEF3C7 | #92400E | Amber-100 / Amber-800 |
| Awaiting Review | #DBEAFE | #1E40AF | Blue-100 / Blue-800 |
| Feedback Ready | #D1FAE5 | #065F46 | Green-100 / Green-800 |
| Error | #FEE2E2 | #991B1B | Red-100 / Red-800 |

---

## Typography

### Type Scale

| Style | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| H1 | 30px | 700 (Bold) | 1.2 | Page titles |
| H2 | 24px | 600 (Semibold) | 1.3 | Section headers |
| H3 | 20px | 600 (Semibold) | 1.4 | Card titles, subsections |
| H4 | 16px | 600 (Semibold) | 1.4 | Small headers |
| Body | 16px | 400 (Regular) | 1.5 | Main content |
| Body Small | 14px | 400 (Regular) | 1.5 | Secondary content |
| Caption | 12px | 400 (Regular) | 1.4 | Labels, hints, timestamps |
| Button | 14px | 500 (Medium) | 1 | CTAs |

### Font Family

- **Primary:** Inter (or system-ui fallback)
- **Monospace:** JetBrains Mono (for code display, if needed)

---

## Spacing System

### Base Unit: 4px

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Inline spacing, icon gaps |
| sm | 8px | Component padding (small) |
| md | 16px | Component padding, gaps |
| lg | 24px | Section gaps |
| xl | 32px | Major sections |
| 2xl | 48px | Page margins (desktop) |

---

## Component Library

### Buttons

| Variant | Appearance | Usage |
|---------|------------|-------|
| Primary | Blue filled (#2563EB), white text | Main actions (Save, Submit, Approve) |
| Secondary | White with blue border | Alternative actions (Cancel, Back) |
| Tertiary | Text only (blue) | Low priority, links |
| Destructive | Red filled (#EF4444), white text | Delete, remove |
| Ghost | Transparent, gray text | Subtle actions |
| Disabled | Gray background (#E2E8F0), gray text | Inactive state |

**Button States:**
- Default: Standard appearance
- Hover: Darker shade (Primary Dark)
- Pressed: Even darker, slight scale down
- Focused: Blue ring (2px outline)
- Loading: Spinner replaces text
- Disabled: Grayed out, no interactions

**Button Sizes:**
- Small: Height 32px, padding 12px horizontal
- Medium (default): Height 40px, padding 16px horizontal
- Large: Height 48px, padding 24px horizontal

**Icon Buttons:**
- Size: 36px × 36px (touch target)
- Use for actions like copy, edit, delete in tight spaces

---

### Form Elements

#### Text Input

| State | Appearance |
|-------|------------|
| Default | White background, gray border, placeholder text |
| Focused | Blue border (2px), subtle blue shadow |
| Filled | Black text, gray border |
| Error | Red border, red helper text below |
| Disabled | Gray background, gray border |

**Input Specifications:**
- Height: 40px
- Border radius: 6px
- Padding: 12px horizontal
- Font: Body (16px)

**Variants:**
- [x] Standard text
- [x] Email
- [x] Password (with show/hide toggle)
- [ ] Phone number
- [x] Multiline (textarea)
- [x] Search (with icon)

#### Textarea

- Min height: 120px
- Max height: 400px (then scroll)
- Character counter in bottom right
- Same states as text input

#### Select / Dropdown

| State | Appearance |
|-------|------------|
| Default | White background, gray border, chevron icon |
| Open | Blue border, dropdown menu visible below |
| Selected | Display selected value |
| Disabled | Gray background |

**Dropdown Menu:**
- Max height: 300px (then scroll)
- Padding: 8px vertical
- Item height: 36px
- Hover: Light blue background

#### Selection Controls

| Component | Usage |
|-----------|-------|
| Checkbox | Multiple selections (criteria list) |
| Radio | Single selection from group |
| Toggle/Switch | On/off binary (settings) |
| Dropdown/Select | Long list selection (subject types) |
| Segmented Control | 2-5 mutually exclusive options (status filter) |

#### File Upload

**Drop Zone:**
- Dashed border (#E2E8F0)
- Icon: Upload cloud
- Text: "Drag and drop your file here, or click to browse"
- Accepts: PDF, DOCX
- Max size: 10MB
- On drag over: Blue dashed border, light blue background

**After Upload:**
- File card showing: filename, size, file type icon
- Remove button (X)

---

### Navigation Components

| Component | Usage | Notes |
|-----------|-------|-------|
| Side Nav | Teacher primary nav | Desktop only, collapsible |
| Top App Bar | Screen title, actions | Back button, page title, action buttons |
| Breadcrumbs | Hierarchical location | Rubrics > HST2345 > Submissions |
| Tabs | Section switching | Feedback Report sections |
| Pagination | Long lists | Submission list (if >20 items) |
| Stepper | Multi-step forms | Create Rubric wizard |

**Side Navigation:**
- Width: 240px (expanded), 64px (collapsed)
- Items: Icon + label
- Active: Blue background (#EFF6FF), blue text
- Hover: Light gray background

**Stepper:**
- Horizontal: 3 steps for Create Rubric
- Active step: Blue circle with number
- Completed: Blue circle with checkmark
- Upcoming: Gray circle with number

---

### Content Containers

#### Cards

| Variant | Content | Actions |
|---------|---------|---------|
| Basic | Title, description | Tap to navigate |
| Rubric Card | Name, code, subject badge, submission count | Click to view detail |
| Submission Card | Student ID, date, status badge | Click to review |
| Feedback Section | Header + content | Expand/collapse |

**Card Specifications:**
- Background: White (#FFFFFF)
- Border: 1px solid #E2E8F0
- Border radius: 8px
- Padding: 16px
- Shadow: 0 1px 3px rgba(0,0,0,0.1)

#### Lists

| Variant | Content | Right Element |
|---------|---------|---------------|
| Rubric List Item | Name, subject, code | Submission count, chevron |
| Submission List Item | Student ID, date | Status badge, chevron |
| Criterion Row | Name, description | Weighting input, delete button |

#### Modals/Dialogs

| Type | Usage | Actions |
|------|-------|---------|
| Alert | Simple message | OK |
| Confirmation | Delete rubric? | Confirm, Cancel |
| Success | Code generated! | Copy Code, Close |
| Full screen | (Not used in MVP) | |

**Modal Specifications:**
- Max width: 500px
- Border radius: 12px
- Padding: 24px
- Overlay: Black at 50% opacity

---

### Feedback Components

| Component | Usage | Duration |
|-----------|-------|----------|
| Toast | Brief message (Copied!, Saved!) | 3 seconds |
| Banner | Persistent message (Pending reviews) | Until dismissed |
| Progress bar | File upload progress | Until complete |
| Spinner | Loading state | Until loaded |
| Skeleton | Content placeholder | Until loaded |

**Toast:**
- Position: Bottom center
- Background: Slate-800
- Text: White
- Icon: Check (success), X (error), Info (info)
- Auto-dismiss: 3-5 seconds

---

### Status Indicators

| Component | Usage |
|-----------|-------|
| Badge | Submission count (on rubric card) |
| Status Chip | Processing, Awaiting Review, Feedback Ready |
| Progress Ring | AI processing percentage |
| Dot | Unread notification indicator |

**Status Chip Specifications:**
- Height: 24px
- Border radius: 12px (pill shape)
- Padding: 4px 12px
- Font: Caption (12px), medium weight

---

## Feedback Report Components

### Overall Summary Card

```
┌────────────────────────────────────────────────────────────┐
│  OVERALL ASSESSMENT                                        │
│                                                            │
│  ┌─────────┐                                              │
│  │  B+     │  "Strong analysis with room for improvement  │
│  │ (78%)   │   in evidence citation."                     │
│  └─────────┘                                              │
│                                                            │
│  ✓ Key Strengths                    ⚠ Areas for Improvement│
│  • Clear thesis statement           • More source quotes   │
│  • Good paragraph structure         • Deeper contextualization│
│  • Accurate historical facts        • Conclusion needs work │
└────────────────────────────────────────────────────────────┘
```

### Rubric Breakdown Row

```
┌────────────────────────────────────────────────────────────┐
│  Source Analysis                              7/10   70%  │
│  ─────────────────────────────────────────── ████████░░   │
│                                                            │
│  You correctly identified the author's purpose but didn't │
│  consider how the historical context might bias their     │
│  perspective on colonial trade policies.                  │
└────────────────────────────────────────────────────────────┘
```

### Inline Annotation (in essay view)

```
The trade routes were [very important](highlight:yellow) to the economy.

┌──────────────────────────────────────┐
│ 💡 Consider using more specific      │
│    language. "Very important" is     │
│    vague. What specific impact did   │
│    trade routes have?                │
└──────────────────────────────────────┘
```

---

## Interaction Patterns

### Gestures (Web)

| Gesture | Action |
|---------|--------|
| Click | Select, activate, navigate |
| Hover | Show tooltip, highlight |
| Drag & drop | File upload |
| Double-click | (Not used — avoid ambiguity) |
| Scroll | Navigate long content |

### Transitions

| From | To | Animation |
|------|---|-----------|
| List | Detail | Slide right / fade |
| Modal open | | Fade in + scale up |
| Modal close | | Fade out + scale down |
| Section expand | | Slide down (accordion) |
| Toast appear | | Slide up from bottom |

### Keyboard Shortcuts (Teacher Dashboard)

| Shortcut | Action |
|----------|--------|
| Cmd/Ctrl + N | New rubric |
| Cmd/Ctrl + Enter | Approve feedback |
| Escape | Close modal |
| Tab | Navigate form fields |

---

## Empty States

Each empty state needs:
- Illustration or icon
- Headline
- Description
- CTA button

| Screen | Empty State Message | CTA |
|--------|---------------------|-----|
| Rubric List | "No rubrics yet. Create your first marking rubric to get started!" | "Create Rubric" button |
| Submission List | "No submissions yet. Share your code with students to start receiving essays." | "Copy Code" button |
| My Submissions (Student) | "No submissions yet. Enter your teacher's code to submit your first essay." | "Enter Code" button |

---

## Loading States

| Context | Loading Pattern |
|---------|-----------------|
| Initial page load | Full page skeleton |
| List items | Skeleton rows (3-5 rows) |
| Card content | Skeleton card |
| Button action | Spinner inside button |
| File upload | Progress bar |
| AI generation | Progress ring + status text |

**AI Processing Indicator:**
```
┌──────────────────────────────────────┐
│     ○○○○○○○○○○                       │
│     Analyzing essay...               │
│     This usually takes 30-60 seconds │
└──────────────────────────────────────┘
```

---

## Error States

| Error Type | Visual | Copy |
|------------|--------|------|
| Form validation | Red border + message below field | "Rubric name is required" |
| Connection | Banner at top | "Connection lost. Trying to reconnect..." |
| Server error | Full screen | "Something went wrong. Please try again." |
| Empty search | Illustration | "No results for '[query]'" |
| Permission | Lock icon | "You don't have access to this rubric" |
| File error | Red file icon | "This file type isn't supported. Please upload a PDF or Word document." |

---

## Accessibility Checklist

- [x] Color contrast meets WCAG 2.1 AA (4.5:1 text, 3:1 UI)
- [x] Touch/click targets minimum 44x44px
- [x] Focus states visible (blue ring)
- [x] Error messages associated with fields (aria-describedby)
- [x] Alternative text for images and icons
- [x] Logical tab order
- [x] Screen reader labels for status badges
- [x] No color-only indicators (icons + color)

---

## Component Quick Reference

*Components needed for this app*

| Component | Need? | Variants Needed |
|-----------|-------|-----------------|
| Primary button | ☑ | Default, Hover, Loading, Disabled |
| Secondary button | ☑ | Default, Hover, Disabled |
| Destructive button | ☑ | Default, Hover, Disabled |
| Text input | ☑ | Default, Focus, Error, Disabled |
| Textarea | ☑ | Default, Focus, Error |
| Select dropdown | ☑ | Default, Open, Disabled |
| File upload | ☑ | Default, Drag Over, Uploaded |
| Card | ☑ | Basic, Rubric, Submission |
| List item | ☑ | Rubric, Submission, Criterion |
| Modal | ☑ | Alert, Confirmation, Success |
| Toast | ☑ | Success, Error, Info |
| Side nav | ☑ | Expanded, Collapsed |
| Stepper | ☑ | 3-step wizard |
| Status badge | ☑ | Processing, Awaiting, Ready, Error |
| Progress bar | ☑ | Determinate, Indeterminate |
| Skeleton | ☑ | Card, List row, Page |
| Tabs | ☑ | Default, Underline style |
| Accordion | ☑ | For feedback sections |

---

*Previous: [06-user-flows.md](06-user-flows.md) | Next: [08-screen-specifications.md](08-screen-specifications.md)*
