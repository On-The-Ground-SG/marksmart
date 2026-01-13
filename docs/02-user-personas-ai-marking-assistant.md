# 02 - User Personas: AI Marking Assistant

*Know your users before designing for them*

---

## Persona Types Overview

For this app, we have **3 key personas**:

1. **Primary User: The Teacher** - Creates rubrics, reviews AI feedback, uses analytics
2. **Secondary User: The Student** - Uploads work, receives feedback
3. **Admin User: Department Head/Admin** - Manages teacher accounts, views aggregate data

---

## Persona 1: Primary User — The Humanities Teacher

### Identity

| Attribute | Details |
|-----------|---------|
| **Name** | Rachel Tan |
| **Role/Title** | Secondary School History Teacher |
| **Industry** | Education (Secondary School) |
| **School Type** | Government secondary school |
| **Age Range** | 32-45 years old |
| **Location** | Singapore (or similar education system) |
| **Teaching Experience** | 8 years |
| **Classes Taught** | 4-5 classes, 35 students each (140-175 students total) |

### Context

**A day in their life (relevant to this problem):**

Rachel arrives at school by 7:30am. She teaches 4 History classes, each with 35 students. Between lessons, she has about 2-3 free periods which are consumed by meetings, parent communication, and lesson planning. 

Her History curriculum requires students to write Source-Based Questions (SBQs), Structured Essay Questions (SEQs), and full essays. After a major essay assignment, she brings home a stack of 140+ scripts. She marks in the evenings after her kids go to bed, typically managing 10-15 essays before exhaustion sets in. At that rate, it takes 2 weeks to return marked work—by which point students have mentally moved on.

She knows her feedback quality drops as the pile grows. Essay #5 gets detailed comments; essay #130 gets "Good effort. B+."

**Tech comfort level:** ☑ Comfortable (uses Google Classroom, knows basic edtech)

**Devices they use:**
- Primary: Laptop (at school and home)
- Secondary: Smartphone (for quick checks)

**When would they use this app?**
- Time of day: Evenings (7-10pm), weekends, occasional school breaks
- Location: Home (primarily), school staffroom
- Duration: 30-90 minute marking sessions
- Frequency: 2-4 times per week during essay periods

### Goals & Motivations

**Primary Goal:** 
Get through marking faster WITHOUT sacrificing feedback quality

**Secondary Goals:**
- Provide consistent, useful feedback to all students (not just the first 20)
- Identify which students need intervention
- Understand class-wide gaps to adjust teaching
- Have a life outside of marking

**What motivates them?**
- [x] Save time
- [x] Avoid mistakes (inconsistent grading)
- [x] Look competent (to students and parents)
- [ ] Get recognition
- [x] Reduce stress
- [x] Other: Help students actually improve their writing

### Frustrations & Pain Points

| Frustration | Severity (1-5) | Frequency |
|-------------|----------------|-----------|
| "I write the same comment 30 times per assignment" | 5 | Every assignment |
| "My feedback quality drops as I get tired" | 5 | Every assignment |
| "By the time I return essays, students have forgotten what they wrote" | 4 | Every assignment |
| "I can't see which concepts the whole class struggled with" | 3 | Every assignment |
| "Handwritten essays are so hard to read" | 4 | 40% of assignments |
| "Parents question my grading without seeing my rubric" | 3 | Occasionally |

**Quote that captures their frustration:**
> *"I became a teacher to teach, not to mark until midnight. I want to give useful feedback, but there's just not enough time to do it properly for 140 students."*

### Behavior Patterns

**How do they currently solve this problem?**
- Marking in batches over 2 weeks
- Using generic comment banks in Google Docs
- Providing less detailed feedback as the pile grows
- Assigning fewer essays (reducing student practice opportunities)
- Asking students to peer-review first (variable quality)

**What tools do they already use?**
- Google Classroom for assignment submission
- Microsoft Word for typed assignments
- Paper scripts for handwritten exams
- Excel for tracking grades
- WhatsApp for parent communication

**What would make them switch to something new?**
- Clear time savings (must see 50%+ reduction)
- Maintains or improves feedback quality
- Doesn't require extensive training
- Gives them control over final output
- Affordable on a teacher's budget (or school-subsidized)

