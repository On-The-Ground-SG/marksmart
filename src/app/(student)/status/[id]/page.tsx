"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ChevronLeft, FileText, Clock, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { submissionsApi } from "@/lib/api-client";

interface Submission {
  id: string;
  rubricName: string;
  rubricCode: string;
  subject: string;
  fileName: string;
  status: string;
  createdAt: string;
}

const statusSteps = [
  { key: "submitted", label: "Submitted", description: "Your essay has been received" },
  { key: "processing", label: "Processing", description: "AI is analyzing your essay" },
  { key: "review", label: "Teacher Review", description: "Your teacher is reviewing the feedback" },
  { key: "ready", label: "Feedback Ready", description: "You can view your feedback" },
];

export default function SubmissionStatusPage() {
  const params = useParams();
  const router = useRouter();
  const submissionId = params.id as string;

  const [submission, setSubmission] = useState<Submission | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    fetchSubmission();
  }, [submissionId]);

  // Simulate progress for processing state
  useEffect(() => {
    if (submission?.status === "PROCESSING") {
      const interval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 5, 95));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [submission?.status]);

  // Poll for status updates
  useEffect(() => {
    if (submission && submission.status !== "FEEDBACK_READY") {
      const interval = setInterval(() => {
        fetchSubmission();
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [submission?.status, submissionId]);

  // Redirect to feedback if ready
  useEffect(() => {
    if (submission?.status === "FEEDBACK_READY") {
      setTimeout(() => {
        router.push(`/feedback/${submissionId}`);
      }, 2000);
    }
  }, [submission?.status, submissionId, router]);

  const fetchSubmission = async () => {
    const response = await submissionsApi.get(submissionId);
    if (response.success && response.data) {
      const data = response.data as { submission: Submission };
      setSubmission(data.submission);
    } else {
      setError(response.error?.message || "Failed to load submission");
    }
    setIsLoading(false);
  };

  // Get current step based on status
  const getCurrentStep = () => {
    if (!submission) return 0;
    switch (submission.status) {
      case "PROCESSING":
        return 1;
      case "AWAITING_REVIEW":
        return 2;
      case "FEEDBACK_READY":
        return 3;
      default:
        return 0;
    }
  };

  const currentStep = getCurrentStep();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-SG", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
      </div>
    );
  }

  if (error || !submission) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">{error || "Submission not found"}</p>
        <Button onClick={fetchSubmission}>Try Again</Button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-6">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/submissions">
            <ChevronLeft className="h-4 w-4 mr-1" />
            My Submissions
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="p-6">
          {/* Submission Info */}
          <div className="flex items-center gap-4 pb-6 border-b border-slate-200">
            <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
              <FileText className="h-6 w-6 text-slate-500" />
            </div>
            <div>
              <h1 className="font-semibold text-slate-800">
                {submission.rubricName}
              </h1>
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

          {/* Status Timeline */}
          <div className="py-6">
            <h2 className="text-sm font-medium text-slate-800 mb-4">
              Submission Status
            </h2>
            <div className="space-y-4">
              {statusSteps.map((step, index) => {
                const isCompleted = index < currentStep;
                const isCurrent = index === currentStep;
                const isPending = index > currentStep;

                return (
                  <div key={step.key} className="flex items-start gap-3">
                    {/* Icon */}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        isCompleted
                          ? "bg-green-100"
                          : isCurrent
                          ? "bg-blue-100"
                          : "bg-slate-100"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : isCurrent ? (
                        step.key === "processing" ? (
                          <Loader2 className="h-4 w-4 text-blue-600 animate-spin" />
                        ) : (
                          <Clock className="h-4 w-4 text-blue-600" />
                        )
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-slate-300" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pb-4">
                      <p
                        className={`font-medium ${
                          isCompleted
                            ? "text-green-700"
                            : isCurrent
                            ? "text-blue-700"
                            : "text-slate-400"
                        }`}
                      >
                        {step.label}
                      </p>
                      <p className="text-sm text-slate-500">{step.description}</p>

                      {/* Progress bar for processing */}
                      {isCurrent && step.key === "processing" && (
                        <div className="mt-3">
                          <Progress value={progress} className="h-2" />
                          <p className="text-xs text-slate-500 mt-1">
                            Analyzing your essay...
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Feedback Ready State */}
          {submission.status === "FEEDBACK_READY" && (
            <div className="pt-4 border-t border-slate-200">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <p className="text-green-700 font-medium mb-3">
                  Your feedback is ready!
                </p>
                <Button asChild className="w-full">
                  <Link href={`/feedback/${submissionId}`}>View Feedback</Link>
                </Button>
              </div>
            </div>
          )}

          {/* Info */}
          {submission.status !== "FEEDBACK_READY" && (
            <div className="pt-4 border-t border-slate-200">
              <p className="text-sm text-slate-500 text-center">
                We&apos;ll notify you when your feedback is ready. This usually takes
                1-3 days depending on your teacher&apos;s schedule.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
