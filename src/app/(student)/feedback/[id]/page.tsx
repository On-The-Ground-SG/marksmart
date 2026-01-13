"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeft, Download, ChevronDown, ChevronUp, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { submissionsApi } from "@/lib/api-client";

interface CriteriaScore {
  criterionId: string;
  criterionName: string;
  score: number;
  maxScore: number;
  percentage: number;
  explanation: string;
}

interface ParagraphFeedback {
  paragraphNumber: number;
  feedback: string;
  suggestions: string[];
}

interface Feedback {
  id: string;
  gradeLetter: string;
  gradePercentage: number;
  overallSummary: string;
  strengths: string[];
  improvements: string[];
  criteriaScores: CriteriaScore[];
  detailedFeedback: ParagraphFeedback[];
  approvedAt: string | null;
}

interface Submission {
  id: string;
  studentIdentifier: string | null;
  fileName: string;
  createdAt: string;
  rubric: {
    name: string;
    subject: string;
    code: string;
  };
  feedback: Feedback | null;
}

export default function FeedbackReportPage() {
  const params = useParams();
  const feedbackId = params.id as string;

  const [submission, setSubmission] = useState<Submission | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [showDetailedFeedback, setShowDetailedFeedback] = useState(false);

  useEffect(() => {
    fetchFeedback();
  }, [feedbackId]);

  const fetchFeedback = async () => {
    setIsLoading(true);
    const response = await submissionsApi.getFeedback(feedbackId);
    if (response.success && response.data) {
      const data = response.data as { submission: Submission };
      setSubmission(data.submission);
    } else {
      setError(response.error?.message || "Failed to load feedback");
    }
    setIsLoading(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-SG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getGradeColor = (percentage: number) => {
    if (percentage >= 80) return "text-green-600 bg-green-50 border-green-200";
    if (percentage >= 60) return "text-blue-600 bg-blue-50 border-blue-200";
    if (percentage >= 50) return "text-amber-600 bg-amber-50 border-amber-200";
    return "text-red-600 bg-red-50 border-red-200";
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
        <p className="text-red-600 mb-4">{error || "Feedback not found"}</p>
        <Button onClick={fetchFeedback}>Try Again</Button>
      </div>
    );
  }

  const feedback = submission.feedback;
  if (!feedback) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600 mb-4">Feedback not yet available.</p>
        <Button asChild>
          <Link href={`/status/${feedbackId}`}>View Status</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/submissions">
              <ChevronLeft className="h-4 w-4 mr-1" />
              Back
            </Link>
          </Button>
        </div>
        <Button variant="outline" disabled>
          <Download className="h-4 w-4 mr-2" />
          Download PDF
        </Button>
      </div>

      {/* Assignment Info */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-slate-800">
                {submission.rubric.name}
              </h1>
              <p className="text-sm text-slate-500">
                <Badge variant="secondary" className="mr-2">
                  {submission.rubric.subject}
                </Badge>
                Submitted {formatDate(submission.createdAt)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Overall Assessment */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex items-start gap-6">
            {/* Grade Badge */}
            <div
              className={`flex-shrink-0 w-24 h-24 rounded-xl border-2 flex flex-col items-center justify-center ${getGradeColor(
                feedback.gradePercentage
              )}`}
            >
              <span className="text-3xl font-bold">{feedback.gradeLetter}</span>
              <span className="text-sm">({feedback.gradePercentage}%)</span>
            </div>

            {/* Summary */}
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-slate-800 mb-2">
                Overall Assessment
              </h2>
              <p className="text-slate-600">{feedback.overallSummary}</p>
            </div>
          </div>

          {/* Strengths & Improvements */}
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h3 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
                <span className="text-green-600">✓</span> Key Strengths
              </h3>
              <ul className="space-y-2">
                {feedback.strengths.map((strength, i) => (
                  <li key={i} className="text-sm text-green-700 flex gap-2">
                    <span>•</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
              <h3 className="font-semibold text-amber-800 mb-3 flex items-center gap-2">
                <span className="text-amber-600">⚠</span> Areas to Improve
              </h3>
              <ul className="space-y-2">
                {feedback.improvements.map((improvement, i) => (
                  <li key={i} className="text-sm text-amber-700 flex gap-2">
                    <span>•</span>
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Rubric Breakdown */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Rubric Breakdown</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {feedback.criteriaScores.map((criterion, i) => (
            <div key={i} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-800">
                  {criterion.criterionName}
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-slate-600">
                    {criterion.score}/{criterion.maxScore}
                  </span>
                  <span className="text-sm font-medium text-slate-800">
                    {criterion.percentage}%
                  </span>
                </div>
              </div>
              <Progress value={criterion.percentage} className="h-2" />
              <p className="text-sm text-slate-600">{criterion.explanation}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Detailed Feedback (Collapsible) */}
      <Card className="mb-6">
        <CardHeader
          className="cursor-pointer"
          onClick={() => setShowDetailedFeedback(!showDetailedFeedback)}
        >
          <div className="flex items-center justify-between">
            <CardTitle>Detailed Feedback</CardTitle>
            {showDetailedFeedback ? (
              <ChevronUp className="h-5 w-5 text-slate-400" />
            ) : (
              <ChevronDown className="h-5 w-5 text-slate-400" />
            )}
          </div>
        </CardHeader>
        {showDetailedFeedback && (
          <CardContent className="space-y-4">
            {feedback.detailedFeedback.map((para, i) => (
              <div
                key={i}
                className="p-4 border border-slate-200 rounded-lg"
              >
                <h4 className="font-medium text-slate-800 mb-2">
                  Paragraph {para.paragraphNumber}
                </h4>
                <p className="text-sm text-slate-600 mb-3">{para.feedback}</p>
                {para.suggestions.length > 0 && (
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-xs font-medium text-blue-800 mb-1">
                      Suggestions:
                    </p>
                    <ul className="text-sm text-blue-700 space-y-1">
                      {para.suggestions.map((s, j) => (
                        <li key={j}>• {s}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        )}
      </Card>

      {/* Footer */}
      <div className="text-center text-sm text-slate-500 py-6">
        <p>
          Feedback generated by AI and reviewed by your teacher
          {feedback.approvedAt && ` on ${formatDate(feedback.approvedAt)}`}.
        </p>
        <p className="mt-1">
          Have questions?{" "}
          <span className="text-blue-600">Ask your teacher</span> for
          clarification.
        </p>
      </div>
    </div>
  );
}
