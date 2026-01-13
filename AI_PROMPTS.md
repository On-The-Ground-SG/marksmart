# MarkSmart AI Prompt Templates

Technical reference for Claude API integration and feedback generation.

---

## Overview

| Setting | Value |
|---------|-------|
| Model | claude-sonnet-4-20250514 |
| Max Output Tokens | 4000 |
| Temperature | 0.3 |
| Response Format | JSON |

---

## Implementation

### Claude Client Setup

```typescript
// src/lib/claude.ts
import Anthropic from '@anthropic-ai/sdk';
import { Rubric, Criterion } from '@/types';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export async function generateFeedback(
  essayText: string,
  rubric: Rubric & { criteria: Criterion[] }
): Promise<FeedbackResponse> {
  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4000,
    temperature: 0.3,
    system: getSystemPrompt(rubric.subject),
    messages: [
      {
        role: 'user',
        content: buildUserPrompt(essayText, rubric),
      },
    ],
  });

  // Extract text content from response
  const textContent = response.content.find((c) => c.type === 'text');
  if (!textContent || textContent.type !== 'text') {
    throw new Error('No text content in response');
  }

  // Parse JSON response
  return JSON.parse(textContent.text) as FeedbackResponse;
}
```

---

## System Prompt

```typescript
const BASE_SYSTEM_PROMPT = `You are an expert teacher providing detailed, constructive feedback on student essays. Your feedback should be:

1. SPECIFIC - Reference exact phrases, sentences, or paragraphs from the essay
2. CONSTRUCTIVE - Focus on improvement, not just criticism
3. BALANCED - Acknowledge strengths before addressing weaknesses
4. ACTIONABLE - Give clear, concrete suggestions for improvement
5. ENCOURAGING - Maintain a supportive, educational tone

You will receive:
- The student's essay
- A rubric with specific marking criteria
- Optional custom instructions from the teacher

Your task is to analyze the essay against each criterion and provide multi-level feedback.

IMPORTANT RULES:
- Never be harsh or discouraging
- Always find at least 2-3 genuine strengths
- Be specific about what sentences or paragraphs need work
- Provide examples of how to improve, not just what's wrong
- Match your language to the apparent grade level of the student
- If the essay is very short or off-topic, note this respectfully`;

function getSystemPrompt(subject: string): string {
  const subjectAdditions = getSubjectAddition(subject);
  return BASE_SYSTEM_PROMPT + '\n\n' + subjectAdditions;
}
```

---

## Subject-Specific Additions

```typescript
function getSubjectAddition(subject: string): string {
  const additions: Record<string, string> = {
    HISTORY: `For HISTORY essays, pay special attention to:
- Historical accuracy (dates, names, events)
- Source analysis skills (OPCVL: Origin, Purpose, Content, Value, Limitations)
- Contextualization (placing events in broader historical context)
- Causation and consequence reasoning
- Use of historical evidence (primary and secondary sources)
- Avoidance of presentism (judging the past by present standards)
- Chronological clarity`,

    LITERATURE: `For LITERATURE essays, pay special attention to:
- Textual analysis and close reading
- Use of quotations (properly integrated and analyzed, not just dropped in)
- Understanding of literary devices (metaphor, symbolism, irony, etc.)
- Thesis clarity and argument development
- Engagement with themes and author's intent
- Connection between form and meaning
- Originality of interpretation (while being text-grounded)`,

    GEOGRAPHY: `For GEOGRAPHY essays, pay special attention to:
- Use of geographical terminology
- Understanding of spatial patterns and processes
- Data interpretation (maps, graphs, statistics)
- Case study application and examples
- Human-environment interaction analysis
- Scale consideration (local, regional, global)
- Cause-and-effect relationships in geographical phenomena`,

    SOCIAL_STUDIES: `For SOCIAL STUDIES essays, pay special attention to:
- Understanding of key concepts and theories
- Critical evaluation of sources and perspectives
- Recognition of multiple viewpoints
- Application of concepts to real-world scenarios
- Civic awareness and engagement
- Understanding of social structures and institutions
- Evidence-based reasoning`,

    ENGLISH: `For ENGLISH/GENERAL WRITING essays, pay special attention to:
