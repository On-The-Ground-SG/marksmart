"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/auth-context";

export default function RegisterPage() {
  const router = useRouter();
  const { user, register, isLoading: authLoading } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("teacher");

  // Redirect if already logged in
  useEffect(() => {
    if (!authLoading && user) {
      if (user.role === "TEACHER") {
        router.push("/dashboard");
      } else {
        router.push("/submit");
      }
    }
  }, [user, authLoading, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirmPassword") as string;

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      setIsLoading(false);
      return;
    }

    const role = activeTab === "teacher" ? "TEACHER" : "STUDENT";
    const result = await register(email, password, name, role);

    if (result.success) {
      // Auth context will set the user and redirect
      if (role === "TEACHER") {
        router.push("/dashboard");
      } else {
        router.push("/submit");
      }
    } else {
      setError(result.error || "Registration failed. Please try again.");
    }

    setIsLoading(false);
  };

  if (authLoading) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p className="text-slate-500">Loading...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="text-center">
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-blue-600">MarkSmart</h1>
        </div>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>Get started with AI-powered feedback</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="teacher">Teacher</TabsTrigger>
            <TabsTrigger value="student">Student</TabsTrigger>
          </TabsList>

          <TabsContent value="teacher">
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="teacher-name">Full Name</Label>
                  <Input
                    id="teacher-name"
                    name="name"
                    type="text"
                    placeholder="Rachel Tan"
                    required
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="teacher-email">School Email</Label>
                  <Input
                    id="teacher-email"
                    name="email"
                    type="email"
                    placeholder="teacher@school.edu"
                    required
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="teacher-password">Password</Label>
                  <Input
                    id="teacher-password"
                    name="password"
                    type="password"
                    placeholder="********"
                    required
                    disabled={isLoading}
                  />
                  <p className="text-xs text-slate-500">At least 8 characters</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="teacher-confirm">Confirm Password</Label>
                  <Input
                    id="teacher-confirm"
                    name="confirmPassword"
                    type="password"
                    placeholder="********"
                    required
                    disabled={isLoading}
                  />
                </div>
                {error && (
                  <p className="text-sm text-red-600">{error}</p>
                )}
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Creating account..." : "Sign up as Teacher"}
                </Button>
              </div>
            </form>
          </TabsContent>

          <TabsContent value="student">
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="student-name">Full Name</Label>
                  <Input
                    id="student-name"
                    name="name"
                    type="text"
                    placeholder="Marcus Wong"
                    required
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="student-email">School Email</Label>
                  <Input
                    id="student-email"
                    name="email"
                    type="email"
                    placeholder="student@school.edu"
                    required
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="student-password">Password</Label>
                  <Input
                    id="student-password"
                    name="password"
                    type="password"
                    placeholder="********"
                    required
                    disabled={isLoading}
                  />
                  <p className="text-xs text-slate-500">At least 8 characters</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="student-confirm">Confirm Password</Label>
                  <Input
                    id="student-confirm"
                    name="confirmPassword"
                    type="password"
                    placeholder="********"
                    required
                    disabled={isLoading}
                  />
                </div>
                {error && (
                  <p className="text-sm text-red-600">{error}</p>
                )}
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Creating account..." : "Sign up as Student"}
                </Button>
              </div>
            </form>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter>
        <div className="text-sm text-center text-slate-500 w-full">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            Sign in
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
