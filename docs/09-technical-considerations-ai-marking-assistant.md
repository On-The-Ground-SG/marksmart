# 09 - Technical Considerations: AI Marking Assistant

*Platform, integration, and constraint decisions*

---

## Platform Selection

### Target Platforms

| Platform | Priority | Notes |
|----------|----------|-------|
| ☑ Web (Responsive) | Primary | Desktop-first, responsive for tablet |
| ☐ iOS Native | Future | V2 consideration |
| ☐ Android Native | Future | V2 consideration |
| ☐ Progressive Web App | V1.1 | Add offline capability later |
| ☐ Desktop (Electron) | Not planned | |

### Development Approach

- [x] **No-code** — Base44 for rapid MVP
- [ ] Low-code
- [ ] Hybrid
- [ ] Native
- [ ] Web framework (custom)

**Rationale:**
- Speed to market: MVP in 4-6 weeks
- Cost-effective for initial validation
- Base44 supports AI integrations (Claude API)
- Can migrate to custom code later if needed (see migration considerations)

---

## No-Code Platform: Base44

### Why Base44

| Criteria | Base44 Fit |
|----------|------------|
| Database complexity | ✅ Handles relational data well |
| UI flexibility | ✅ Custom components possible |
| AI integrations | ✅ Native Claude API support |
| File handling | ✅ File uploads, storage |
| Authentication | ✅ Built-in auth system |
| Cost | ✅ Affordable for MVP |
| Export capability | ⚠️ Limited — plan for migration if needed |

### Base44 Limitations to Note

- Custom animations limited
- Complex real-time features may need workarounds
- Scaling beyond 10,000 users may require migration
- PDF generation may need external service

---

## Data Architecture

### Data Entities

| Entity | Description | Key Fields |
|--------|-------------|------------|
| User | Teacher or Student account | id, email, name, role, created_at |
| Rubric | Marking criteria definition | id, teacher_id, name, subject, code, criteria[], instructions, created_at |
| Criterion | Individual marking criterion | id, rubric_id, name, description, weight |
| Submission | Student essay submission | id, rubric_id, student_identifier, file_url, status, created_at |
| Feedback | AI-generated feedback | id, submission_id, overall, criteria_scores[], detailed[], approved_at |

### Entity Relationships

```
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│    User     │       │   Rubric    │       │  Criterion  │
│  (Teacher)  │──1:M──│             │──1:M──│             │
└─────────────┘       └─────────────┘       └─────────────┘
                             │
                             │ 1:M
                             ▼
                      ┌─────────────┐       ┌─────────────┐
                      │ Submission  │──1:1──│  Feedback   │
                      └─────────────┘       └─────────────┘
```

### Data Model Details

#### User
```
{
  id: uuid,
  email: string (unique),
  password_hash: string,
  name: string,
  role: enum ['teacher', 'student'],
  created_at: timestamp,
  updated_at: timestamp
}
```

#### Rubric
```
{
  id: uuid,
  teacher_id: uuid (FK → User),
  name: string,
  subject: enum ['history', 'literature', 'geography', 'social_studies', 'english'],
  code: string (6 chars, unique),
  description: string (nullable),
  custom_instructions: string (nullable),
  is_active: boolean (default true),
  created_at: timestamp,
  updated_at: timestamp
}
```

#### Criterion
```
{
  id: uuid,
  rubric_id: uuid (FK → Rubric),
  name: string,
  description: string (nullable),
  weight: integer (1-100),
  order: integer,
  created_at: timestamp
}
```

#### Submission
```
{
  id: uuid,
  rubric_id: uuid (FK → Rubric),
  student_identifier: string (display only, not PII),
  file_url: string,
  file_name: string,
  file_type: enum ['pdf', 'docx'],
  extracted_text: text (nullable, deleted after 30 days),
  status: enum ['processing', 'awaiting_review', 'feedback_ready', 'error'],
  created_at: timestamp,
  updated_at: timestamp
}
```

