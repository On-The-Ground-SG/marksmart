import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, FileText, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-blue-600">MarkSmart</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Sign in</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-sm font-medium px-4 py-2 rounded-full mb-6">
          <Sparkles className="h-4 w-4" />
          AI-Powered Essay Feedback
        </div>
        <h1 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">
          Save 70% of your<br />marking time
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-8">
          MarkSmart uses AI to generate detailed, rubric-aligned feedback on student essays —
          while you stay in control.
        </p>
        <div className="flex gap-4 justify-center">
          <Button size="lg" asChild>
            <Link href="/register">Start Free Trial</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/login">Sign in</Link>
          </Button>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-4 py-24">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
          How it works
        </h2>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Create Rubric</h3>
            <p className="text-sm text-slate-600">
              Define your marking criteria and get a unique code
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-blue-600 font-bold">ABC</span>
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Share Code</h3>
            <p className="text-sm text-slate-600">
              Students enter the code to submit their essays
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">AI Feedback</h3>
            <p className="text-sm text-slate-600">
              AI generates detailed, multi-level feedback
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Review & Release</h3>
            <p className="text-sm text-slate-600">
              Review, edit if needed, and release to students
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
            Why teachers love MarkSmart
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl border border-slate-200">
              <Clock className="h-8 w-8 text-amber-500 mb-4" />
              <h3 className="font-semibold text-slate-900 mb-2">
                Save 70% Time
              </h3>
              <p className="text-sm text-slate-600">
                Review AI-generated feedback in 2-3 minutes instead of spending 15-20 minutes per essay.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200">
              <FileText className="h-8 w-8 text-blue-500 mb-4" />
              <h3 className="font-semibold text-slate-900 mb-2">
                Detailed Feedback
              </h3>
              <p className="text-sm text-slate-600">
                Multi-level analysis at sentence, paragraph, and overall level — not just a grade.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200">
              <CheckCircle className="h-8 w-8 text-green-500 mb-4" />
              <h3 className="font-semibold text-slate-900 mb-2">
                You Stay in Control
              </h3>
              <p className="text-sm text-slate-600">
                AI assists, you decide. Review and edit every piece of feedback before students see it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 py-24 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Ready to save hours every week?
        </h2>
        <p className="text-lg text-slate-600 mb-8">
          Join teachers who are marking smarter, not harder.
        </p>
        <Button size="lg" asChild>
          <Link href="/register">Get Started Free</Link>
        </Button>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-slate-500">
          <p>© 2026 MarkSmart. Built for teachers, by developers who understand.</p>
        </div>
      </footer>
    </div>
  );
}
