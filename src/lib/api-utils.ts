import { NextResponse } from "next/server";
import type { ApiResponse } from "@/types/api";

// Success response helper
export function successResponse<T>(data: T, status = 200) {
  return NextResponse.json(
    { success: true, data } satisfies ApiResponse<T>,
    { status }
  );
}

// Error response helper
export function errorResponse(
  code: string,
  message: string,
  status = 400
) {
  return NextResponse.json(
    {
      success: false,
      error: { code, message },
    } satisfies ApiResponse,
    { status }
  );
}

// Common error responses
export const errors = {
  unauthorized: () =>
    errorResponse("UNAUTHORIZED", "Not authenticated", 401),
  forbidden: () =>
    errorResponse("FORBIDDEN", "Not authorized for this resource", 403),
  notFound: (resource = "Resource") =>
    errorResponse("NOT_FOUND", `${resource} not found`, 404),
  validation: (message: string) =>
    errorResponse("VALIDATION_ERROR", message, 400),
  internal: (message = "An unexpected error occurred") =>
    errorResponse("INTERNAL_ERROR", message, 500),
  conflict: (message: string) =>
    errorResponse("CONFLICT", message, 409),
};

// Generate unique rubric code (6 alphanumeric characters)
export function generateRubricCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // Exclude confusing chars
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// Grade letter from percentage
export function getGradeLetter(percentage: number): string {
  if (percentage >= 90) return "A+";
  if (percentage >= 85) return "A";
  if (percentage >= 80) return "A-";
  if (percentage >= 75) return "B+";
  if (percentage >= 70) return "B";
  if (percentage >= 65) return "B-";
  if (percentage >= 60) return "C+";
  if (percentage >= 55) return "C";
  if (percentage >= 50) return "C-";
  if (percentage >= 45) return "D+";
  if (percentage >= 40) return "D";
  return "F";
}
