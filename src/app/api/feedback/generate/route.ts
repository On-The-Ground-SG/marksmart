import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { requireTeacher } from "@/lib/auth";
import { successResponse, errors, getGradeLetter } from "@/lib/api-utils";

// POST /api/feedback/generate - Trigger AI feedback generation
export async function POST(request: NextRequest) {
  try {
    const session = await requireTeacher();
    if (!session) {
      return errors.unauthorized();
    }

    const body = await request.json();
    const { submissionId } = body;

    if (!submissionId) {
      return errors.validation("submissionId is required");
    }

    const submission = await prisma.submission.findUnique({
      where: { id: submissionId },
      include: {
        rubric: {
          include: {
            criteria: {
              orderBy: { order: "asc" },
            },
          },
        },
        feedback: true,
      },
    });

    if (!submission) {
      return errors.notFound("Submission");
    }

    if (submission.rubric.teacherId !== session.id) {
      return errors.forbidden();
    }

    if (submission.feedback) {
      return errors.validation("Feedback already exists for this submission");
    }

    // TODO: In production, this would:
    // 1. Extract text from the file (PDF/DOCX)
    // 2. Call Claude API with the rubric criteria
    // 3. Parse the AI response and create feedback
    // For now, we'll create mock feedback

    // Generate mock scores for each criterion
    const criteriaScores = submission.rubric.criteria.map((criterion) => {
      const score = Math.floor(Math.random() * 4) + 6; // 6-9 out of 10
      const maxScore = 10;
      return {
        criterionId: criterion.id,
        criterionName: criterion.name,
        score,
        maxScore,
        percentage: Math.round((score / maxScore) * 100),
        explanation: `Your ${criterion.name.toLowerCase()} demonstrates good understanding. ${
          score >= 8
            ? "Excellent work in this area."
            : "There is room for improvement here."
        }`,
      };
    });

    // Calculate overall percentage
    let totalWeightedScore = 0;
    for (const criterion of submission.rubric.criteria) {
      const criterionScore = criteriaScores.find(
        (cs) => cs.criterionId === criterion.id
      );
      if (criterionScore) {
        totalWeightedScore +=
          (criterionScore.percentage / 100) * criterion.weight;
      }
    }
    const gradePercentage = Math.round(totalWeightedScore);
    const gradeLetter = getGradeLetter(gradePercentage);

    // Create mock feedback
    const feedback = await prisma.feedback.create({
      data: {
        submissionId,
        gradeLetter,
        gradePercentage,
        overallSummary:
          "This essay demonstrates a solid understanding of the topic with clear arguments and good structure. There are areas for improvement in source analysis and evidence usage.",
        strengths: [
          "Clear thesis statement and logical structure",
          "Good understanding of the historical context",
          "Appropriate use of source citations",
        ],
        improvements: [
          "Deepen source analysis by considering more limitations",
          "Include more specific dates and facts",
          "Strengthen the conclusion with clearer links to the sources",
        ],
        criteriaScores,
        detailedFeedback: [
          {
            paragraphNumber: 1,
            paragraphPreview: "Introduction paragraph...",
            feedback:
              "Good opening that sets the context. Consider being more specific about the key arguments.",
            suggestions: [
              "State your thesis more explicitly",
              "Preview the main points you will discuss",
            ],
          },
          {
            paragraphNumber: 2,
            paragraphPreview: "Body paragraph 1...",
            feedback:
              "Strong analysis with good use of evidence. The source analysis could be deeper.",
            suggestions: [
              "Consider the limitations of your sources",
              "Add more specific examples",
            ],
          },
        ],
        // sentenceAnnotations is optional, omit to leave as null
      },
    });

    // Update submission status
    await prisma.submission.update({
      where: { id: submissionId },
      data: {
        status: "AWAITING_REVIEW",
      },
    });

    return successResponse({
      message: "Feedback generation completed",
      feedback: {
        id: feedback.id,
        gradeLetter: feedback.gradeLetter,
        gradePercentage: feedback.gradePercentage,
      },
    });
  } catch (error) {
    console.error("Generate feedback error:", error);
    return errors.internal();
  }
}
