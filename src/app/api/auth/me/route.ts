import { getCurrentUser } from "@/lib/auth";
import { successResponse, errors } from "@/lib/api-utils";

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return errors.unauthorized();
    }

    return successResponse({ user });
  } catch (error) {
    console.error("Get current user error:", error);
    return errors.internal();
  }
}
