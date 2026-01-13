# MarkSmart Design Kit Summary

*Complete design documentation for AI Marking Assistant*

---

## Project Overview

**App Name:** MarkSmart  
**Tagline:** AI-powered essay feedback for teachers  
**Platform:** Web (responsive)  
**Development Approach:** No-code (Base44) for MVP

---

## The Problem

Teachers spend **6-25+ hours per week** marking essays. Feedback quality degrades after the first 10-20 essays due to fatigue. Students receive feedback **2-4 weeks late**, missing the learning window.

**Target Users:** Secondary school teachers (History, Literature, Geography, Social Studies, English)

---

## The Solution

A code-based AI marking assistant that:

1. **Teachers create rubrics** with unique codes (e.g., HST2345)
2. **Students submit** using codes
3. **AI generates** multi-level feedback
4. **Teachers review** and approve before release
5. **Students receive** detailed, actionable feedback

**Key Differentiator:** Teacher maintains control — AI assists, doesn't replace.

---

## Design Kit Contents

### Core Documents (01-10)

| # | Document | Description |
|---|----------|-------------|
| 01 | Problem Definition | Problem statement, 5 Whys, success metrics |
| 02 | User Personas | Teacher, Student, Admin profiles |
| 03 | Solution Ideation | Code-based system concept, alternatives |
| 04 | Feature Scoping | MVP features, MoSCoW prioritization |
| 05 | App Structure | Screen hierarchy, navigation design |
| 06 | User Flows | Step-by-step journeys with diagrams |
| 07 | UI Components | Design system, colors, typography |
| 08 | Screen Specifications | Detailed layouts for all screens |
| 09 | Technical Considerations | Architecture, APIs, costs |
| 10 | Project Checklist | Validation, rollout plan |

### Supplementary Documents (11-16)

| # | Document | Description |
|---|----------|-------------|
| 08b | Additional Screen Specs | T4, T5, S3, S5 detailed specs |
| 11 | AI Prompt Templates | Feedback generation prompts |
| 12 | Sample Rubrics Library | 10 ready-to-use rubric templates |
| 13 | Competitive Analysis | Market positioning, competitors |
| 14 | Copy & Microcopy Guide | All UI text, messages |
| 15 | Email Templates | Notification content |
| 16 | Wireframes Index | Interactive mockup reference |

### Interactive Wireframes

| File | Screen |
|------|--------|
| teacher-dashboard.jsx | Teacher Dashboard |
| student-enter-code.jsx | Enter Code + Upload |
| create-rubric.jsx | Create Rubric Wizard |
| feedback-report.jsx | Feedback Report |
| review-feedback.jsx | Review Feedback |

---

## MVP Scope Summary

### Must Have Features

1. **Teacher rubric creation** with unique codes
2. **Student essay upload** (PDF/DOCX)
3. **AI feedback generation** (multi-level)
4. **Teacher review/edit** interface
5. **Student feedback report** view
6. **Class submission list** for teachers
7. **Basic authentication** (teacher/student roles)

### Not in MVP

- Handwritten essay OCR
- Model answer generation
- Class-wide analytics
- LMS integrations
- Mobile app

---

## Key Design Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Submission method | Code-based | Simple for students, unique per assignment |
| AI release | Teacher approval required | Maintains quality control and authority |
| Feedback depth | Multi-level (sentence → paragraph → section) | More actionable than overall-only |
| Platform | Web-first | Accessible on any device |
| Tech stack | Base44 + Claude API | Fast MVP, quality AI |

---

## Screen Count

| Role | Screens | Priority |
|------|---------|----------|
| Teacher | 6 screens | MVP |
| Student | 4 screens | MVP |
| System | 3 screens | MVP |
| **Total** | **13 screens** | |

---

## User Flow Summary

### Primary Flow (Happy Path)

