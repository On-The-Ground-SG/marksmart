import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { successResponse, errors } from "@/lib/api-utils";

// POST /api/validate-code - Check if rubric code exists and is active
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code } = body;

    if (!code || typeof code !== "string") {
      return errors.validation("Code is required");
    }

    const normalizedCode = code.toUpperCase().trim();

    if (normalizedCode.length !== 6) {
      return successResponse({
        valid: false,
        reason: "Code must be 6 characters",
      });
    }

    const rubric = await prisma.rubric.findUnique({
      where: { code: normalizedCode },
      select: {
        id: true,
        name: true,
        subject: true,
        code: true,
        isActive: true,
      },
    });

    if (!rubric) {
      return successResponse({
        valid: false,
        reason: "Code not found",
      });
    }

    if (!rubric.isActive) {
      return successResponse({
        valid: false,
        reason: "Assignment is no longer accepting submissions",
      });
    }

    return successResponse({
      valid: true,
      rubric: {
        id: rubric.id,
        name: rubric.name,
        subject: rubric.subject,
        code: rubric.code,
      },
    });
  } catch (error) {
    console.error("Validate code error:", error);
    return errors.internal();
  }
}
