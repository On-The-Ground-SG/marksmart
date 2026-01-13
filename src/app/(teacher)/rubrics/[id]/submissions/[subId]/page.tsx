"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Check,
  Edit3,
  Save,
  X,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { submissionsApi, feedbackApi } from "@/lib/api-client";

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
  paragraphPreview?: string;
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
}

interface Submission {
  id: string;
  studentIdentifier: string | null;
  fileName: string;
  status: string;
  extractedText: string | null;
  createdAt: string;
  rubric: {
    id: string;
    name: string;
    code: string;
  };
  feedback: Feedback | null;
}

export default function ReviewFeedbackPage() {
  const params = useParams();
  const router = useRouter();
  const rubricId = params.id as string;
  const submissionId = params.subId as string;

  const [submission, setSubmission] = useState<Submission | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingField, setEditingField] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [showRegenerateDialog, setShowRegenerateDialog] = useState(false);
  const [showApproveDialog, setShowApproveDialog] = useState(false);
  const [siblingIds, setSiblingIds] = useState<string[]>([]);

  useEffect(() => {
    fetchSubmission();
  }, [submissionId]);

  const fetchSubmission = async () => {
    setIsLoading(true);

    const response = await submissionsApi.get(submissionId);
    if (response.success && response.data) {
      const data = response.data as { submission: Submission; siblingIds?: string[] };
      setSubmission(data.submission);
      setFeedback(data.submission.feedback);
      if (data.siblingIds) {
        setSiblingIds(data.siblingIds);
      }
    } else {
      setError(response.error?.message || "Failed to load submission");
    }

    setIsLoading(false);
  };

  // Navigation
  const currentIndex = siblingIds.indexOf(submissionId);
  const prevId = currentIndex > 0 ? siblingIds[currentIndex - 1] : null;
  const nextId =
    currentIndex < siblingIds.length - 1
      ? siblingIds[currentIndex + 1]
      : null;

  const startEditing = (field: string, value: string) => {
    setEditingField(field);
    setEditValue(value);
  };

  const saveEdit = async () => {
    if (!editingField || !feedback) return;

    // Update feedback based on field
    const updates: Partial<Feedback> = {};
    if (editingField === "overallSummary") {
      updates.overallSummary = editValue;
    }

    const response = await submissionsApi.updateFeedback(submissionId, updates);
    if (response.success && response.data) {
      setFeedback({ ...feedback, ...updates });
    }

    setEditingField(null);
    setEditValue("");
  };

  const cancelEdit = () => {
    setEditingField(null);
    setEditValue("");
  };

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    setShowRegenerateDialog(false);

    try {
      const response = await feedbackApi.regenerate(submissionId);
      if (response.success) {
        // Refresh the submission to get new feedback
        await fetchSubmission();
      } else {
        setError(response.error?.message || "Failed to regenerate feedback");
      }
    } catch (err) {
      console.error("Error regenerating:", err);
      setError("Failed to regenerate feedback");
    } finally {
      setIsRegenerating(false);
    }
  };

  const handleApprove = async () => {
    setIsApproving(true);
    setShowApproveDialog(false);

    try {
      const response = await feedbackApi.approve(submissionId);
      if (response.success) {
        // Navigate to next submission or back to list
        if (nextId) {
          router.push(`/rubrics/${rubricId}/submissions/${nextId}`);
        } else {
          router.push(`/rubrics/${rubricId}/submissions`);
        }
      } else {
        setError(response.error?.message || "Failed to approve feedback");
      }
    } catch (err) {
      console.error("Error approving:", err);
      setError("Failed to approve feedback");
    } finally {
      setIsApproving(false);
    }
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

  // If no feedback exists, show generate button
  if (!feedback) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600 mb-4">
          No feedback generated yet for this submission.
        </p>
        <Button onClick={() => setShowRegenerateDialog(true)}>
          Generate Feedback
        </Button>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/rubrics/${rubricId}/submissions`}>
              <ChevronLeft className="h-4 w-4 mr-1" />
              Back
            </Link>
          </Button>
          <div>
            <h1 className="text-xl font-bold text-slate-800">
              {submission.studentIdentifier || "Anonymous"}
            </h1>
            <p className="text-sm text-slate-500">
              {submission.rubric.code} • {submission.fileName}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => setShowRegenerateDialog(true)}
            disabled={isRegenerating}
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${isRegenerating ? "animate-spin" : ""}`}
            />
            Regenerate
          </Button>
          <Button onClick={() => setShowApproveDialog(true)} disabled={isApproving}>
            <Check className="h-4 w-4 mr-2" />
            Approve & Release
          </Button>
        </div>
      </div>

      {/* Main Content - Split View */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left: Original Essay */}
        <Card className="h-fit lg:sticky lg:top-4">
          <CardHeader>
            <CardTitle className="text-lg">Original Essay</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none">
              {submission.extractedText ? (
                submission.extractedText.split("\n\n").map((para, i) => (
                  <div key={i} className="mb-4">
                    <span className="text-xs text-slate-400 mr-2">¶{i + 1}</span>
                    <span className="text-slate-700">{para}</span>
                  </div>
                ))
              ) : (
                <p className="text-slate-500">No text extracted from submission.</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Right: AI Feedback */}
        <div className="space-y-4">
          {/* Overall Assessment */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Overall Assessment</CardTitle>
                <Badge
                  variant="outline"
                  className="text-lg font-bold px-3 py-1"
                >
                  {feedback.gradeLetter} ({feedback.gradePercentage}%)
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Summary - Editable */}
              <div className="relative group">
                {editingField === "overallSummary" ? (
                  <div className="space-y-2">
                    <Textarea
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      rows={4}
                    />
                    <div className="flex gap-2 justify-end">
                      <Button size="sm" variant="outline" onClick={cancelEdit}>
                        <X className="h-3 w-3 mr-1" />
                        Cancel
                      </Button>
                      <Button size="sm" onClick={saveEdit}>
                        <Save className="h-3 w-3 mr-1" />
                        Save
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div
                    className="cursor-pointer hover:bg-slate-50 p-2 -m-2 rounded"
                    onClick={() =>
                      startEditing("overallSummary", feedback.overallSummary)
                    }
                  >
                    <p className="text-slate-600">{feedback.overallSummary}</p>
                    <Edit3 className="h-3 w-3 text-slate-400 absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                )}
              </div>

              {/* Strengths & Improvements */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-3 bg-green-50 rounded-lg">
                  <h4 className="font-medium text-green-800 mb-2">
                    ✓ Strengths
                  </h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    {feedback.strengths.map((s, i) => (
                      <li key={i}>• {s}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-3 bg-amber-50 rounded-lg">
                  <h4 className="font-medium text-amber-800 mb-2">
                    ⚠ To Improve
                  </h4>
                  <ul className="text-sm text-amber-700 space-y-1">
                    {feedback.improvements.map((s, i) => (
                      <li key={i}>• {s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Criteria Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Criteria Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="multiple" defaultValue={["0", "1"]}>
                {feedback.criteriaScores.map((criterion, i) => (
                  <AccordionItem key={criterion.criterionId} value={i.toString()}>
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex items-center justify-between w-full pr-4">
                        <span>{criterion.criterionName}</span>
                        <div className="flex items-center gap-3">
                          <Progress
                            value={criterion.percentage}
                            className="w-24 h-2"
                          />
                          <span className="text-sm font-medium">
                            {criterion.score}/{criterion.maxScore}
                          </span>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-sm text-slate-600 pt-2">
                        {criterion.explanation}
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* Detailed Feedback */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Detailed Feedback</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="multiple" defaultValue={["0"]}>
                {feedback.detailedFeedback.map((para, i) => (
                  <AccordionItem key={i} value={i.toString()}>
                    <AccordionTrigger className="hover:no-underline">
                      <div className="text-left">
                        <span className="font-medium">
                          Paragraph {para.paragraphNumber}
                        </span>
                        {para.paragraphPreview && (
                          <span className="text-slate-500 ml-2 text-sm">
                            {para.paragraphPreview.slice(0, 40)}...
                          </span>
                        )}
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="pt-2 space-y-3">
                        <p className="text-sm text-slate-600">{para.feedback}</p>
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
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex justify-between mt-6 pt-6 border-t border-slate-200">
        {prevId ? (
          <Button variant="outline" asChild>
            <Link href={`/rubrics/${rubricId}/submissions/${prevId}`}>
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Link>
          </Button>
        ) : (
          <div />
        )}
        {nextId && (
          <Button variant="outline" asChild>
            <Link href={`/rubrics/${rubricId}/submissions/${nextId}`}>
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        )}
      </div>

      {/* Regenerate Dialog */}
      <Dialog open={showRegenerateDialog} onOpenChange={setShowRegenerateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Regenerate Feedback?</DialogTitle>
            <DialogDescription>
              This will generate new AI feedback for this submission. Any edits
              you&apos;ve made will be lost.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowRegenerateDialog(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleRegenerate}>Regenerate</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Approve Dialog */}
      <Dialog open={showApproveDialog} onOpenChange={setShowApproveDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve & Release Feedback</DialogTitle>
            <DialogDescription>
              This will release the feedback to{" "}
              {submission.studentIdentifier || "the student"}. They will be
              able to view their feedback immediately.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowApproveDialog(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleApprove}>
              <Check className="h-4 w-4 mr-2" />
              Approve & Release
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