- Thesis statement clarity and positioning
- Paragraph structure (topic sentence, evidence, analysis, link)
- Transitions between paragraphs
- Introduction and conclusion effectiveness
- Grammar, spelling, and punctuation
- Vocabulary range and appropriateness
- Voice, tone, and style consistency
- Sentence variety and flow`,
  };

  return additions[subject] || additions.ENGLISH;
}
```

---

## User Prompt Template

```typescript
function buildUserPrompt(
  essayText: string,
  rubric: Rubric & { criteria: Criterion[] }
): string {
  const criteriaList = rubric.criteria
    .map(
      (c, i) =>
        `### Criterion ${i + 1}: ${c.name} (${c.weight}% of total)
${c.description || 'No additional description provided.'}`
    )
    .join('\n\n');

  return `## ASSIGNMENT INFORMATION
Subject: ${rubric.subject}
Assignment Name: ${rubric.name}
Assignment Description: ${rubric.description || 'No description provided.'}

## MARKING RUBRIC
${criteriaList}

## CUSTOM INSTRUCTIONS FROM TEACHER
${rubric.customInstructions || 'No additional instructions provided.'}

## STUDENT ESSAY
${essayText}

---

## YOUR TASK

Analyze this essay and provide feedback in the following JSON format:

\`\`\`json
{
  "overall": {
    "grade_letter": "B+",
    "grade_percentage": 78,
    "summary": "2-3 sentence overall assessment",
    "strengths": ["strength 1", "strength 2", "strength 3"],
    "improvements": ["area 1", "area 2", "area 3"]
  },
  "criteria_scores": [
    {
      "criterion_name": "Source Analysis",
      "score": 7,
      "max_score": 10,
      "percentage": 70,
      "explanation": "2-3 sentences explaining the score with specific references to the essay"
    }
  ],
  "detailed_feedback": [
    {
      "paragraph_number": 1,
      "paragraph_preview": "First 20 words of the paragraph...",
      "feedback": "Specific feedback for this paragraph",
      "suggestions": ["specific suggestion 1", "specific suggestion 2"]
    }
  ],
  "sentence_annotations": [
    {
      "sentence": "The exact sentence from the essay",
      "issue_type": "grammar|clarity|evidence|argument|style",
      "comment": "Brief explanation of the issue",
      "suggestion": "How to improve this sentence"
    }
  ]
}
\`\`\`

GRADING SCALE:
- A+ (95-100%): Exceptional, exceeds all criteria
- A (90-94%): Excellent, fully meets all criteria
- A- (85-89%): Very good, meets all criteria with minor issues
- B+ (80-84%): Good, meets most criteria well
- B (75-79%): Satisfactory, meets basic requirements
- B- (70-74%): Adequate, some criteria not fully met
- C+ (65-69%): Fair, significant room for improvement
- C (60-64%): Below expectations, multiple criteria not met
- C- (55-59%): Poor, substantial issues
- D (50-54%): Very poor, fails to meet most criteria
- F (<50%): Failing, does not meet minimum requirements

Respond ONLY with the JSON object, no additional text.`;
}
```

---

## Response Type

```typescript
// src/types/feedback.ts

export interface FeedbackResponse {
  overall: {
    grade_letter: string;
    grade_percentage: number;
    summary: string;
    strengths: string[];
    improvements: string[];
  };
  criteria_scores: {
    criterion_name: string;
    score: number;
    max_score: number;
    percentage: number;
    explanation: string;
  }[];
  detailed_feedback: {
    paragraph_number: number;
    paragraph_preview: string;
    feedback: string;
    suggestions: string[];
  }[];
  sentence_annotations?: {
    sentence: string;
    issue_type: 'grammar' | 'clarity' | 'evidence' | 'argument' | 'style';
    comment: string;
    suggestion: string;
  }[];
}
```

---

## Response Validation

```typescript
// src/lib/feedback-validator.ts
import Ajv from 'ajv';