```
TEACHER                           STUDENT
   │                                 │
   ▼                                 │
Create Rubric                        │
   │                                 │
   ▼                                 │
Get Code: HST2345  ─────────────────▶│
   │                                 │
   │                                 ▼
   │                           Enter Code
   │                                 │
   │                                 ▼
   │                           Upload Essay
   │                                 │
   │◀────── AI Generates Feedback ───│
   │                                 │
   ▼                                 │
Review Feedback                      │
   │                                 │
   ▼                                 │
Approve & Release ──────────────────▶│
   │                                 │
   │                                 ▼
   │                           View Feedback
   │                                 │
   ▼                                 ▼
 DONE                              DONE
```

---

## Technical Architecture

```
┌─────────────────────────────────────────────────┐
│                   FRONTEND                       │
│                  (Base44)                        │
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌─────────┐  ┌─────────┐  ┌─────────────────┐ │
│  │ Teacher │  │ Student │  │    System       │ │
│  │  Views  │  │  Views  │  │    Screens      │ │
│  └─────────┘  └─────────┘  └─────────────────┘ │
│                                                 │
└───────────────────────┬─────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────┐
│                   BACKEND                        │
│                  (Base44)                        │
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌─────────┐  ┌─────────┐  ┌─────────────────┐ │
│  │  Auth   │  │ Rubric  │  │   Submission    │ │
│  │ Service │  │ Service │  │    Service      │ │
│  └─────────┘  └─────────┘  └─────────────────┘ │
│                                                 │
│  ┌─────────┐  ┌─────────┐  ┌─────────────────┐ │
│  │Feedback │  │Analytics│  │  File Storage   │ │
│  │ Service │  │ Service │  │                 │ │
│  └─────────┘  └─────────┘  └─────────────────┘ │
│                                                 │
└───────────────────────┬─────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────┐
│               EXTERNAL SERVICES                  │
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌─────────────────┐  ┌─────────────────────┐  │
│  │   Claude API    │  │    SendGrid         │  │
│  │ (AI Feedback)   │  │  (Email)            │  │
│  └─────────────────┘  └─────────────────────┘  │
│                                                 │
│  ┌─────────────────┐  ┌─────────────────────┐  │
│  │  Cloud Storage  │  │   PDF Generator     │  │
│  │   (S3/R2)       │  │   (if needed)       │  │
│  └─────────────────┘  └─────────────────────┘  │
│                                                 │
└─────────────────────────────────────────────────┘
```

---

## Cost Summary

### Development Cost (MVP)
- Timeline: 4-6 weeks
- Effort: 1 developer full-time

### Monthly Operating Costs

| Stage | Users | Est. Cost |
|-------|-------|-----------|
| Launch | 20 teachers | ~$85/month |
| 6 months | 100 teachers | ~$270/month |
| 12 months | 500 teachers | ~$1,000/month |

### Per-Essay Cost
~$0.30 (primarily AI API)

---

## Success Metrics

| Metric | Current | Target |
|--------|---------|--------|
| Time per essay | 10-20 min | 2-3 min |
| Feedback turnaround | 2-4 weeks | 1-3 days |
| Feedback consistency | Variable | Consistent |
| Teacher satisfaction | — | 4+/5 |
| AI approval rate | — | 80%+ (no edits) |

---

## Next Steps: PRD Stage

When ready to proceed:

1. **Consolidate** key decisions into formal PRD
2. **Define** detailed API specifications
3. **Finalize** AI prompt templates with testing
4. **Build** wireframes → high-fidelity mockups
5. **Set up** development environment
6. **Begin** Sprint 1

---

## Quick Reference

### Key Screens
- **T1:** Teacher Dashboard
- **T3:** Create Rubric (3-step wizard)
- **T6:** Review Feedback (split view)
- **S1:** Enter Code
- **S4:** Feedback Report

### Key Entities
- **User:** Teachers and Students
- **Rubric:** Marking criteria + code
- **Submission:** Student upload
- **Feedback:** AI-generated + teacher-approved

### Key Integrations
- **Claude API:** Feedback generation
- **SendGrid:** Email notifications
- **Cloud Storage:** File uploads

---

## Document Locations

All documents are available in:
- `/mnt/user-data/outputs/` (downloadable)

Total documentation: **16 documents + 5 wireframes**

---

*Design Kit Complete — Ready for PRD Stage*
