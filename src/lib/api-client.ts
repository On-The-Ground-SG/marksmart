// API Client for frontend data fetching

import type { ApiResponse } from "@/types/api";

const API_BASE = "/api";

// Generic fetch wrapper with error handling
async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API Error:", error);
    return {
      success: false,
      error: {
        code: "NETWORK_ERROR",
        message: "Failed to connect to server",
      },
    };
  }
}

// Auth API
export const authApi = {
  register: (data: {
    email: string;
    password: string;
    name: string;
    role: "TEACHER" | "STUDENT";
  }) =>
    fetchApi("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  login: (data: { email: string; password: string }) =>
    fetchApi("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  logout: () =>
    fetchApi("/auth/logout", {
      method: "POST",
    }),

  me: () => fetchApi("/auth/me"),
};

// Rubrics API
export const rubricsApi = {
  list: (params?: { subject?: string; search?: string; sort?: string; order?: string }) => {
    const searchParams = new URLSearchParams();
    if (params?.subject) searchParams.set("subject", params.subject);
    if (params?.search) searchParams.set("search", params.search);
    if (params?.sort) searchParams.set("sort", params.sort);
    if (params?.order) searchParams.set("order", params.order);
    const query = searchParams.toString();
    return fetchApi(`/rubrics${query ? `?${query}` : ""}`);
  },

  get: (id: string) => fetchApi(`/rubrics/${id}`),

  create: (data: {
    name: string;
    subject: string;
    description?: string;
    customInstructions?: string;
    criteria: { name: string; description?: string; weight: number }[];
  }) =>
    fetchApi("/rubrics", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (
    id: string,
    data: {
      name?: string;
      description?: string;
      customInstructions?: string;
      isActive?: boolean;
    }
  ) =>
    fetchApi(`/rubrics/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    fetchApi(`/rubrics/${id}`, {
      method: "DELETE",
    }),
};

// Submissions API
export const submissionsApi = {
  list: (params?: { rubricId?: string; status?: string }) => {
    const searchParams = new URLSearchParams();
    if (params?.rubricId) searchParams.set("rubricId", params.rubricId);
    if (params?.status) searchParams.set("status", params.status);
    const query = searchParams.toString();
    return fetchApi(`/submissions${query ? `?${query}` : ""}`);
  },

  get: (id: string) => fetchApi(`/submissions/${id}`),

  create: async (data: { code: string; file: File; studentIdentifier?: string }) => {
    const formData = new FormData();
    formData.append("code", data.code);
    formData.append("file", data.file);
    if (data.studentIdentifier) {
      formData.append("studentIdentifier", data.studentIdentifier);
    }

    try {
      const response = await fetch(`${API_BASE}/submissions`, {
        method: "POST",
        body: formData,
      });
      return await response.json();
    } catch (error) {
      console.error("API Error:", error);
      return {
        success: false,
        error: {
          code: "NETWORK_ERROR",
          message: "Failed to connect to server",
        },
      };
    }
  },

  getFeedback: (id: string) => fetchApi(`/submissions/${id}/feedback`),

  updateFeedback: (
    id: string,
    data: {
      gradeLetter?: string;
      gradePercentage?: number;
      overallSummary?: string;
      strengths?: string[];
      improvements?: string[];
    }
  ) =>
    fetchApi(`/submissions/${id}/feedback`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
};

// Feedback API
export const feedbackApi = {
  approve: (submissionId: string) =>
    fetchApi("/feedback/approve", {
      method: "POST",
      body: JSON.stringify({ submissionId }),
    }),

  regenerate: (submissionId: string) =>
    fetchApi("/feedback/regenerate", {
      method: "POST",
      body: JSON.stringify({ submissionId }),
    }),

  generate: (submissionId: string) =>
    fetchApi("/feedback/generate", {
      method: "POST",
      body: JSON.stringify({ submissionId }),
    }),
};

// Dashboard API
export const dashboardApi = {
  teacher: () => fetchApi("/dashboard/teacher"),
  student: () => fetchApi("/dashboard/student"),
};

// Code Validation API
export const validateCode = (code: string) =>
  fetchApi("/validate-code", {
    method: "POST",
    body: JSON.stringify({ code }),
  });
