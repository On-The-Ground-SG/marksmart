import { NextRequest } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { getSession, requireTeacher } from "@/lib/auth";
import { successResponse, errors } from "@/lib/api-utils";
import type { UpdateFeedbackRequest } from "@/types/api";

// GET /api/submissions/[id]/feedback - Get feedback for submission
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
        rubric: true,
        feedback: true,
      },
    });

    if (!submission) {
      return errors.notFound("Submission");
    }

    // Check access
    if (session.role === "TEACHER") {
      if (submission.rubric.teacherId !== session.id) {
        return errors.forbidden();
      }
    } else {
      // Students can only see feedback when it's ready
      if (submission.status !== "FEEDBACK_READY") {
        return errors.forbidden();
      }
    }

    if (!submission.feedback) {
      return errors.notFound("Feedback");
    }

    const feedback = {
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
    };

    return successResponse({ feedback });
  } catch (error) {
    console.error("Get feedback error:", error);
    return errors.internal();
  }
}

// PUT /api/submissions/[id]/feedback - Update feedback
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await requireTeacher();
    if (!session) {
      return errors.unauthorized();
    }

    const { id } = await params;

    const submission = await prisma.submission.findUnique({
      where: { id },
      include: {
        rubric: true,
        feedback: true,
      },
    });

    if (!submission) {
      return errors.notFound("Submission");
    }

    if (submission.rubric.teacherId !== session.id) {
      return errors.forbidden();
    }

    if (!submission.feedback) {
      return errors.notFound("Feedback");
    }

    const body: UpdateFeedbackRequest = await request.json();
    const {
      gradeLetter,
      gradePercentage,
      overallSummary,
      strengths,
      improvements,
      criteriaScores,
      detailedFeedback,
    } = body;

    // Build update data with proper JSON casting
    const updateData: Prisma.FeedbackUpdateInput = {
      isEdited: true,
    };

    if (gradeLetter !== undefined) updateData.gradeLetter = gradeLetter;
    if (gradePercentage !== undefined) updateData.gradePercentage = gradePercentage;
    if (overallSummary !== undefined) updateData.overallSummary = overallSummary;
    if (strengths !== undefined) updateData.strengths = strengths;
    if (improvements !== undefined) updateData.improvements = improvements;
    if (criteriaScores !== undefined) {
      updateData.criteriaScores = criteriaScores as unknown as Prisma.InputJsonValue;
    }
    if (detailedFeedback !== undefined) {
      updateData.detailedFeedback = detailedFeedback as unknown as Prisma.InputJsonValue;
    }

    const updatedFeedback = await prisma.feedback.update({
      where: { id: submission.feedback.id },
      data: updateData,
    });

    return successResponse({
      feedback: {
        id: updatedFeedback.id,
        gradeLetter: updatedFeedback.gradeLetter,
        gradePercentage: updatedFeedback.gradePercentage,
        overallSummary: updatedFeedback.overallSummary,
        strengths: updatedFeedback.strengths,
        improvements: updatedFeedback.improvements,
        criteriaScores: updatedFeedback.criteriaScores,
        detailedFeedback: updatedFeedback.detailedFeedback,
        isEdited: updatedFeedback.isEdited,
      },
    });
  } catch (error) {
    console.error("Update feedback error:", error);
    return errors.internal();
  }
}
