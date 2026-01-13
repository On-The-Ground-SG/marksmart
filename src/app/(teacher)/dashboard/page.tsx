"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Clock, FileText, Users, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/auth-context";
import { dashboardApi } from "@/lib/api-client";

interface DashboardData {
  stats: {
    pendingReviews: number;
    totalRubrics: number;
    totalSubmissions: number;
  };
  recentActivity: {
    type: string;
    submissionId: string;
    studentIdentifier: string | null;
    rubricCode: string;
    rubricName: string;
    timestamp: string;
  }[];
  recentRubrics: {
    id: string;
    name: string;
    code: string;
    subject: string;
    submissionCount: number;
    pendingCount: number;
  }[];
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
      return;
    }

    if (!authLoading && user?.role !== "TEACHER") {
      router.push("/submit");
      return;
    }

    if (user) {
      fetchDashboard();
    }
  }, [user, authLoading, router]);

  const fetchDashboard = async () => {
    setIsLoading(true);
    const response = await dashboardApi.teacher();
    if (response.success && response.data) {
      setData(response.data as DashboardData);
    } else {
      setError(response.error?.message || "Failed to load dashboard");
    }
    setIsLoading(false);
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffHours < 1) return "Just now";
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays === 1) return "Yesterday";
    return `${diffDays} days ago`;
  };

  if (authLoading || isLoading) {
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
        <Button onClick={fetchDashboard}>Try Again</Button>
      </div>
    );
  }

  if (!data) return null;

  const { stats, recentRubrics, recentActivity } = data;

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">
          Welcome back, {user?.name?.split(" ")[0]}!
        </h1>
        <p className="text-slate-500">
          Here&apos;s what&apos;s happening with your assignments.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <Link href="/rubrics?status=pending">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-amber-100 rounded-lg">
                  <Clock className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Pending Reviews
                  </p>
                  <p className="text-3xl font-bold text-amber-600">
                    {stats.pendingReviews}
                  </p>
                </div>
              </div>
            </CardContent>
          </Link>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <Link href="/rubrics">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Total Rubrics
                  </p>
                  <p className="text-3xl font-bold text-blue-600">
                    {stats.totalRubrics}
                  </p>
                </div>
              </div>
            </CardContent>
          </Link>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-slate-100 rounded-lg">
                <Users className="h-6 w-6 text-slate-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Submissions
                </p>
                <p className="text-3xl font-bold text-slate-700">
                  {stats.totalSubmissions}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-4 mb-8">
        <Button asChild>
          <Link href="/rubrics/new">
            <Plus className="h-4 w-4 mr-2" />
            Create New Rubric
          </Link>
        </Button>
        {stats.pendingReviews > 0 && (
          <Button variant="outline" asChild>
            <Link href="/rubrics?status=pending">View Pending Reviews</Link>
          </Button>
        )}
      </div>

      {/* Recent Rubrics */}
      <Card className="mb-6">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-lg font-semibold">Recent Rubrics</CardTitle>
          <Link
            href="/rubrics"
            className="text-blue-600 text-sm hover:underline"
          >
            View All
          </Link>
        </CardHeader>
        <CardContent className="p-0">
          {recentRubrics.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {recentRubrics.map((rubric) => (
                <Link
                  key={rubric.id}
                  href={`/rubrics/${rubric.id}`}
                  className="block p-4 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium text-slate-800">
                        {rubric.name}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="text-xs">
                          {rubric.subject}
                        </Badge>
                        <span className="text-xs text-slate-500">Code:</span>
                        <code className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-mono">
                          {rubric.code}
                        </code>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-slate-600">
                        {rubric.submissionCount} submissions
                      </div>
                      {rubric.pendingCount > 0 ? (
                        <div className="text-xs text-amber-600 font-medium">
                          {rubric.pendingCount} awaiting review
                        </div>
                      ) : rubric.submissionCount > 0 ? (
                        <div className="text-xs text-green-600 font-medium">
                          All reviewed
                        </div>
                      ) : (
                        <div className="text-xs text-slate-400">
                          No submissions yet
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-slate-500">
              <p>No rubrics yet. Create your first rubric to get started.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          {recentActivity.length > 0 ? (
            <div className="space-y-3">
              {recentActivity.map((activity) => (
                <div
                  key={activity.submissionId}
                  className="flex items-center gap-3 text-sm"
                >
                  <div
                    className={`w-2 h-2 rounded-full ${
                      activity.type === "submission"
                        ? "bg-amber-400"
                        : "bg-green-400"
                    }`}
                  />
                  <span className="text-slate-600">
                    {activity.type === "submission" ? (
                      <>
                        {activity.studentIdentifier || "Anonymous"} submitted to{" "}
                        {activity.rubricCode}
                      </>
                    ) : (
                      <>
                        {activity.studentIdentifier || "Anonymous"} — Feedback
                        Released
                      </>
                    )}
                  </span>
                  <span className="text-slate-400 text-xs ml-auto">
                    {formatTime(activity.timestamp)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-500 text-sm">No recent activity</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
