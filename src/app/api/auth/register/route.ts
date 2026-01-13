import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { hashPassword, setSession } from "@/lib/auth";
import { successResponse, errors } from "@/lib/api-utils";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, name, role } = body;

    // Validation
    if (!email || !password || !name || !role) {
      return errors.validation("Email, password, name, and role are required");
    }

    if (password.length < 8) {
      return errors.validation("Password must be at least 8 characters");
    }

    if (!["TEACHER", "STUDENT"].includes(role)) {
      return errors.validation("Role must be TEACHER or STUDENT");
    }

    // Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return errors.conflict("Email already registered");
    }

    // Hash password and create user
    const passwordHash = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        name,
        role,
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
      },
    });

    // Set session cookie
    await setSession({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    return successResponse({ user }, 201);
  } catch (error) {
    console.error("Register error:", error);
    return errors.internal();
  }
}
