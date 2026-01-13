# MarkSmart

**AI-Powered Essay Feedback for Teachers**

MarkSmart helps teachers save 70-80% of their marking time by using AI to generate detailed, rubric-aligned feedback on student essays — while keeping teachers in control.

---

## The Problem

Teachers spend **6-25+ hours per week** marking essays. Feedback quality degrades after the first 10-20 essays due to fatigue, and students receive feedback **2-4 weeks late**, missing the learning window.

## The Solution

1. **Teachers create rubrics** with unique codes (e.g., `HST2345`)
2. **Students submit essays** using the code
3. **AI generates detailed feedback** at sentence, paragraph, and overall levels
4. **Teachers review and approve** before release
5. **Students receive actionable feedback** within days

**Key Differentiator:** Teacher maintains control — AI assists, doesn't replace.

---

## Features (MVP)

- **Rubric Creation** — Define marking criteria with weightings
- **Unique Codes** — Simple code-based submission system
- **Multi-Level Feedback** — Sentence → Paragraph → Overall analysis
- **Teacher Review** — Edit and approve AI feedback before release
- **Student Portal** — Track submissions and view detailed feedback

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14 (App Router), TypeScript |
| Styling | Tailwind CSS, shadcn/ui |
| Database | PostgreSQL (Supabase) |
| Auth | Supabase Auth |
| AI | Anthropic Claude API |
| File Storage | Supabase Storage |
| Hosting | Vercel |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm
- Supabase account
- Anthropic API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/marksmart.git
   cd marksmart
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your credentials:
   ```env
   # Database
   DATABASE_URL="postgresql://..."
   DIRECT_URL="postgresql://..."

   # Supabase
   NEXT_PUBLIC_SUPABASE_URL="https://xxx.supabase.co"
   NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJ..."
   SUPABASE_SERVICE_ROLE_KEY="eyJ..."

   # Claude API
   ANTHROPIC_API_KEY="sk-ant-..."

   # App
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
marksmart/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── (auth)/            # Auth pages (login, register)
│   │   ├── (teacher)/         # Teacher dashboard & features
│   │   ├── (student)/         # Student portal
│   │   └── api/               # API routes
│   ├── components/            # React components
│   │   ├── ui/                # Base UI components
│   │   ├── rubric/            # Rubric-related components
│   │   ├── submission/        # Submission components
│   │   └── feedback/          # Feedback display components
│   ├── lib/                   # Utilities and services
│   │   ├── claude.ts          # Claude API integration
│   │   ├── db.ts              # Database client
│   │   └── file-parser.ts     # PDF/DOCX extraction
│   └── types/                 # TypeScript types
└── docs/                      # Documentation
```

---

## Documentation

| Document | Description |
|----------|-------------|
| [BUILD_PLAN.md](./BUILD_PLAN.md) | Implementation roadmap and phases |
| [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) | Database schema and relationships |
| [API_SPECIFICATION.md](./API_SPECIFICATION.md) | REST API documentation |
| [AI_PROMPTS.md](./AI_PROMPTS.md) | Claude API integration guide |

### Design Documentation

The `docs/` folder contains the complete design kit:
- Problem definition and user personas
- Feature scoping and user flows
- UI components and screen specifications
- Technical considerations

---

## Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:push      # Push schema to database
npm run db:studio    # Open Prisma Studio
```

---

## User Flows

### Teacher Flow
```
Login → Dashboard → Create Rubric → Get Code → Share with Students
                 → View Submissions → Review Feedback → Approve & Release
```

### Student Flow
```
Login → Enter Code → Upload Essay → Wait for Feedback → View Report
```

---

## Cost Estimation

| Component | Cost |
|-----------|------|
| Per essay (AI) | ~$0.03-0.04 |
| Supabase (free tier) | $0 |
| Vercel (hobby) | $0 |
| **Total per essay** | **~$0.04** |

---

## Roadmap

### MVP (Current)
- [x] Teacher rubric creation
- [x] Student essay upload (PDF/DOCX)
- [x] AI feedback generation
- [x] Teacher review/approval
- [x] Student feedback view

### V1.0 (Planned)
- [ ] Handwritten essay OCR
- [ ] Email notifications
- [ ] PDF export
- [ ] Class analytics

### V1.1 (Future)
- [ ] Rubric templates library
- [ ] Student progress tracking
- [ ] LMS integrations

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- AI powered by [Anthropic Claude](https://www.anthropic.com/)

---

**Made for teachers, by developers who understand the marking struggle.**