#### Feedback
```
{
  id: uuid,
  submission_id: uuid (FK → Submission, unique),
  overall_grade: string,
  overall_percentage: integer,
  overall_summary: text,
  strengths: string[],
  improvements: string[],
  criteria_scores: jsonb [{ criterion_id, score, max_score, explanation }],
  detailed_feedback: jsonb [{ paragraph_num, feedback }],
  sentence_annotations: jsonb (nullable),
  is_edited: boolean (default false),
  approved_by: uuid (FK → User, nullable),
  approved_at: timestamp (nullable),
  created_at: timestamp,
  updated_at: timestamp
}
```

### Data Storage

| Data Type | Storage Location | Retention | Backup |
|-----------|------------------|-----------|--------|
| User data | Base44 database | Indefinite | Daily |
| Rubrics | Base44 database | Indefinite | Daily |
| Submissions (metadata) | Base44 database | Indefinite | Daily |
| Extracted text | Base44 database | 30 days, then deleted | N/A |
| Uploaded files | Cloud storage (S3/Cloudflare) | 90 days | N/A |
| Feedback | Base44 database | Indefinite | Daily |

---

## Authentication & Authorization

### Auth Method

- [x] Email/Password (primary)
- [ ] Social login (future consideration)
- [ ] SSO (enterprise feature, future)
- [ ] Magic link (nice-to-have)
- [ ] SMS OTP
- [ ] Passwordless

### User Roles

| Role | Description | Permission Level |
|------|-------------|------------------|
| Teacher | Creates rubrics, reviews feedback | Full access to own data |
| Student | Submits work, views feedback | Limited to own submissions |
| Admin | Department management | V1.1 (not in MVP) |

### Session Management

| Setting | Value |
|---------|-------|
| Session timeout | 24 hours |
| Remember me duration | 30 days |
| Concurrent sessions | Allowed (no limit) |

### Authorization Rules

| Action | Teacher | Student |
|--------|---------|---------|
| Create rubric | ✅ | ❌ |
| View own rubrics | ✅ | ❌ |
| View other teacher's rubrics | ❌ | ❌ |
| Submit to rubric code | ❌ | ✅ |
| View submission | Own rubrics only | Own submissions only |
| Review/approve feedback | ✅ | ❌ |
| View feedback report | ❌ (see via review screen) | ✅ (own only) |

---

## Integrations

### Required Integrations

| Service | Purpose | API Type | Priority |
|---------|---------|----------|----------|
| Claude API | AI feedback generation | REST | MVP |
| File parsing (pdf-parse, mammoth) | Extract text from uploads | Library | MVP |
| Email service (SendGrid/Resend) | Notifications | REST | V1.0 |
| PDF generation (Puppeteer/jsPDF) | Export feedback | Library | V1.0 |

### Integration: Claude API

| Attribute | Value |
|-----------|-------|
| Service | Anthropic Claude API |
| Model | claude-sonnet-4-20250514 (cost-effective) |
| Documentation | https://docs.anthropic.com |
| Auth method | API Key |
| Rate limits | Varies by tier (check current limits) |
| Sandbox available | Yes (via API) |
| Cost | ~$0.003 per 1K input tokens, ~$0.015 per 1K output tokens |

**Data Exchange:**

| Direction | Data | Trigger |
|-----------|------|---------|
| App → Claude | Essay text + rubric criteria + instructions | Submission created |
| Claude → App | Structured feedback JSON | Response received |

**Prompt Structure (High Level):**
```
System: You are an expert teacher marking essays...

User: 
## Rubric
{rubric details}

## Essay
{extracted text}

## Instructions
Analyze this essay and provide:
1. Overall grade and summary
2. Scores for each criterion with explanations
3. Paragraph-level feedback
4. Key strengths and areas for improvement

Respond in JSON format: {schema}
```

### Integration: File Parsing

| File Type | Library | Notes |
|-----------|---------|-------|
| PDF | pdf-parse or pdfjs-dist | Extract text, handle multi-page |
| DOCX | mammoth.js | Convert to plain text |

**Processing Flow:**
```
Upload → Validate type/size → Extract text → Store text → Trigger AI
```

---

## Automation Workflows

### Automated Processes

