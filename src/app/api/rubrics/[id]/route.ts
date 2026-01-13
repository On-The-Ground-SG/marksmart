import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { requireTeacher } from "@/lib/auth";
import { successResponse, errors } from "@/lib/api-utils";
import type { UpdateRubricRequest } from "@/types/api";

// GET /api/rubrics/[id] - Get rubric details
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await requireTeacher();
    if (!session) {
      return errors.unauthorized();
    }

    const { id } = await params;

    const rubric = await prisma.rubric.findUnique({
      where: { id },
      include: {
        criteria: {
          orderBy: { order: "asc" },
        },
        _count: {
          select: { submissions: true },
        },
      },
    });

    if (!rubric) {
      return errors.notFound("Rubric");
    }

    // Check ownership
    if (rubric.teacherId !== session.id) {
      return errors.forbidden();
    }

    return successResponse({ rubric });
  } catch (error) {
    console.error("Get rubric error:", error);
    return errors.internal();
  }
}

// PUT /api/rubrics/[id] - Update rubric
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

    // Get existing rubric
    const existingRubric = await prisma.rubric.findUnique({
      where: { id },
      include: {
        _count: {
          select: { submissions: true },
        },
      },
    });

    if (!existingRubric) {
      return errors.notFound("Rubric");
    }

    if (existingRubric.teacherId !== session.id) {
      return errors.forbidden();
    }

    const body: UpdateRubricRequest = await request.json();
    const { name, description, customInstructions, isActive, criteria } = body;

    // Check if rubric has submissions (can't edit criteria if so)
    if (criteria && existingRubric._count.submissions > 0) {
      return errors.forbidden();
    }

    // Validate criteria weights if provided
    if (criteria) {
      const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0);
      if (totalWeight !== 100) {
        return errors.validation(
          `Criteria weights must sum to 100 (currently ${totalWeight})`
        );
      }
    }

    // Update rubric
    const rubric = await prisma.rubric.update({
      where: { id },
      data: {
        ...(name !== undefined && { name }),
        ...(description !== undefined && { description }),
        ...(customInstructions !== undefined && { customInstructions }),
        ...(isActive !== undefined && { isActive }),
      },
      include: {
        criteria: {
          orderBy: { order: "asc" },
        },
      },
    });

    // Update criteria if provided
    if (criteria) {
      // Delete existing and recreate
      await prisma.criterion.deleteMany({
        where: { rubricId: id },
      });

      await prisma.criterion.createMany({
        data: criteria.map((c, index) => ({
          rubricId: id,
          name: c.name,
          description: c.description || null,
          weight: c.weight,
          order: index,
        })),
      });

      // Refetch with new criteria
      const updatedRubric = await prisma.rubric.findUnique({
        where: { id },
        include: {
          criteria: {
            orderBy: { order: "asc" },
          },
        },
      });

      return successResponse({ rubric: updatedRubric });
    }

    return successResponse({ rubric });
  } catch (error) {
    console.error("Update rubric error:", error);
    return errors.internal();
  }
}

// DELETE /api/rubrics/[id] - Delete rubric
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await requireTeacher();
    if (!session) {
      return errors.unauthorized();
    }

    const { id } = await params;

    const rubric = await prisma.rubric.findUnique({
      where: { id },
    });

    if (!rubric) {
      return errors.notFound("Rubric");
    }

    if (rubric.teacherId !== session.id) {
      return errors.forbidden();
    }

    // Delete rubric (cascade will delete criteria, submissions, and feedback)
    await prisma.rubric.delete({
      where: { id },
    });

    return successResponse({ message: "Rubric deleted successfully" });
  } catch (error) {
    console.error("Delete rubric error:", error);
    return errors.internal();
  }
}
