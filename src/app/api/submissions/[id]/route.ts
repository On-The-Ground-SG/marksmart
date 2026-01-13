import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { successResponse, errors } from "@/lib/api-utils";

// GET /api/submissions/[id] - Get submission details
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return errors.unauthorized();
    }

    const { id } = await params;

    const submission = await prisma.submission.findUnique({
      where: { id },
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

    // Check access: teacher who owns rubric or student (for now, all students can view)
    if (session.role === "TEACHER") {
      if (submission.rubric.teacherId !== session.id) {
        return errors.forbidden();
      }
    }

    // Format response
    const response = {
      id: submission.id,
      rubricId: submission.rubricId,
      studentIdentifier: submission.studentIdentifier,
      fileUrl: submission.fileUrl,
      fileName: submission.fileName,
      fileType: submission.fileType,
      status: submission.status,
      errorMessage: submission.errorMessage,
      createdAt: submission.createdAt.toISOString(),
      updatedAt: submission.updatedAt.toISOString(),
      // Only include extracted text for teachers
      ...(session.role === "TEACHER" && {
        extractedText: submission.extractedText,
      }),
      rubric: {
        id: submission.rubric.id,
        name: submission.rubric.name,
        code: submission.rubric.code,
        subject: submission.rubric.subject,
        criteria: submission.rubric.criteria,
      },
      feedback: submission.feedback
        ? {
            id: submission.feedback.id,
            gradeLetter: submission.feedback.gradeLetter,
            gradePercentage: submission.feedback.gradePercentage,
            overallSummary: submission.feedback.overallSummary,
            strengths: submission.feedback.strengths,
            improvements: submission.feedback.improvements,
            criteriaScores: submission.feedback.criteriaScores,
            detailedFeedback: submission.feedback.detailedFeedback,
            sentenceAnnotations: submission.feedback.sentenceAnnotations,
            isEdited: submission.feedback.isEdited,
            approvedAt: submission.feedback.approvedAt?.toISOString() || null,
            createdAt: submission.feedback.createdAt.toISOString(),
          }
        : null,
    };

    return successResponse({ submission: response });
  } catch (error) {
    console.error("Get submission error:", error);
    return errors.internal();
  }
}