**What would prevent them from adopting something new?**
- If it feels like "cheating" or reduces professionalism
- If students could tell feedback is AI-generated
- If they can't modify the AI's suggestions
- If it takes longer than manual marking
- If setup is complicated (rubric creation)
- If it costs more than $20-30/month personally

---

## Persona 2: Secondary User — The Student

### Identity

| Attribute | Details |
|-----------|---------|
| **Name** | Marcus Wong |
| **Role/Title** | Secondary 3 Student |
| **Age** | 15 years old |
| **Subjects** | History, Literature, Geography, Social Studies |
| **Academic Level** | Average to above-average |

### Context

**A day in their life (relevant to this problem):**

Marcus has a History essay due in 2 days. He's been putting it off because he's not sure what the teacher really wants. The rubric says "analyze sources" but he doesn't know what good analysis looks like.

When he gets essays back 2-3 weeks later, he usually just looks at the grade. The teacher's handwritten comments are hard to read, and there's so much red ink it feels overwhelming. He files the essay away and hopes the next one goes better.

He wishes he knew DURING writing if he was on the right track.

**Tech comfort level:** ☑ Power User (grew up with technology)

**Devices they use:**
- Primary: Smartphone (for everything)
- Secondary: Laptop (for schoolwork)

**When would they use this app?**
- Time of day: After school, before deadlines
- Location: Home, library
- Duration: 15-30 minutes when submitting/reviewing feedback
- Frequency: Every time they have a written assignment

### Goals & Motivations

**Primary Goal:** 
Understand exactly what to improve to get a better grade next time

**Secondary Goals:**
- Finish the assignment and move on
- Not feel overwhelmed by feedback
- See concrete examples of what "good" looks like

**What motivates them?**
- [x] Get better grades
- [x] Understand where they went wrong (specifically)
- [ ] Impress teachers
- [x] Not feel stupid when receiving feedback
- [x] Other: Learn to write better for future (vaguely)

### Key Differences from Primary User (Teacher)

- Doesn't need to create rubrics (just uses teacher's code)
- Wants to understand feedback, not generate it
- Time spent in app is brief (upload → receive → review)
- Needs clear, actionable feedback (not teacher-speak)
- May view model answers to learn

### Their Specific Needs

