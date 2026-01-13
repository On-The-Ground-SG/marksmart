import { prisma } from "@/lib/db";
import { requireStudent } from "@/lib/auth";
import { successResponse, errors } from "@/lib/api-utils";

// GET /api/dashboard/student - Get student dashboard data
export async function GET() {
  try {
    const session = await requireStudent();
    if (!session) {
      return errors.unauthorized();
    }

    // Get student's submissions
    // Note: In a full implementation, submissions would have a studentId field
    // For now, we'll get recent submissions (demo purposes)
    const submissions = await prisma.submission.findMany({
      include: {
        rubric: {
          select: {
            name: true,
            code: true,
            subject: true,
          },
        },
        feedback: {
          select: {
            gradeLetter: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    const formattedSubmissions = submissions.map((s) => ({
      id: s.id,
      rubricName: s.rubric.name,
      rubricCode: s.rubric.code,
      subject: s.rubric.subject,
      status: s.status,
      createdAt: s.createdAt.toISOString(),
      feedbackReady: s.status === "FEEDBACK_READY",
      gradeLetter: s.feedback?.gradeLetter || null,
    }));

    return successResponse({
      submissions: formattedSubmissions,
    });
  } catch (error) {
    console.error("Get student dashboard error:", error);
    return errors.internal();
  }
}