| Workflow | Trigger | Actions | Tool |
|----------|---------|---------|------|
| Generate feedback | Submission created | Extract text → Call Claude → Save feedback → Update status | Built-in automation |
| Send notification | Feedback approved | Get student email → Send email | SendGrid integration |
| Cleanup old files | Daily cron | Delete files older than 90 days | Scheduled task |
| Delete extracted text | Daily cron | Clear extracted_text where created_at > 30 days | Scheduled task |

### Scheduled Jobs

| Job | Frequency | Purpose |
|-----|-----------|---------|
| File cleanup | Daily (2am) | Delete uploaded files >90 days |
| Text cleanup | Daily (3am) | Delete extracted text >30 days |
| Usage stats | Weekly | Calculate analytics (V1.1) |

---

## Notifications

### Notification Types

| Type | Channel | Trigger | Content |
|------|---------|---------|---------|
| Feedback ready | Email | Teacher approves | "Your feedback is ready! View it here." |
| Submission received | In-app | Student submits | "Essay received. You'll be notified when feedback is ready." |
| Pending reminder | Email | Submissions pending >3 days | "You have X submissions awaiting review." (V1.0) |

### Email Templates

| Template | Subject | Priority |
|----------|---------|----------|
| feedback_ready | "Your feedback for [Assignment] is ready" | MVP |
| submission_received | "Essay submitted successfully" | V1.0 |
| pending_reminder | "You have [X] essays awaiting review" | V1.0 |

---

## File Handling

### File Types Supported

| Type | Upload | Download | Preview |
|------|--------|----------|---------|
| PDF | ☑ | ☑ | ☐ (future) |
| DOCX | ☑ | ☑ | ☐ (future) |
| Images (handwritten) | ☐ (V1.0) | ☐ | ☐ |

### File Specifications

| Attribute | Value |
|-----------|-------|
| Max file size | 10MB |
| Max text length | 10,000 words (~40,000 tokens) |
| Storage location | Cloud storage (S3-compatible) |
| File naming | `{submission_id}_{original_name}` |
| Access control | Signed URLs, expire in 1 hour |

### Storage

| Provider | Limit | Cost Model |
|----------|-------|------------|
| Cloudflare R2 / AWS S3 | No practical limit | ~$0.015/GB/month |

---

## Offline Capability

### Offline Support Level

- [x] **None** — requires connection (MVP)
- [ ] Read-only
- [ ] Full offline with sync

### Future Consideration (PWA)

For V1.1, consider:
- Cache rubric list for teachers
- Cache feedback reports for students
- Queue submissions when offline, sync when connected

---

## Performance Requirements

| Metric | Target | Measurement |
|--------|--------|-------------|
| Page load time | < 2 seconds | Lighthouse |
| API response (non-AI) | < 500ms | Server logs |
| AI feedback generation | < 60 seconds | Server logs |
| Time to interactive | < 3 seconds | Lighthouse |
| Lighthouse score | > 80 | Lighthouse audit |

### AI Performance Optimization

- Use streaming responses where possible
- Show progress indicator during generation
- Consider caching similar feedback patterns (future)
- Implement retry with exponential backoff

---

## Security Considerations

### Data Security

| Concern | Mitigation |
|---------|------------|
| Data at rest | Database encryption (platform default) |
| Data in transit | HTTPS enforced |
| PII handling | Minimal storage, student names not indexed |
| API keys | Environment variables, never in code |
| Audit logging | Log access to feedback (V1.1) |

### Compliance Requirements

- [x] PDPA (Singapore) — if targeting SG schools
- [ ] GDPR — if EU users
- [ ] FERPA — if US schools (future)
- [ ] SOC 2 — enterprise feature

### Security Checklist

- [x] HTTPS enforced
- [x] Input validation (file type, size, text length)
- [x] SQL injection prevention (ORM/parameterized queries)
- [x] XSS prevention (output encoding)
- [x] Rate limiting on AI endpoint
- [x] Authentication required for all data access
- [x] Authorization enforced (teacher sees only own data)
- [x] File upload validation (MIME type, magic bytes)

### Privacy Design

| Principle | Implementation |
|-----------|----------------|
| Data minimization | Only collect necessary data |
| Purpose limitation | Data used only for feedback |
| Storage limitation | Delete essay text after 30 days, files after 90 days |
| Transparency | Clear disclosure of AI use |
| User control | Teachers can delete submissions anytime |