- Simple upload process (take photo or upload file)
- Clear code entry (connect to teacher's rubric)
- Readable, organized feedback (not a wall of text)
- Specific examples of what to fix
- Model answer or "what excellence looks like"
- Progress tracking (am I improving over time?)

**Quote that captures their frustration:**
> *"The teacher's comments say 'needs more analysis' but I don't know what that means. Show me what good analysis looks like!"*

---

## Persona 3: Admin User — The Department Head

### Identity

| Attribute | Details |
|-----------|---------|
| **Name** | David Lim |
| **Role/Title** | Head of Humanities Department |
| **Responsibilities** | Oversees History, Geography, Social Studies, Literature teachers |
| **Teachers under him** | 12 teachers |

### Their Concerns

| Concern | Priority |
|---------|----------|
| Visibility into team activity (are teachers using consistent standards?) | High |
| Control over settings/access (who can use which rubrics) | Medium |
| Reporting capabilities (how is the department performing?) | High |
| Training/onboarding burden (can new teachers pick this up easily?) | Medium |
| Cost justification (can I justify this to the principal?) | High |
| Quality assurance (is AI feedback appropriate?) | High |

### Success for them looks like:

- All 12 teachers using consistent rubrics for similar assignments
- Department-wide analytics showing common student struggles
- Clear time savings that can be quantified for budget justification
- No complaints from parents about "AI marking"
- Teachers are happier and more productive
- Student writing quality improves over time (measurable)

### Their Specific Needs

- Dashboard showing teacher adoption and usage
- Rubric library management (share rubrics across department)
- Aggregate analytics across all classes in department
- Export reports for parent meetings and principal reviews
- Control over who can create/modify rubrics

---

## Persona Relationship Map

*How do these users interact with each other through the app?*

```
[Department Head (David)]
       │
       │ Creates shared rubrics
       │ Views department analytics
       │ Manages teacher access
       │
       ▼
[Teacher (Rachel)] ─────────────────────────────────────────
       │                                                    │
       │ Creates assignment rubrics                         │
       │ Assigns rubric codes to classes                    │
       │ Reviews & approves AI feedback                     │
       │ Views class analytics                              │
       │                                                    │
       ▼                                                    ▼
[Student (Marcus)]                                   [AI System]
       │                                                    │
       │ Enters rubric code                                 │
       │ Uploads essay (PDF/image/doc)                      │
       │ Receives feedback report                           │
       │ Views model answer                                 │
       │                                                    │
       └──── submits work ──────────────────► ◄─────────────┘
                                                generates feedback
```

---

## Empathy Map (Primary User: Rachel)

### Says
*Quotes, complaints, requests they verbalize*
- "I don't have time to mark properly for everyone"
- "My feedback at essay #100 is worse than essay #10"
- "Parents complain I take too long to return work"
- "I wish I knew which topics the whole class struggled with"

### Thinks
*Concerns, aspirations they don't say aloud*
- "Am I being fair to all students?"
- "I feel guilty about giving superficial feedback"
- "Will AI make me look less professional?"
- "What if parents find out the feedback is AI-assisted?"
- "I hope students actually READ my feedback"

### Does
*Actions, behaviors, workarounds*
- Marks in batches over 2 weeks
- Uses comment banks for repetitive feedback
- Assigns fewer essays than curriculum suggests
- Sacrifices personal time to catch up
- Prioritizes weaker students' essays (unintentionally neglecting stronger students)

### Feels
*Emotions: frustrated, anxious, hopeful, overwhelmed*
- **Overwhelmed** when essay pile grows
- **Guilty** when feedback quality drops
- **Frustrated** when students ignore detailed comments
- **Anxious** about parent complaints
- **Hopeful** that technology might help
- **Skeptical** that AI can understand humanities writing

---

## Jobs to Be Done (JTBD)

*Complete this sentence for each persona*

### Primary User (Teacher - Rachel)

> When I am **facing a stack of 140 essays with a 2-week deadline**, I want to **generate accurate, rubric-aligned feedback quickly**, so I can **return work to students while it's still fresh and have time for lesson planning and family**.

### Secondary User (Student - Marcus)

> When I am **trying to understand why I got a B- instead of an A**, I want to **see exactly which sentences or paragraphs were weak and why**, so I can **know what to fix next time instead of guessing**.

### Admin (Department Head - David)

> When I am **preparing for curriculum review meetings**, I want to **see which topics students across all classes struggled with**, so I can **adjust department teaching priorities and demonstrate value to the principal**.

---

## User Needs Summary

### Teacher Needs (Must Have for MVP)

| Need | Priority |
|------|----------|
| Upload student work (PDF, image, doc) | Must Have |
| Create custom rubrics with codes | Must Have |
| Review and edit AI feedback before releasing | Must Have |
| See sentence/paragraph/section level feedback | Must Have |
| View class-wide analytics | Should Have |
| Model answer generation | Could Have |

### Student Needs (Must Have for MVP)

| Need | Priority |
|------|----------|
| Enter assignment code to link to rubric | Must Have |
| Upload work easily (photo or file) | Must Have |
| Receive clear, organized feedback report | Must Have |
| See specific issues highlighted | Must Have |
| View model answer | Could Have |
| Track progress over time | Could Have |

### Admin Needs (Future/V1.1)

| Need | Priority |
|------|----------|
| Department-wide analytics | Future |
| Rubric library management | Future |
| Usage reporting | Future |
| Role-based access control | Future |

---

## Validation Checklist

- [x] Personas are based on real user research patterns (education research + market analysis)
- [x] Each persona has distinct needs (teacher, student, admin)
- [x] We know their current tools and workarounds
- [x] We understand what would make them adopt/reject the solution
- [x] Personas are specific enough to make design decisions
- [ ] Validated with actual user interviews (recommended next step)

---

*Previous: [01-problem-definition.md](01-problem-definition.md) | Next: [03-solution-ideation.md](03-solution-ideation.md)*
