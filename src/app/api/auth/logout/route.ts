import { clearSession } from "@/lib/auth";
import { successResponse, errors } from "@/lib/api-utils";

export async function POST() {
  try {
    await clearSession();
    return successResponse({ message: "Logged out successfully" });
  } catch (error) {
    console.error("Logout error:", error);
    return errors.internal();
  }
}
