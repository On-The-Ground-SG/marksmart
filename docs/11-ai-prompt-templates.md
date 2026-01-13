# 11 - AI Prompt Templates

*Prompt engineering for feedback generation*

---

## Overview

This document defines the prompts used for AI feedback generation. These prompts are critical to the quality of the app and should be tested extensively before deployment.

**Model:** Claude claude-sonnet-4-20250514 (recommended for cost-effectiveness)  
**Max tokens:** 4000 (output)  
**Temperature:** 0.3 (for consistency)

---

## Master Feedback Generation Prompt

### System Prompt

```
You are an expert teacher providing detailed, constructive feedback on student essays. Your feedback should be:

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
- If the essay is very short or off-topic, note this respectfully
```

### User Prompt Template

```
## ASSIGNMENT INFORMATION
Subject: {{subject}}
Assignment Name: {{rubric_name}}
Assignment Description: {{rubric_description}}

## MARKING RUBRIC
{{#each criteria}}
### Criterion {{index}}: {{name}} ({{weight}}% of total)
{{description}}
{{/each}}

## CUSTOM INSTRUCTIONS FROM TEACHER
{{#if custom_instructions}}
{{custom_instructions}}
{{else}}
No additional instructions provided.
{{/if}}

## STUDENT ESSAY
{{essay_text}}

---

## YOUR TASK

Analyze this essay and provide feedback in the following JSON format:

```json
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
```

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

Respond ONLY with the JSON object, no additional text.
```

---

## Subject-Specific Prompt Additions

### History Essays

Add to system prompt:
```
For HISTORY essays, pay special attention to:
- Historical accuracy (dates, names, events)
- Source analysis skills (OPCVL: Origin, Purpose, Content, Value, Limitations)
- Contextualization (placing events in broader historical context)
- Causation and consequence reasoning
- Use of historical evidence (primary and secondary sources)
- Avoidance of presentism (judging the past by present standards)
- Chronological clarity
```

### Literature Essays

Add to system prompt:
```
For LITERATURE essays, pay special attention to:
- Textual analysis and close reading
- Use of quotations (properly integrated and analyzed, not just dropped in)
- Understanding of literary devices (metaphor, symbolism, irony, etc.)
- Thesis clarity and argument development
- Engagement with themes and author's intent
- Connection between form and meaning
- Originality of interpretation (while being text-grounded)
```

### Geography Essays

Add to system prompt:
```
For GEOGRAPHY essays, pay special attention to:
- Use of geographical terminology
- Understanding of spatial patterns and processes
- Data interpretation (maps, graphs, statistics)
- Case study application and examples
- Human-environment interaction analysis
- Scale consideration (local, regional, global)
- Cause-and-effect relationships in geographical phenomena
```

### Social Studies Essays

Add to system prompt:
```
For SOCIAL STUDIES essays, pay special attention to:
- Understanding of key concepts and theories
- Critical evaluation of sources and perspectives
- Recognition of multiple viewpoints
- Application of concepts to real-world scenarios
- Civic awareness and engagement
- Understanding of social structures and institutions
- Evidence-based reasoning
```

### English/General Writing

Add to system prompt:
```
For ENGLISH/GENERAL WRITING essays, pay special attention to:
- Thesis statement clarity and positioning
- Paragraph structure (topic sentence, evidence, analysis, link)
- Transitions between paragraphs
- Introduction and conclusion effectiveness
- Grammar, spelling, and punctuation
- Vocabulary range and appropriateness
- Voice, tone, and style consistency
- Sentence variety and flow
```

---

## Error Handling Prompts

### Short Essay Handler

If essay is under 100 words:
```
The submitted essay appears to be significantly shorter than expected ({{word_count}} words). 

Please still provide feedback, but:
1. Note the length issue prominently
2. Assess what IS there against the rubric
3. Provide specific guidance on what content should be added
4. Be encouraging about what the student has written, even if brief
```

### Off-Topic Handler

If essay seems unrelated to the rubric:
```
The submitted essay may not directly address the assignment topic.

Please:
1. Identify what topic the student appears to be writing about
2. Note where the essay diverges from the expected topic
3. Still assess writing quality (grammar, structure, etc.)
4. Provide guidance on how to redirect to the correct topic
5. Be kind - the student may have misunderstood the assignment
```

### Illegible/OCR Issues Handler

