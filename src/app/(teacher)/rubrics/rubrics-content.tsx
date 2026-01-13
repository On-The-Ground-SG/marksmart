"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Plus, Search, FileText, Copy, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { rubricsApi } from "@/lib/api-client";

interface Rubric {
  id: string;
  name: string;
  subject: string;
  code: string;
  description: string | null;
  isActive: boolean;
  createdAt: string;
  _count: { submissions: number };
  pendingCount: number;
}

const subjectLabels: Record<string, string> = {
  HISTORY: "History",
  LITERATURE: "Literature",
  GEOGRAPHY: "Geography",
  SOCIAL_STUDIES: "Social Studies",
  ENGLISH: "English",
};

export function RubricsContent() {
  const searchParams = useSearchParams();
  const statusFilter = searchParams.get("status");

  const [rubrics, setRubrics] = useState<Rubric[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("newest");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    fetchRubrics();
  }, []);

  const fetchRubrics = async () => {
    setIsLoading(true);
    const response = await rubricsApi.list();
    if (response.success && response.data) {
      setRubrics((response.data as { rubrics: Rubric[] }).rubrics);
    } else {
      setError(response.error?.message || "Failed to load rubrics");
    }
    setIsLoading(false);
  };

  // Filter and sort rubrics
  let filteredRubrics = rubrics.filter((rubric) => {
    // Search filter
    if (search && !rubric.name.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    // Subject filter
    if (subjectFilter !== "all" && rubric.subject !== subjectFilter) {
      return false;
    }
    // Status filter (from URL)
    if (statusFilter === "pending" && rubric.pendingCount === 0) {
      return false;
    }
    return true;
  });

  // Sort
  filteredRubrics = [...filteredRubrics].sort((a, b) => {
    switch (sortBy) {
      case "oldest":
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      case "name":
        return a.name.localeCompare(b.name);
      case "submissions":
        return b._count.submissions - a._count.submissions;
      default: // newest
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  const handleCopyCode = async (code: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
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
        <Button onClick={fetchRubrics}>Try Again</Button>
      </div>
    );
  }

  return (
    <div>
      <Header
        title="My Rubrics"
        backHref="/dashboard"
        backLabel="Dashboard"
        actions={
          <Button asChild>
            <Link href="/rubrics/new">
              <Plus className="h-4 w-4 mr-2" />
              Create Rubric
            </Link>
          </Button>
        }
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search rubrics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={subjectFilter} onValueChange={setSubjectFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="All Subjects" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Subjects</SelectItem>
            <SelectItem value="HISTORY">History</SelectItem>
            <SelectItem value="LITERATURE">Literature</SelectItem>
            <SelectItem value="GEOGRAPHY">Geography</SelectItem>
            <SelectItem value="SOCIAL_STUDIES">Social Studies</SelectItem>
            <SelectItem value="ENGLISH">English</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="oldest">Oldest First</SelectItem>
            <SelectItem value="name">Name A-Z</SelectItem>
            <SelectItem value="submissions">Most Submissions</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Status filter indicator */}
      {statusFilter === "pending" && (
        <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-center justify-between">
          <span className="text-sm text-amber-800">
            Showing rubrics with pending reviews
          </span>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/rubrics">Show All</Link>
          </Button>
        </div>
      )}

      {/* Rubric List */}
      {filteredRubrics.length > 0 ? (
        <div className="space-y-3">
          {filteredRubrics.map((rubric) => (
            <Link key={rubric.id} href={`/rubrics/${rubric.id}`}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <FileText className="h-4 w-4 text-slate-400 flex-shrink-0" />
                        <span className="font-medium text-slate-800 truncate">
                          {rubric.name}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <Badge variant="secondary" className="text-xs">
                          {subjectLabels[rubric.subject] || rubric.subject}
                        </Badge>
                        <span className="text-xs text-slate-500">Code:</span>
                        <code className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-mono">
                          {rubric.code}
                        </code>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 px-2 text-xs"
                          onClick={(e) => handleCopyCode(rubric.code, e)}
                        >
                          {copiedCode === rubric.code ? (
                            <>
                              <Check className="h-3 w-3 mr-1" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3 mr-1" />
                              Copy
                            </>
                          )}
                        </Button>
                      </div>
                      {rubric.description && (
                        <p className="text-xs text-slate-500 mt-2 line-clamp-1">
                          {rubric.description}
                        </p>
                      )}
                    </div>
                    <div className="text-right ml-4 flex-shrink-0">
                      <div className="text-sm text-slate-600">
                        {rubric._count.submissions} submissions
                      </div>
                      {rubric.pendingCount > 0 ? (
                        <div className="text-xs text-amber-600 font-medium">
                          {rubric.pendingCount} awaiting review
                        </div>
                      ) : rubric._count.submissions > 0 ? (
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
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <FileText className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-800 mb-2">
              {search || subjectFilter !== "all"
                ? "No rubrics found"
                : "No rubrics yet"}
            </h3>
            <p className="text-sm text-slate-500 mb-4">
              {search || subjectFilter !== "all"
                ? "Try adjusting your search or filters."
                : "Create your first rubric to start receiving student submissions."}
            </p>
            {!search && subjectFilter === "all" && (
              <Button asChild>
                <Link href="/rubrics/new">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Rubric
                </Link>
              </Button>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
