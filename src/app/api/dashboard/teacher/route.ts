import { prisma } from "@/lib/db";
import { requireTeacher } from "@/lib/auth";
import { successResponse, errors } from "@/lib/api-utils";

// GET /api/dashboard/teacher - Get teacher dashboard data
export async function GET() {
  try {
    const session = await requireTeacher();
    if (!session) {
      return errors.unauthorized();
    }

    // Get stats
    const [pendingReviews, totalRubrics, totalSubmissions] = await Promise.all([
      prisma.submission.count({
        where: {
          rubric: { teacherId: session.id },
          status: "AWAITING_REVIEW",
        },
      }),
      prisma.rubric.count({
        where: { teacherId: session.id },
      }),
      prisma.submission.count({
        where: {
          rubric: { teacherId: session.id },
        },
      }),
    ]);

    // Get recent activity (submissions and approvals)
    const recentSubmissions = await prisma.submission.findMany({
      where: {
        rubric: { teacherId: session.id },
      },
      include: {
        rubric: {
          select: {
            code: true,
            name: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 10,
    });

    const recentActivity = recentSubmissions.map((s) => ({
      type: s.status === "FEEDBACK_READY" ? "approval" : "submission",
      submissionId: s.id,
      studentIdentifier: s.studentIdentifier,
      rubricCode: s.rubric.code,
      rubricName: s.rubric.name,
      timestamp: s.updatedAt.toISOString(),
    }));

    // Get recent rubrics with submission counts
    const recentRubrics = await prisma.rubric.findMany({
      where: { teacherId: session.id },
      include: {
        _count: {
          select: { submissions: true },
        },
        submissions: {
          where: { status: "AWAITING_REVIEW" },
          select: { id: true },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 5,
    });

    const formattedRubrics = recentRubrics.map((r) => ({
      id: r.id,
      name: r.name,
      code: r.code,
      subject: r.subject,
      submissionCount: r._count.submissions,
      pendingCount: r.submissions.length,
    }));

    return successResponse({
      stats: {
        pendingReviews,
        totalRubrics,
        totalSubmissions,
      },
      recentActivity,
      recentRubrics: formattedRubrics,
    });
  } catch (error) {
    console.error("Get teacher dashboard error:", error);
    return errors.internal();
  }
}
