import Link from "next/link";
import { Plus, Clock, FileText, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Mock data - replace with actual data from database
const stats = {
  pendingReviews: 3,
  totalRubrics: 5,
  totalSubmissions: 47,
};

const recentRubrics = [
  {
    id: "1",
    name: "History SBQ Assessment",
    subject: "History",
    code: "HST2345",
    submissionCount: 12,
    pendingCount: 3,
  },
  {
    id: "2",
    name: "Literature Essay Q1",
    subject: "Literature",
    code: "LIT7891",
    submissionCount: 8,
    pendingCount: 0,
  },
  {
    id: "3",
    name: "Geography Case Study",
    subject: "Geography",
    code: "GEO4521",
    submissionCount: 0,
    pendingCount: 0,
  },
];

const recentActivity = [
  {
    id: "1",
    type: "submission",
    student: "Marcus Wong",
    rubricCode: "HST2345",
    time: "2 hours ago",
  },
  {
    id: "2",
    type: "submission",
    student: "John Tan",
    rubricCode: "HST2345",
    time: "3 hours ago",
  },
  {
    id: "3",
    type: "approved",
    student: "Sarah Lee",
    rubricCode: "LIT7891",
    time: "Yesterday",
  },
];

export default function DashboardPage() {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">
          Welcome back, Rachel!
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
        <Button variant="outline" asChild>
          <Link href="/rubrics?status=pending">View Pending Reviews</Link>
        </Button>
      </div>

      {/* Recent Rubrics */}
      <Card className="mb-6">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-lg font-semibold">Recent Rubrics</CardTitle>
          <Link
            href="/rubrics"
            className="text-blue-600 text-sm hover:underline"
          >
            View All →
          </Link>
        </CardHeader>
        <CardContent className="p-0">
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
                        All reviewed ✓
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
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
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
                      {activity.student} submitted to {activity.rubricCode}
                    </>
                  ) : (
                    <>{activity.student} — Feedback Released</>
                  )}
                </span>
                <span className="text-slate-400 text-xs ml-auto">
                  {activity.time}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
