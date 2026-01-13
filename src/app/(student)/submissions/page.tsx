"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FileText, Clock, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { dashboardApi } from "@/lib/api-client";

interface Submission {
  id: string;
  rubricName: string;
  rubricCode: string;
  subject: string;
  fileName: string;
  status: string;
  createdAt: string;
  gradeLetter: string | null;
}

const statusConfig: Record<
  string,
  { label: string; color: string; bgColor: string; icon: React.ElementType }
> = {
  PROCESSING: {
    label: "Processing",
    color: "text-amber-700",
    bgColor: "bg-amber-100",
    icon: Loader2,
  },
  AWAITING_REVIEW: {
    label: "With Teacher",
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

export default function StudentSubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    setIsLoading(true);
    const response = await dashboardApi.student();
    if (response.success && response.data) {
      const data = response.data as { submissions: Submission[] };
      setSubmissions(data.submissions);
    } else {
      setError(response.error?.message || "Failed to load submissions");
    }
    setIsLoading(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-SG", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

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
        <Button onClick={fetchSubmissions}>Try Again</Button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">My Submissions</h1>
        <Button asChild>
          <Link href="/submit">Submit New Essay</Link>
        </Button>
      </div>

      {submissions.length > 0 ? (
        <div className="space-y-3">
          {submissions.map((submission) => {
            const status = statusConfig[submission.status] || statusConfig.PROCESSING;
            const StatusIcon = status.icon;
            const hasFeedback = submission.status === "FEEDBACK_READY";

            return (
              <Card
                key={submission.id}
                className={hasFeedback ? "border-green-200" : ""}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                        <FileText className="h-5 w-5 text-slate-500" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">
                          {submission.rubricName}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary" className="text-xs">
                            {submission.subject}
                          </Badge>
                          <span className="text-xs text-slate-500">
                            {formatDate(submission.createdAt)}
                          </span>
                        </div>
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
                      {hasFeedback ? (
                        <Button asChild>
                          <Link href={`/feedback/${submission.id}`}>
                            View Feedback
                            {submission.gradeLetter && (
                              <Badge
                                variant="outline"
                                className="ml-2 bg-white"
                              >
                                {submission.gradeLetter}
                              </Badge>
                            )}
                          </Link>
                        </Button>
                      ) : (
                        <Button variant="outline" asChild>
                          <Link href={`/status/${submission.id}`}>
                            View Status
                          </Link>
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <FileText className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-800 mb-2">
              No submissions yet
            </h3>
            <p className="text-sm text-slate-500 mb-4">
              Enter your teacher&apos;s code to submit your first essay.
            </p>
            <Button asChild>
              <Link href="/submit">Submit Essay</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
