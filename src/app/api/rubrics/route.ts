import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { requireTeacher } from "@/lib/auth";
import { successResponse, errors, generateRubricCode } from "@/lib/api-utils";
import type { CreateRubricRequest } from "@/types/api";

// GET /api/rubrics - List all rubrics for teacher
export async function GET(request: NextRequest) {
  try {
    const session = await requireTeacher();
    if (!session) {
      return errors.unauthorized();
    }

    const searchParams = request.nextUrl.searchParams;
    const subject = searchParams.get("subject");
    const search = searchParams.get("search");
    const sort = searchParams.get("sort") || "createdAt";
    const order = searchParams.get("order") || "desc";

    const rubrics = await prisma.rubric.findMany({
      where: {
        teacherId: session.id,
        ...(subject && { subject: subject as never }),
        ...(search && {
          name: { contains: search, mode: "insensitive" },
        }),
      },
      include: {
        _count: {
          select: { submissions: true },
        },
        submissions: {
          where: { status: "AWAITING_REVIEW" },
          select: { id: true },
        },
      },
      orderBy: {
        [sort]: order,
      },
    });

    // Format response with pending count
    const formattedRubrics = rubrics.map((rubric) => ({
      id: rubric.id,
      name: rubric.name,
      subject: rubric.subject,
      code: rubric.code,
      description: rubric.description,
      isActive: rubric.isActive,
      createdAt: rubric.createdAt.toISOString(),
      _count: {
        submissions: rubric._count.submissions,
      },
      pendingCount: rubric.submissions.length,
    }));

    return successResponse({ rubrics: formattedRubrics });
  } catch (error) {
    console.error("Get rubrics error:", error);
    return errors.internal();
  }
}

// POST /api/rubrics - Create new rubric
export async function POST(request: NextRequest) {
  try {
    const session = await requireTeacher();
    if (!session) {
      return errors.unauthorized();
    }

    const body: CreateRubricRequest = await request.json();
    const { name, subject, description, customInstructions, criteria } = body;

    // Validation
    if (!name || name.length < 3 || name.length > 100) {
      return errors.validation("Name must be between 3 and 100 characters");
    }

    if (!subject) {
      return errors.validation("Subject is required");
    }

    if (!criteria || criteria.length === 0) {
      return errors.validation("At least one criterion is required");
    }

    // Validate weights sum to 100
    const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0);
    if (totalWeight !== 100) {
      return errors.validation(
        `Criteria weights must sum to 100 (currently ${totalWeight})`
      );
    }

    // Generate unique code
    let code = generateRubricCode();
    let codeExists = await prisma.rubric.findUnique({ where: { code } });

    // Retry if code exists (unlikely but possible)
    while (codeExists) {
      code = generateRubricCode();
      codeExists = await prisma.rubric.findUnique({ where: { code } });
    }

    // Create rubric with criteria
    const rubric = await prisma.rubric.create({
      data: {
        teacherId: session.id,
        name,
        subject,
        code,
        description: description || null,
        customInstructions: customInstructions || null,
        criteria: {
          create: criteria.map((c, index) => ({
            name: c.name,
            description: c.description || null,
            weight: c.weight,
            order: index,
          })),
        },
      },
      include: {
        criteria: {
          orderBy: { order: "asc" },
        },
      },
    });

    return successResponse({ rubric }, 201);
  } catch (error) {
    console.error("Create rubric error:", error);
    return errors.internal();
  }
}
