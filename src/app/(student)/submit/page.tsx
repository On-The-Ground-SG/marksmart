"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";
import { validateCode } from "@/lib/api-client";

export default function SubmitPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const cleanCode = code.trim().toUpperCase();

    if (cleanCode.length !== 6) {
      setError("Please enter a 6-character code");
      setIsLoading(false);
      return;
    }

    try {
      const response = await validateCode(cleanCode);

      if (response.success && response.data) {
        const data = response.data as { valid: boolean; reason?: string };
        if (data.valid) {
          router.push(`/upload/${cleanCode}`);
        } else {
          setError(data.reason || "Code not found. Check with your teacher.");
        }
      } else {
        setError(response.error?.message || "Failed to validate code");
      }
    } catch {
      setError("Code not found. Check with your teacher.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <FileText className="h-6 w-6 text-blue-600" />
          </div>
          <CardTitle>Submit Your Essay</CardTitle>
          <CardDescription>
            Enter your teacher&apos;s assignment code to upload your work for feedback.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="HST2345"
                maxLength={6}
                className="text-center text-2xl font-mono tracking-widest h-14"
                disabled={isLoading}
              />
              <p className="text-xs text-center text-slate-500">
                6-character code from your teacher
              </p>
            </div>

            {error && (
              <p className="text-sm text-red-600 text-center">{error}</p>
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || code.length !== 6}
            >
              {isLoading ? "Checking..." : "Continue"}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-200">
            <p className="text-sm text-center text-slate-500">
              Already submitted?{" "}
              <Link href="/submissions" className="text-blue-600 hover:underline">
                View your feedback
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