For handwritten essays with OCR errors:
```
Note: This essay was transcribed from handwriting. Some words marked as [UNCLEAR] could not be confidently read.

When providing feedback:
1. Work with what is legible
2. Note where unclear text affects your ability to assess
3. Do not penalize for OCR errors in your grading
4. If handwriting quality significantly impacts readability, note this as a separate observation (not part of content grade)
```

---

## Response Validation

### JSON Schema for Validation

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["overall", "criteria_scores", "detailed_feedback"],
  "properties": {
    "overall": {
      "type": "object",
      "required": ["grade_letter", "grade_percentage", "summary", "strengths", "improvements"],
      "properties": {
        "grade_letter": {
          "type": "string",
          "enum": ["A+", "A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D", "F"]
        },
        "grade_percentage": {
          "type": "integer",
          "minimum": 0,
          "maximum": 100
        },
        "summary": {
          "type": "string",
          "minLength": 50,
          "maxLength": 500
        },
        "strengths": {
          "type": "array",
          "items": { "type": "string" },
          "minItems": 2,
          "maxItems": 5
        },
        "improvements": {
          "type": "array",
          "items": { "type": "string" },
          "minItems": 1,
          "maxItems": 5
        }
      }
    },
    "criteria_scores": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["criterion_name", "score", "max_score", "percentage", "explanation"],
        "properties": {
          "criterion_name": { "type": "string" },
          "score": { "type": "integer", "minimum": 0, "maximum": 10 },
          "max_score": { "type": "integer", "enum": [10] },
          "percentage": { "type": "integer", "minimum": 0, "maximum": 100 },
          "explanation": { "type": "string", "minLength": 50, "maxLength": 500 }
        }
      }
    },
    "detailed_feedback": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["paragraph_number", "feedback"],
        "properties": {
          "paragraph_number": { "type": "integer", "minimum": 1 },
          "paragraph_preview": { "type": "string" },
          "feedback": { "type": "string" },
          "suggestions": {
            "type": "array",
            "items": { "type": "string" }
          }
        }
      }
    },
    "sentence_annotations": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "sentence": { "type": "string" },
          "issue_type": { 
            "type": "string",
            "enum": ["grammar", "clarity", "evidence", "argument", "style"]
          },
          "comment": { "type": "string" },
          "suggestion": { "type": "string" }
        }
      }
    }
  }
}
```

---

## Prompt Testing Checklist

Before deploying, test these scenarios:

| Scenario | Test Essay | Expected Behavior |
|----------|------------|-------------------|
| Excellent essay | A+ quality work | High scores, genuine praise, minor suggestions |
| Average essay | B-level work | Balanced feedback, specific improvements |
| Poor essay | D-level work | Kind but honest, extensive guidance |
| Very short | <100 words | Notes length, still provides value |
| Off-topic | Wrong subject | Identifies issue, provides path forward |
| Grammar-heavy errors | Many mistakes | Flags systematically, doesn't overwhelm |
| Strong content, weak writing | Good ideas, poor execution | Separates content praise from writing feedback |
| Weak content, strong writing | Well-written but shallow | Praises style, addresses depth |
| Handwritten with OCR errors | [UNCLEAR] markers | Works around errors gracefully |
| Non-English content | Foreign language | Identifies language, suggests translation |

---

## Cost Optimization

### Token Estimation

| Component | Approximate Tokens |
|-----------|-------------------|
| System prompt | ~400 |
| User prompt (template) | ~300 |
| Essay (avg 1000 words) | ~1500 |
| Rubric (4 criteria) | ~200 |
| **Total Input** | ~2400 |
| **Expected Output** | ~1500-2500 |

### Cost Per Essay (Claude claude-sonnet-4-20250514)

- Input: 2400 tokens × $0.003/1K = $0.0072
- Output: 2000 tokens × $0.015/1K = $0.03
- **Total: ~$0.037 per essay** (may vary with essay length)

### Optimization Strategies

1. **Batch similar rubrics** — Cache system prompts for repeated subjects
2. **Truncate very long essays** — Cap at 3000 words, note truncation
3. **Reduce sentence annotations for longer essays** — Limit to top 10 issues
4. **Use streaming** — Show progress, reduce perceived wait time

---

## Versioning

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | [Date] | Initial prompt design |
| 1.1 | — | Add subject-specific additions |
| 1.2 | — | Refine based on pilot feedback |

---

*Supplementary to: [09-technical-considerations.md](09-technical-considerations-ai-marking-assistant.md)*
