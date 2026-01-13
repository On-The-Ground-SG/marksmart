"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Clock, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Header } from "@/components/layout/header";
import { submissionsApi, rubricsApi } from "@/lib/api-client";

interface Submission {
  id: string;
  studentIdentifier: string | null;
  fileName: string;
  status: string;
  createdAt: string;
}

interface Rubric {
  id: string;
  name: string;
  code: string;
}

const statusConfig: Record<
  string,
  { label: string; color: string; icon: React.ElementType; bgColor: string }
> = {
  PROCESSING: {
    label: "Processing",
    color: "text-amber-700",
    bgColor: "bg-amber-100",
    icon: Loader2,
  },
  AWAITING_REVIEW: {
    label: "Awaiting Review",
    color: "text-blue-700",
    bgColor: "bg-blue-100",
    icon: Clock,
  },
  FEEDBACK_READY: {
    label: "Feedback Ready",
    color: "text-green-700",
    bgColor: "bg-green-100",
    icon: CheckCircle,
  },
  ERROR: {
    label: "Error",
    color: "text-red-700",
    bgColor: "bg-red-100",
    icon: AlertCircle,
  },
};

export function SubmissionsContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const rubricId = params.id as string;

  const statusFilter = searchParams.get("status") || "all";
  const [sortBy, setSortBy] = useState<string>("newest");
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [rubric, setRubric] = useState<Rubric | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, [rubricId]);

  const fetchData = async () => {
    setIsLoading(true);

    // Fetch both rubric info and submissions
    const [rubricRes, submissionsRes] = await Promise.all([
      rubricsApi.get(rubricId),
      submissionsApi.list({ rubricId }),
    ]);

    if (rubricRes.success && rubricRes.data) {
      const data = rubricRes.data as { rubric: Rubric };
      setRubric(data.rubric);
    }

    if (submissionsRes.success && submissionsRes.data) {
      const data = submissionsRes.data as { submissions: Submission[] };
      setSubmissions(data.submissions);
    } else {
      setError(submissionsRes.error?.message || "Failed to load submissions");
    }

    setIsLoading(false);
  };

  // Filter submissions
  let filteredSubmissions = submissions.filter((s) => {
    if (statusFilter === "pending") return s.status === "AWAITING_REVIEW";
    if (statusFilter === "completed") return s.status === "FEEDBACK_READY";
    if (statusFilter === "processing") return s.status === "PROCESSING";
    if (statusFilter === "error") return s.status === "ERROR";
    return true;
  });

  // Sort
  filteredSubmissions = [...filteredSubmissions].sort((a, b) => {
    if (sortBy === "oldest") {
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-SG", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const pendingCount = submissions.filter(
    (s) => s.status === "AWAITING_REVIEW"
  ).length;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">{error}</p>
        <Button onClick={fetchData}>Try Again</Button>
      </div>
    );
  }

  const firstPendingId = submissions.find((s) => s.status === "AWAITING_REVIEW")?.id;

  return (
    <div>
      <Header
        title="Submissions"
        backHref={`/rubrics/${rubricId}`}
        backLabel={rubric?.name || "Rubric"}
        actions={
          pendingCount > 0 && firstPendingId && (
            <Button asChild>
              <Link
                href={`/rubrics/${rubricId}/submissions/${firstPendingId}`}
              >
                Start Reviewing ({pendingCount})
              </Link>
            </Button>
          )
        }
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex gap-2 flex-wrap">
          {[
            { value: "all", label: "All" },
            { value: "pending", label: `Pending (${pendingCount})` },
            { value: "completed", label: "Completed" },
            { value: "processing", label: "Processing" },
          ].map((filter) => (
            <Button
              key={filter.value}
              variant={statusFilter === filter.value ? "default" : "outline"}
              size="sm"
              asChild
            >
              <Link
                href={`/rubrics/${rubricId}/submissions${
                  filter.value !== "all" ? `?status=${filter.value}` : ""
                }`}
              >
                {filter.label}
              </Link>
            </Button>
          ))}
        </div>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="oldest">Oldest First</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Submissions List */}
      {filteredSubmissions.length > 0 ? (
        <div className="space-y-3">
          {filteredSubmissions.map((submission, index) => {
            const status = statusConfig[submission.status] || statusConfig.PROCESSING;
            const StatusIcon = status.icon;
            const isReviewable = submission.status === "AWAITING_REVIEW";

            return (
              <Link
                key={submission.id}
                href={`/rubrics/${rubricId}/submissions/${submission.id}`}
              >
                <Card
                  className={`hover:shadow-md transition-shadow ${
                    isReviewable ? "border-blue-200 bg-blue-50/30" : ""
                  }`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-slate-600">
                            {submission.studentIdentifier?.charAt(0) || "#"}
                            {index + 1}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">
                            {submission.studentIdentifier || "Anonymous"}
                          </p>
                          <p className="text-xs text-slate-500">
                            {submission.fileName} •{" "}
                            {formatDate(submission.createdAt)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={`${status.bgColor} ${status.color}`}>
                          <StatusIcon
                            className={`h-3 w-3 mr-1 ${
                              submission.status === "PROCESSING"
                                ? "animate-spin"
                                : ""
                            }`}
                          />
                          {status.label}
                        </Badge>
                        {isReviewable && (
                          <Button size="sm">Review</Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-slate-500">
              No submissions found for this filter.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