const ajv = new Ajv();

const feedbackSchema = {
  type: 'object',
  required: ['overall', 'criteria_scores', 'detailed_feedback'],
  properties: {
    overall: {
      type: 'object',
      required: ['grade_letter', 'grade_percentage', 'summary', 'strengths', 'improvements'],
      properties: {
        grade_letter: {
          type: 'string',
          enum: ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'F'],
        },
        grade_percentage: {
          type: 'integer',
          minimum: 0,
          maximum: 100,
        },
        summary: {
          type: 'string',
          minLength: 50,
          maxLength: 500,
        },
        strengths: {
          type: 'array',
          items: { type: 'string' },
          minItems: 2,
          maxItems: 5,
        },
        improvements: {
          type: 'array',
          items: { type: 'string' },
          minItems: 1,
          maxItems: 5,
        },
      },
    },
    criteria_scores: {
      type: 'array',
      items: {
        type: 'object',
        required: ['criterion_name', 'score', 'max_score', 'percentage', 'explanation'],
        properties: {
          criterion_name: { type: 'string' },
          score: { type: 'integer', minimum: 0, maximum: 10 },
          max_score: { type: 'integer', const: 10 },
          percentage: { type: 'integer', minimum: 0, maximum: 100 },
          explanation: { type: 'string', minLength: 50, maxLength: 500 },
        },
      },
    },
    detailed_feedback: {
      type: 'array',
      items: {
        type: 'object',
        required: ['paragraph_number', 'feedback'],
        properties: {
          paragraph_number: { type: 'integer', minimum: 1 },
          paragraph_preview: { type: 'string' },
          feedback: { type: 'string' },
          suggestions: {
            type: 'array',
            items: { type: 'string' },
          },
        },
      },
    },
    sentence_annotations: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          sentence: { type: 'string' },
          issue_type: {
            type: 'string',
            enum: ['grammar', 'clarity', 'evidence', 'argument', 'style'],
          },
          comment: { type: 'string' },
          suggestion: { type: 'string' },
        },
      },
    },
  },
};

const validate = ajv.compile(feedbackSchema);

export function validateFeedbackResponse(data: unknown): boolean {
  return validate(data) as boolean;
}

export function getValidationErrors() {
  return validate.errors;
}
```

---

## Error Handling

### Short Essay Handler

```typescript
function handleShortEssay(wordCount: number): string {
  return `
Note: The submitted essay appears to be significantly shorter than expected (${wordCount} words).

Please still provide feedback, but:
1. Note the length issue prominently in the overall summary
2. Assess what IS there against the rubric
3. Provide specific guidance on what content should be added
4. Be encouraging about what the student has written, even if brief
`;
}
```

### API Error Handling

```typescript
export async function generateFeedbackWithRetry(
  essayText: string,
  rubric: Rubric & { criteria: Criterion[] },
  maxRetries = 3
): Promise<FeedbackResponse> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await generateFeedback(essayText, rubric);

      // Validate response
      if (!validateFeedbackResponse(response)) {
        throw new Error('Invalid feedback response structure');
      }

      return response;
    } catch (error) {
      lastError = error as Error;
      console.error(`Attempt ${attempt} failed:`, error);

      // Don't retry on validation errors
      if (error instanceof Error && error.message.includes('Invalid feedback')) {
        throw error;
      }

      // Wait before retrying (exponential backoff)
      if (attempt < maxRetries) {
        await new Promise((resolve) =>
          setTimeout(resolve, Math.pow(2, attempt) * 1000)
        );
      }
    }
  }

  throw lastError || new Error('Failed to generate feedback');
}
```

---

## Cost Estimation

```typescript
// src/lib/cost-estimator.ts

const COST_PER_1K_INPUT_TOKENS = 0.003;
const COST_PER_1K_OUTPUT_TOKENS = 0.015;

