import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { requireTeacher } from "@/lib/auth";
import { successResponse, errors } from "@/lib/api-utils";

// POST /api/feedback/regenerate - Request new AI feedback generation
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

    // Delete existing feedback if any
    if (submission.feedback) {
      await prisma.feedback.delete({
        where: { id: submission.feedback.id },
      });
    }

    // Update submission status to PROCESSING
    const updatedSubmission = await prisma.submission.update({
      where: { id: submissionId },
      data: {
        status: "PROCESSING",
        errorMessage: null,
      },
    });

    // TODO: Trigger AI feedback generation queue job
    // This would call the Claude API to regenerate feedback

    return successResponse({
      message: "Regeneration started",
      submission: {
        id: updatedSubmission.id,
        status: updatedSubmission.status,
      },
    });
  } catch (error) {
    console.error("Regenerate feedback error:", error);
    return errors.internal();
  }
}
