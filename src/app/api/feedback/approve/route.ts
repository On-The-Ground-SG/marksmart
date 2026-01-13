import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { requireTeacher } from "@/lib/auth";
import { successResponse, errors } from "@/lib/api-utils";

// POST /api/feedback/approve - Approve and release feedback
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

    if (!submission.feedback) {
      return errors.validation("Submission has no feedback to approve");
    }

    if (submission.status === "FEEDBACK_READY") {
      return errors.validation("Feedback is already approved");
    }

    // Update feedback and submission status
    const [updatedFeedback, updatedSubmission] = await prisma.$transaction([
      prisma.feedback.update({
        where: { id: submission.feedback.id },
        data: {
          approvedById: session.id,
          approvedAt: new Date(),
        },
      }),
      prisma.submission.update({
        where: { id: submissionId },
        data: {
          status: "FEEDBACK_READY",
        },
      }),
    ]);

    return successResponse({
      submission: {
        id: updatedSubmission.id,
        status: updatedSubmission.status,
      },
      feedback: {
        approvedAt: updatedFeedback.approvedAt?.toISOString(),
        approvedById: updatedFeedback.approvedById,
      },
    });
  } catch (error) {
    console.error("Approve feedback error:", error);
    return errors.internal();
  }
}
