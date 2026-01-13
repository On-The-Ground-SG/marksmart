# 01 - Problem Definition: AI Marking Assistant

*Define the problem before designing the solution*

---

## Project Basics

| Field | Value |
|-------|-------|
| **Project Name** | AI Marking Assistant (Working Title: "MarkSmart") |
| **Client/Company** | To be determined (potential school/education sector) |
| **Date Started** | January 2026 |
| **Version** | 1.0 |

---

## 1. The Problem Statement

### What problem are we solving?

> **Teachers of writing-intensive subjects** need a way to **provide detailed, rubric-aligned feedback on student essays quickly** because **manual marking takes 6-25+ hours per week, creates inconsistent feedback quality, and delays the learning loop for students.**

### The "5 Whys" Deep Dive

1. **Problem:** Teachers are overwhelmed with marking written assignments.
   - Why? → Because each essay requires 10-20 minutes of careful reading, annotation, and feedback writing.
   
2. **Because:** Students need detailed, sentence-level feedback to improve their writing.
   - Why? → Because generic feedback like "improve your argument" doesn't help students understand exactly where they went wrong.
   
3. **Because:** Quality feedback requires analysis at multiple levels: sentence, paragraph, and section.
   - Why? → Because writing quality depends on grammar, structure, argumentation, evidence use, and subject-specific criteria—all of which need assessment.
   
4. **Because:** Teachers must manually apply complex rubrics that vary by subject and assignment.
   - Why? → Because History essays need historical thinking skills, Literature essays need textual analysis, Geography essays need spatial reasoning—each has different marking criteria.
   
5. **Root Cause:** **There's no efficient way to deliver personalized, rubric-aligned feedback at scale while maintaining the depth and specificity that helps students actually improve.**

---

## 2. Current State Analysis

### How is this handled today?

| Current Method | Pros | Cons |
|----------------|------|------|
| **Manual marking with pen/paper** | Complete control, personal touch | Extremely time-consuming (15-30 min per essay), inconsistent when fatigued |
| **Google Docs/Word comments** | Easier to type, trackable | Still time-intensive, requires copying feedback across similar errors |
| **Generic rubric checklists** | Faster, more consistent | Impersonal, students don't learn from ticking boxes |
| **Existing AI grading tools** | Faster processing | Often lack subject-specific rubrics, limited handwriting support, teacher loses control |
| **Peer review** | Reduces teacher load | Inconsistent quality, students lack expertise |

### Pain Points (Rank 1-5 severity)

