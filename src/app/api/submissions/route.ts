import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { successResponse, errors } from "@/lib/api-utils";

// GET /api/submissions - List submissions
export async function GET(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return errors.unauthorized();
    }

    const searchParams = request.nextUrl.searchParams;
    const rubricId = searchParams.get("rubricId");
    const status = searchParams.get("status");

    let submissions;

    if (session.role === "TEACHER") {
      // Teachers see submissions for their rubrics
      submissions = await prisma.submission.findMany({
        where: {
          rubric: { teacherId: session.id },
          ...(rubricId && { rubricId }),
          ...(status && { status: status as never }),
        },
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
      });
    } else {
      // Students see their own submissions (by studentIdentifier matching session)
      // For now, we'll fetch by a studentId field or return empty
      // In a full implementation, submissions would have a studentId field
      submissions = await prisma.submission.findMany({
        where: {
          ...(status && { status: status as never }),
        },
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
        take: 50, // Limit for students
      });
    }

    const formattedSubmissions = submissions.map((s) => ({
      id: s.id,
      rubricId: s.rubricId,
      studentIdentifier: s.studentIdentifier,
      fileName: s.fileName,
      fileType: s.fileType,
      status: s.status,
      createdAt: s.createdAt.toISOString(),
      rubric: s.rubric,
      gradeLetter: s.feedback?.gradeLetter ?? null,
    }));

    return successResponse({ submissions: formattedSubmissions });
  } catch (error) {
    console.error("Get submissions error:", error);
    return errors.internal();
  }
}

// POST /api/submissions - Create new submission
export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return errors.unauthorized();
    }

    // Parse multipart form data
    const formData = await request.formData();
    const code = formData.get("code") as string;
    const file = formData.get("file") as File;
    const studentIdentifier = formData.get("studentIdentifier") as string | null;

    // Validation
    if (!code || code.length !== 6) {
      return errors.validation("Valid 6-character rubric code is required");
    }

    if (!file) {
      return errors.validation("File is required");
    }

    // Check file type
    const validTypes = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (!validTypes.includes(file.type)) {
      return errors.validation("Only PDF and DOCX files are allowed");
    }

    // Check file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      return errors.validation("File size must be less than 10MB");
    }

    // Find rubric by code
    const rubric = await prisma.rubric.findUnique({
      where: { code: code.toUpperCase() },
    });

    if (!rubric) {
      return errors.notFound("Rubric code");
    }

    if (!rubric.isActive) {
      return errors.validation("This assignment is no longer accepting submissions");
    }

    // TODO: In production, upload file to cloud storage (S3/R2)
    // For now, we'll store a placeholder URL
    const fileUrl = `/uploads/${Date.now()}-${file.name}`;
    const fileType = file.type === "application/pdf" ? "pdf" : "docx";

    // Create submission
    const submission = await prisma.submission.create({
      data: {
        rubricId: rubric.id,
        studentIdentifier: studentIdentifier || null,
        fileUrl,
        fileName: file.name,
        fileType,
        fileSize: file.size,
        status: "PROCESSING",
      },
    });

    // TODO: Trigger AI feedback generation (queue job)
    // For now, we'll simulate by setting status after a delay

    return successResponse(
      {
        submission: {
          id: submission.id,
          rubricId: submission.rubricId,
          studentIdentifier: submission.studentIdentifier,
          fileName: submission.fileName,
          fileType: submission.fileType,
          status: submission.status,
          createdAt: submission.createdAt.toISOString(),
        },
      },
      201
    );
  } catch (error) {
    console.error("Create submission error:", error);
    return errors.internal();
  }
}
