"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Copy,
  Check,
  Edit,
  Trash2,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Header } from "@/components/layout/header";
import { rubricsApi } from "@/lib/api-client";

interface Criterion {
  id: string;
  name: string;
  description: string | null;
  weight: number;
}

interface Submission {
  id: string;
  studentIdentifier: string | null;
  status: string;
  createdAt: string;
}

interface Rubric {
  id: string;
  name: string;
  subject: string;
  code: string;
  description: string | null;
  customInstructions: string | null;
  isActive: boolean;
  createdAt: string;
  criteria: Criterion[];
  submissions: Submission[];
}

const subjectLabels: Record<string, string> = {
  HISTORY: "History",
  LITERATURE: "Literature",
  GEOGRAPHY: "Geography",
  SOCIAL_STUDIES: "Social Studies",
  ENGLISH: "English",
};

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  PROCESSING: { label: "Processing", color: "bg-amber-100 text-amber-800", icon: Clock },
  AWAITING_REVIEW: { label: "Awaiting Review", color: "bg-blue-100 text-blue-800", icon: Clock },
  FEEDBACK_READY: { label: "Feedback Ready", color: "bg-green-100 text-green-800", icon: CheckCircle },
  ERROR: { label: "Error", color: "bg-red-100 text-red-800", icon: AlertCircle },
};

export default function RubricDetailPage() {
  const params = useParams();
  const router = useRouter();
  const rubricId = params.id as string;

  const [rubric, setRubric] = useState<Rubric | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [codeCopied, setCodeCopied] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchRubric();
  }, [rubricId]);

  const fetchRubric = async () => {
    setIsLoading(true);
    const response = await rubricsApi.get(rubricId);
    if (response.success && response.data) {
      setRubric((response.data as { rubric: Rubric }).rubric);
    } else {
      setError(response.error?.message || "Failed to load rubric");
    }
    setIsLoading(false);
  };

  const handleCopyCode = async () => {
    if (!rubric) return;
    await navigator.clipboard.writeText(rubric.code);
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2000);
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const response = await rubricsApi.delete(rubricId);
      if (response.success) {
        router.push("/rubrics");
      } else {
        setError(response.error?.message || "Failed to delete rubric");
      }
    } catch (err) {
      console.error("Error deleting rubric:", err);
      setError("Failed to delete rubric");
    } finally {
      setIsDeleting(false);
      setShowDeleteDialog(false);
    }
  };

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

  if (error || !rubric) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">{error || "Rubric not found"}</p>
        <Button onClick={fetchRubric}>Try Again</Button>
      </div>
    );
  }

  const pendingCount = rubric.submissions.filter(
    (s) => s.status === "AWAITING_REVIEW"
  ).length;

  return (
    <div>
      <Header
        title={rubric.name}
        backHref="/rubrics"
        backLabel="Rubrics"
        actions={
          <div className="flex gap-2">
            {rubric.submissions.length === 0 && (
              <Button variant="outline" asChild>
                <Link href={`/rubrics/${rubricId}/edit`}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Link>
              </Button>
            )}
            <Button
              variant="outline"
              className="text-red-600 hover:text-red-700"
              onClick={() => setShowDeleteDialog(true)}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </div>
        }
      />

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Code Card */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500 mb-1">Assignment Code</p>
                  <code className="text-2xl font-mono font-bold text-blue-600">
                    {rubric.code}
                  </code>
                </div>
                <Button variant="outline" onClick={handleCopyCode}>
                  {codeCopied ? (
                    <>
                      <Check className="h-4 w-4 mr-2" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-2" />
                      Copy Code
                    </>
                  )}
                </Button>
              </div>
              <p className="text-sm text-slate-500 mt-3">
                Share this code with students so they can submit their essays.
              </p>
            </CardContent>
          </Card>

          {/* Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">
                  {subjectLabels[rubric.subject] || rubric.subject}
                </Badge>
                <span className="text-sm text-slate-500">
                  Created {formatDate(rubric.createdAt)}
                </span>
              </div>
              {rubric.description && (
                <div>
                  <h4 className="text-sm font-medium text-slate-700 mb-1">
                    Description
                  </h4>
                  <p className="text-sm text-slate-600">{rubric.description}</p>
                </div>
              )}
              {rubric.customInstructions && (
                <div>
                  <h4 className="text-sm font-medium text-slate-700 mb-1">
                    Custom Instructions for AI
                  </h4>
                  <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">
                    {rubric.customInstructions}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Criteria */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Marking Criteria</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rubric.criteria.map((criterion) => (
                  <div
                    key={criterion.id}
                    className="p-4 border border-slate-200 rounded-lg"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-slate-800">
                        {criterion.name}
                      </h4>
                      <Badge variant="outline">{criterion.weight}%</Badge>
                    </div>
                    {criterion.description && (
                      <p className="text-sm text-slate-600">
                        {criterion.description}
                      </p>
                    )}
                    <Progress value={criterion.weight} className="h-1 mt-3" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - Submissions */}
        <div className="space-y-6">
          {/* Stats */}
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-slate-50 rounded-lg">
                  <div className="text-2xl font-bold text-slate-800">
                    {rubric.submissions.length}
                  </div>
                  <div className="text-xs text-slate-500">Total</div>
                </div>
                <div className="text-center p-3 bg-amber-50 rounded-lg">
                  <div className="text-2xl font-bold text-amber-600">
                    {pendingCount}
                  </div>
                  <div className="text-xs text-amber-700">Pending</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Submissions */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg">Submissions</CardTitle>
              {rubric.submissions.length > 0 && (
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/rubrics/${rubricId}/submissions`}>View All</Link>
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {rubric.submissions.length > 0 ? (
                <div className="space-y-2">
                  {rubric.submissions.slice(0, 5).map((submission) => {
                    const status = statusConfig[submission.status] || statusConfig.PROCESSING;
                    const StatusIcon = status.icon;
                    return (
                      <Link
                        key={submission.id}
                        href={`/rubrics/${rubricId}/submissions/${submission.id}`}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-slate-600">
                              {submission.studentIdentifier?.charAt(0) || "?"}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-800">
                              {submission.studentIdentifier || "Anonymous"}
                            </p>
                            <p className="text-xs text-slate-500">
                              {formatDate(submission.createdAt)}
                            </p>
                          </div>
                        </div>
                        <Badge className={status.color} variant="secondary">
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {status.label}
                        </Badge>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-6">
                  <FileText className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm text-slate-500">No submissions yet</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Share the code with students
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          {pendingCount > 0 && (
            <Button className="w-full" asChild>
              <Link href={`/rubrics/${rubricId}/submissions?status=pending`}>
                Review {pendingCount} Pending
              </Link>
            </Button>
          )}
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Rubric</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete &quot;{rubric.name}&quot;? This
              will also delete all {rubric.submissions.length} submissions and
              feedback. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowDeleteDialog(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete Rubric"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