| Pain Point | Severity | Frequency | Who Experiences It |
|------------|----------|-----------|---------------------|
| Time spent marking (6-25+ hrs/week) | 5 | Daily | Teachers |
| Inconsistent feedback quality (fatigue effect) | 4 | Weekly | Teachers & Students |
| Delayed feedback loop (weeks between submission and return) | 4 | Every assignment | Students |
| No class-wide insights (can't see common issues) | 3 | Every assignment | Teachers |
| Handwritten essays are harder to process | 4 | Varies by school policy | Teachers |
| Repetitive feedback (writing same comment 20 times) | 4 | Every assignment | Teachers |
| Students ignore feedback (too much text) | 3 | Often | Students |

### Quantifiable Impact

*What does this problem cost? Time, money, opportunities?*

- **Time lost:** 6-25+ hours per week on grading alone (based on research: 150 essays = 25.75 hours for one teacher). For a school with 50 humanities teachers, this is 300-1,250 hours per week of marking time.

- **Money lost:** If teacher time = ~$40/hour, that's $240-$1,000/week per teacher on marking. Schools could redirect this to actual teaching and curriculum improvement.

- **Opportunity cost:** Teachers assign fewer writing assignments because they can't mark them all. Research shows the best way to improve writing is more practice with feedback—but teachers can't provide this.

- **Other impacts:** 
  - Teacher burnout and retention issues
  - Students receive superficial feedback that doesn't improve their writing
  - Long feedback loops mean students have moved on by the time they get corrections

---

## 3. Success Criteria

### What does "solved" look like?

| Metric | Current State | Target State | How We'll Measure |
|--------|---------------|--------------|-------------------|
| Time to mark one essay | 10-20 minutes | 2-3 minutes (review AI draft) | Timed pilot testing |
| Feedback delay | 2-4 weeks | 1-3 days | Track submission to return |
| Feedback detail level | Variable (fatigue dependent) | Consistent sentence/paragraph/section analysis | Rubric completeness score |
| Class-wide insights | Manually compiled or none | Automatic patterns identified | Feature existence |
| Teacher adoption | N/A | 70% use it for majority of marking | Usage analytics |
| Student feedback usefulness rating | Unknown | 4+/5 stars | Student surveys |

### User Success Statement

> When this app works, **a teacher** will be able to **generate detailed, rubric-aligned feedback for a class of 30 essays** in **30-60 minutes** (including review and adjustments), instead of **spending 5-10 hours marking manually while fighting fatigue and inconsistency**.

---

## 4. Constraints & Context

### Business Constraints

- **Budget range:** MVP development with AI API costs must be sustainable for school budgets
- **Timeline:** Prototype within 4-6 weeks, pilot-ready within 3 months
- **Must integrate with:** School LMS systems (optional), standalone first
- **Regulatory/compliance needs:** 
  - Student data privacy (PDPA Singapore, or relevant local laws)
  - Student names should NOT be stored long-term
  - Clear data retention and deletion policies

### Technical Constraints

- **Platform requirement:** ☑ Web ☐ Mobile ☐ Both (initially web, mobile later)
- **Offline capability needed:** ☐ Yes ☑ No
- **User technical proficiency:** ☑ Low to Medium (teachers are not tech experts)
- **Existing systems to connect:** 
  - PDF/image upload (for scanned handwritten essays)
  - DOC/DOCX upload (for typed essays)
  - OCR service for handwritten text
  - AI/LLM API for feedback generation

### Organizational Context

- **Decision maker:** School principals, department heads
- **End users (how many):** 
  - Initially: 5-10 teachers in pilot
  - Scale: 50+ teachers per school, potentially multiple schools
  - Students: Varies (30-40 per teacher per class, ~4-5 classes)
- **Rollout approach:** ☐ Big bang ☐ Phased ☑ Pilot first

---

## 5. Opportunity Assessment

### Why now?

1. **AI capability maturity:** Large language models can now understand context, apply rubrics, and generate detailed feedback that rivals human quality.

2. **OCR technology advancement:** Modern OCR (including vision models) can read handwritten text with 95-99% accuracy.

3. **Teacher burnout crisis:** Post-pandemic workloads have intensified, and schools are actively seeking tools to reduce administrative burden.

4. **Existing tools leave gaps:** Current AI grading tools (EssayGrader, CoGrader, GradeLab) exist but often:
   - Lack subject-specific rubric customization
   - Don't give teachers enough control
   - Focus on grades rather than learning-oriented feedback
   - Don't provide class-wide analytics

5. **Education sector digital adoption:** Schools are more comfortable with edtech tools than ever before.

### What's at stake if we don't solve it?

- Teachers continue to burn out, reducing education quality
- Students receive insufficient feedback to improve their writing
- Schools face teacher retention challenges
- Writing-intensive subjects get deprioritized because they're "too hard to mark"
- The feedback loop stays broken: students don't learn, teachers don't have time

### What's the upside if we do?

- Teachers reclaim 5-20+ hours per week
- Students receive faster, more detailed, more consistent feedback
- Teachers can assign MORE writing practice (research-proven to improve skills)
- Class-wide insights help teachers adjust instruction
- Teachers can focus on high-value activities: teaching, mentoring, curriculum design
- Potential to scale to multiple schools/districts

---

## 6. Assumptions to Validate

*List assumptions we're making that should be tested with users.*

| Assumption | How We'll Validate | Validated? |
|------------|-------------------|------------|
| Teachers will trust AI-generated feedback (with review capability) | Interview 5+ teachers | ☐ |
| A code-based rubric system is intuitive for students | Test with 3-5 students | ☐ |
| AI can match human-quality feedback for humanities essays | Compare AI vs. teacher feedback blindly | ☐ |
| OCR accuracy is sufficient for typical student handwriting | Test with 20+ real handwritten samples | ☐ |
| Teachers want class-level analytics, not just individual feedback | Teacher interviews | ☐ |
| 2-3 minutes review time per essay is acceptable | Pilot testing with teachers | ☐ |
| Schools will pay for a tool that saves 10+ hours/week | Pricing discussion with schools | ☐ |

---

## Quick Validation Checklist

Before proceeding, confirm:

- [x] Problem is specific, not vague
- [x] We understand who experiences this problem
- [x] We know how they currently cope
- [x] Success is measurable
- [ ] Budget/timeline are realistic for scope (needs technical scoping)
- [ ] We've talked to at least one actual user (recommended next step)

---

## Key Differentiators from Existing Solutions

Based on the concept described, this app would differentiate through:

| Feature | Our Approach | Why It's Different |
|---------|--------------|-------------------|
| **Code-based rubric system** | Teachers create rubric codes (e.g., "2345"), students enter code when submitting | Teachers maintain complete control over marking criteria without students seeing the rubric internals |
| **Multi-level analysis** | Sentence → Paragraph → Section → Overall | Most tools only give overall scores; we provide granular, actionable feedback |
| **Subject-specific rubrics** | Pre-built rubrics for History, Literature, Geography, Social Studies + custom | Not a one-size-fits-all approach |
| **Handwriting support with quality assessment** | OCR + feedback on illegibility as a separate dimension | Addresses real classroom reality where handwritten exams are common |
| **Class-wide analytics** | Identify common issues, concept gaps, areas needing re-teaching | Moves beyond individual grading to instructional improvement |
| **Model answer generation** | Provides a sample "ideal answer" based on the rubric | Helps students understand what excellence looks like |
| **Alternative approaches** | Suggests different ways the essay could have been structured | Promotes deeper learning, not just error correction |
| **Teacher-controlled workflow** | AI generates draft feedback; teacher reviews, edits, approves | Maintains teacher authority and professional judgment |

---

## Research Insights

### Time Spent on Marking (from research)

- English teachers: 150 essays = 25.75 hours (approximately 10 minutes per essay)
- Math teachers with open-response: 6-58 hours per week depending on feedback depth
- High-quality personalized feedback is "unmanageable" without assistance

### Rubric Criteria by Subject

**History/Social Studies:**
- Historical thinking skills
- Use of evidence
- Contextualization
- Causation and continuity
- Argument structure

**Literature/English:**
- Textual analysis
- Literary device identification
- Argument development
- Use of quotes
- Writing mechanics

**Geography:**
- Spatial reasoning
- Use of geographical terminology
- Data interpretation
- Cause-and-effect relationships
- Case study application

### OCR Considerations

- Modern AI-powered OCR achieves 95-99% accuracy on reasonably clear handwriting
- Very messy handwriting may require fallback to "best guess" with confidence indicators
- Handwriting quality itself can be a rubric criterion

---

## Next Steps

1. **User validation:** Interview 3-5 teachers from target subjects
2. **Technical feasibility:** Test OCR accuracy on real student handwriting samples
3. **Rubric research:** Gather actual rubrics from local schools for the 5 target subjects
4. **Competitive analysis:** Deep dive into existing tools (EssayGrader, CoGrader, GradeLab, Notie AI)
5. **Proceed to:** [02-user-personas.md](02-user-personas.md)

---

*Next: [02-user-personas.md](02-user-personas.md)*