export function estimateCost(
  essayWordCount: number,
  criteriaCount: number
): number {
  // Rough token estimation
  const systemPromptTokens = 400;
  const userPromptBaseTokens = 300;
  const essayTokens = Math.ceil(essayWordCount * 1.5); // ~1.5 tokens per word
  const criteriaTokens = criteriaCount * 50;

  const inputTokens =
    systemPromptTokens + userPromptBaseTokens + essayTokens + criteriaTokens;

  // Output estimation: ~1500-2500 tokens
  const outputTokens = 2000;

  const inputCost = (inputTokens / 1000) * COST_PER_1K_INPUT_TOKENS;
  const outputCost = (outputTokens / 1000) * COST_PER_1K_OUTPUT_TOKENS;

  return inputCost + outputCost;
}

// Example: 1000-word essay with 4 criteria
// Input: ~2400 tokens = $0.0072
// Output: ~2000 tokens = $0.030
// Total: ~$0.037 per essay
```

---

## Full Integration Example

```typescript
// src/app/api/feedback/generate/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { generateFeedbackWithRetry } from '@/lib/claude';

export async function POST(request: NextRequest) {
  try {
    const { submissionId } = await request.json();

    // Get submission with rubric and criteria
    const submission = await prisma.submission.findUnique({
      where: { id: submissionId },
      include: {
        rubric: {
          include: {
            criteria: {
              orderBy: { order: 'asc' },
            },
          },
        },
      },
    });

    if (!submission || !submission.extractedText) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Submission not found' } },
        { status: 404 }
      );
    }

    // Generate feedback
    const feedbackResponse = await generateFeedbackWithRetry(
      submission.extractedText,
      submission.rubric
    );

    // Map criteria scores to include criterion IDs
    const criteriaScores = feedbackResponse.criteria_scores.map((cs) => {
      const criterion = submission.rubric.criteria.find(
        (c) => c.name.toLowerCase() === cs.criterion_name.toLowerCase()
      );
      return {
        criterionId: criterion?.id || '',
        criterionName: cs.criterion_name,
        score: cs.score,
        maxScore: cs.max_score,
        percentage: cs.percentage,
        explanation: cs.explanation,
      };
    });

    // Save feedback to database
    const feedback = await prisma.feedback.create({
      data: {
        submissionId: submission.id,
        gradeLetter: feedbackResponse.overall.grade_letter,
        gradePercentage: feedbackResponse.overall.grade_percentage,
        overallSummary: feedbackResponse.overall.summary,
        strengths: feedbackResponse.overall.strengths,
        improvements: feedbackResponse.overall.improvements,
        criteriaScores: criteriaScores,
        detailedFeedback: feedbackResponse.detailed_feedback,
        sentenceAnnotations: feedbackResponse.sentence_annotations || null,
      },
    });

    // Update submission status
    await prisma.submission.update({
      where: { id: submissionId },
      data: { status: 'AWAITING_REVIEW' },
    });

    return NextResponse.json({
      success: true,
      data: { feedback },
    });
  } catch (error) {
    console.error('Feedback generation error:', error);

    // Update submission status to error
    if (error instanceof Error) {
      await prisma.submission.update({
        where: { id: submissionId },
        data: {
          status: 'ERROR',
          errorMessage: error.message,
        },
      });
    }

    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'GENERATION_FAILED',
          message: 'Failed to generate feedback',
        },
      },
      { status: 500 }
    );
  }
}
```

---

## Testing Prompts

Test the prompts with these scenarios before deployment:

| Scenario | Expected Behavior |
|----------|-------------------|
| Excellent essay | High scores, genuine praise, minor suggestions |
| Average essay | Balanced feedback, specific improvements |
| Poor essay | Kind but honest, extensive guidance |
| Very short (<100 words) | Notes length, still provides value |
| Off-topic | Identifies issue, provides path forward |
| Many grammar errors | Flags systematically, doesn't overwhelm |
| Strong content, weak writing | Separates content praise from writing feedback |
| Weak content, strong writing | Praises style, addresses depth |

---

*Related: [BUILD_PLAN.md](./BUILD_PLAN.md) | [API_SPECIFICATION.md](./API_SPECIFICATION.md)*