---

## Scalability Considerations

### Expected Load

| Metric | Launch | 6 months | 12 months |
|--------|--------|----------|-----------|
| Teachers | 20 | 100 | 500 |
| Students | 500 | 2,500 | 12,500 |
| Concurrent users | 50 | 200 | 1,000 |
| Submissions/day | 100 | 500 | 2,500 |
| AI API calls/day | 100 | 500 | 2,500 |
| Storage (GB) | 5 | 25 | 125 |

### Scaling Strategy

| Bottleneck | Mitigation |
|------------|------------|
| AI API rate limits | Queue submissions, batch during off-peak |
| Database reads | Add indexes, caching layer |
| File storage | Use CDN, lifecycle policies |
| Concurrent users | Platform handles (Base44) |

### When to Consider Migration

Migrate from Base44 to custom code if:
- Users exceed 10,000
- Need complex real-time features
- Require custom integrations not supported
- Performance becomes unacceptable
- Cost exceeds custom hosting

---

## Hosting & Infrastructure

### Hosting (Base44 Managed)

| Component | Provider | Region |
|-----------|----------|--------|
| Frontend | Base44 | Auto (closest) |
| Backend/API | Base44 | Auto |
| Database | Base44 (Postgres) | Auto |
| Files | Cloud storage | Singapore (for SG users) |

### Environment Setup

| Environment | Purpose | URL |
|-------------|---------|-----|
| Development | Building/testing | dev.marksmart.app |
| Staging | Client review | staging.marksmart.app |
| Production | Live users | marksmart.app |

---

## Cost Estimates

### Monthly Costs (Estimated)

| Service | Launch | 6 months | 12 months | Notes |
|---------|--------|----------|-----------|-------|
| Base44 platform | $50 | $100 | $200 | Scales with usage |
| Claude API | $30 | $150 | $750 | ~$0.30 per essay |
| File storage | $1 | $5 | $20 | R2/S3 |
| Email (SendGrid) | $0 | $15 | $30 | Free tier initially |
| Domain | $15/yr | - | - | Annual |
| **Total** | ~$85 | ~$270 | ~$1,000 | |

### Cost Per Essay Breakdown

| Component | Cost |
|-----------|------|
| AI generation | ~$0.25-0.40 (depending on essay length) |
| Storage | ~$0.001 |
| Processing | ~$0.01 |
| **Total per essay** | ~$0.30 |

### Pricing Model Considerations

To sustain at scale:
- Free tier: 10 essays/month (teacher trial)
- Basic: $20/month for 100 essays
- Pro: $50/month for 500 essays
- School: Custom pricing

---

## Technical Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| AI feedback quality inconsistent | Medium | High | Extensive prompt engineering, teacher review as safety net |
| AI API downtime | Low | High | Queue submissions, retry logic, status page |
| File parsing fails | Medium | Medium | Fallback to manual text entry, error handling |
| Base44 limitations | Medium | Medium | Plan migration path, document dependencies |
| Data breach | Low | High | Follow security checklist, minimize PII |
| Cost overruns (AI) | Medium | Medium | Monitor usage, implement rate limiting per user |

---

## Open Technical Questions

- [ ] Which Claude model tier provides best cost/quality balance?
- [ ] Should we implement feedback caching for similar essays?
- [ ] OCR provider for handwritten essays (V1.0)?
- [ ] PDF generation: server-side vs client-side?
- [ ] Real-time collaboration for teacher review (future)?

---

## Migration Path (If Needed)

If migrating from Base44 to custom:

| Component | Target Stack |
|-----------|--------------|
| Frontend | Next.js / React |
| Backend | Node.js / Express or Python / FastAPI |
| Database | PostgreSQL (Supabase or managed) |
| Auth | Supabase Auth or Auth0 |
| File storage | Cloudflare R2 or AWS S3 |
| Hosting | Vercel + Railway/Render |

**Estimated migration effort:** 4-6 weeks with one developer

---

*Previous: [08-screen-specifications.md](08-screen-specifications.md) | Next: [10-project-checklist.md](10-project-checklist.md)*
