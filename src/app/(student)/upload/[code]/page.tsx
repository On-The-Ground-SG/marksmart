"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Upload, FileText, X, ChevronLeft, Loader2 } from "lucide-react";
import { submissionsApi, validateCode } from "@/lib/api-client";

interface RubricInfo {
  name: string;
  subject: string;
  code: string;
}

export default function UploadPage() {
  const router = useRouter();
  const params = useParams();
  const code = params.code as string;

  const [rubric, setRubric] = useState<RubricInfo | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [studentName, setStudentName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isValidating, setIsValidating] = useState(true);
  const [isDragOver, setIsDragOver] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    validateRubricCode();
  }, [code]);

  const validateRubricCode = async () => {
    setIsValidating(true);
    const response = await validateCode(code);
    if (response.success && response.data) {
      const data = response.data as { valid: boolean; rubric?: RubricInfo; reason?: string };
      if (data.valid && data.rubric) {
        setRubric(data.rubric);
      } else {
        setError(data.reason || "Invalid code");
        router.push("/submit");
      }
    } else {
      setError(response.error?.message || "Failed to validate code");
      router.push("/submit");
    }
    setIsValidating(false);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const droppedFile = e.dataTransfer.files[0];
    validateAndSetFile(droppedFile);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      validateAndSetFile(selectedFile);
    }
  };

  const validateAndSetFile = (file: File) => {
    setError("");

    // Check file type
    const validTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (!validTypes.includes(file.type)) {
      setError("Please upload a PDF or Word document (.docx)");
      return;
    }

    // Check file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10MB");
      return;
    }

    setFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setIsLoading(true);
    setError("");

    try {
      const response = await submissionsApi.create({
        code,
        file,
        studentIdentifier: studentName || undefined,
      });

      if (response.success && response.data) {
        const data = response.data as { submission: { id: string } };
        router.push(`/status/${data.submission.id}`);
      } else {
        setError(response.error?.message || "Upload failed. Please try again.");
      }
    } catch {
      setError("Upload failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  if (isValidating) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
      </div>
    );
  }

  if (!rubric) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">{error || "Invalid code"}</p>
        <Button asChild>
          <Link href="/submit">Try Again</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-6">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/submit" className="flex items-center gap-1">
            <ChevronLeft className="h-4 w-4" />
            Back
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload Essay</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Assignment Info */}
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <FileText className="h-4 w-4 text-slate-500" />
              <span className="font-medium text-slate-800">{rubric.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                {rubric.subject}
              </Badge>
              <span className="text-xs text-slate-500">Code:</span>
              <code className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-mono">
                {rubric.code}
              </code>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Student Name */}
            <div className="space-y-2">
              <Label htmlFor="studentName">Your Name / ID (optional)</Label>
              <Input
                id="studentName"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g., Marcus Wong or Student ID"
                disabled={isLoading}
              />
              <p className="text-xs text-slate-500">
                This helps your teacher identify your submission.
              </p>
            </div>

            {/* File Upload */}
            <div className="space-y-2">
              <Label>Essay File</Label>
              {!file ? (
                <div
                  onDrop={handleDrop}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragOver(true);
                  }}
                  onDragLeave={() => setIsDragOver(false)}
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    isDragOver
                      ? "border-blue-500 bg-blue-50"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <Upload className="h-8 w-8 text-slate-400 mx-auto mb-3" />
                  <p className="text-sm text-slate-600 mb-1">
                    Drag and drop your file here
                  </p>
                  <p className="text-xs text-slate-500 mb-3">or</p>
                  <label>
                    <input
                      type="file"
                      accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={handleFileSelect}
                      className="hidden"
                      disabled={isLoading}
                    />
                    <Button type="button" variant="outline" size="sm" asChild>
                      <span className="cursor-pointer">Browse files</span>
                    </Button>
                  </label>
                  <p className="text-xs text-slate-400 mt-3">
                    PDF or Word (.docx) • Max 10MB
                  </p>
                </div>
              ) : (
                <div className="border border-slate-200 rounded-lg p-4 flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded">
                    <FileText className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setFile(null)}
                    disabled={isLoading}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <Button
              type="submit"
              className="w-full"
              disabled={!file || isLoading}
            >
              {isLoading ? "Uploading..." : "Submit Essay"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
