"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, Plus, Trash2, Copy, Check } from "lucide-react";
import { rubricsApi } from "@/lib/api-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Criterion {
  id: string;
  name: string;
  description: string;
  weight: number;
}

const subjects = [
  { value: "HISTORY", label: "History" },
  { value: "LITERATURE", label: "Literature" },
  { value: "GEOGRAPHY", label: "Geography" },
  { value: "SOCIAL_STUDIES", label: "Social Studies" },
  { value: "ENGLISH", label: "English" },
];

export default function CreateRubricPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [generatedCode, setGeneratedCode] = useState("");
  const [codeCopied, setCodeCopied] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [criteria, setCriteria] = useState<Criterion[]>([
    { id: "1", name: "", description: "", weight: 25 },
    { id: "2", name: "", description: "", weight: 25 },
    { id: "3", name: "", description: "", weight: 25 },
    { id: "4", name: "", description: "", weight: 25 },
  ]);
  const [customInstructions, setCustomInstructions] = useState("");

  // Validation
  const [errors, setErrors] = useState<Record<string, string>>({});

  const totalWeight = criteria.reduce((sum, c) => sum + (c.weight || 0), 0);

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "Rubric name is required";
    if (name.length < 3) newErrors.name = "Name must be at least 3 characters";
    if (!subject) newErrors.subject = "Please select a subject";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    const validCriteria = criteria.filter((c) => c.name.trim());
    if (validCriteria.length === 0) {
      newErrors.criteria = "Add at least one criterion";
    }
    if (totalWeight !== 100) {
      newErrors.weight = `Weightings must total 100% (currently ${totalWeight}%)`;
    }
    criteria.forEach((c, i) => {
      if (c.name.trim() && c.weight <= 0) {
        newErrors[`criterion-${i}`] = "Weight must be greater than 0";
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleBack = () => {
    setErrors({});
    setStep(step - 1);
  };

  const addCriterion = () => {
    if (criteria.length >= 10) return;
    setCriteria([
      ...criteria,
      { id: Date.now().toString(), name: "", description: "", weight: 0 },
    ]);
  };

  const removeCriterion = (id: string) => {
    if (criteria.length <= 1) return;
    setCriteria(criteria.filter((c) => c.id !== id));
  };

  const updateCriterion = (
    id: string,
    field: keyof Criterion,
    value: string | number
  ) => {
    setCriteria(
      criteria.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      // Filter out empty criteria
      const validCriteria = criteria.filter((c) => c.name.trim());

      const response = await rubricsApi.create({
        name,
        subject,
        description: description || undefined,
        customInstructions: customInstructions || undefined,
        criteria: validCriteria.map((c) => ({
          name: c.name,
          description: c.description || undefined,
          weight: c.weight,
        })),
      });

      if (response.success && response.data) {
        const rubric = (response.data as { rubric: { code: string } }).rubric;
        setGeneratedCode(rubric.code);
        setShowSuccess(true);
      } else {
        setErrors({ submit: response.error?.message || "Failed to create rubric" });
      }
    } catch (error) {
      console.error("Error creating rubric:", error);
      setErrors({ submit: "Failed to create rubric. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyCode = async () => {
    await navigator.clipboard.writeText(generatedCode);
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/rubrics" className="flex items-center gap-1">
            <ChevronLeft className="h-4 w-4" />
            Back to Rubrics
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create New Rubric</CardTitle>
          {/* Stepper */}
          <div className="flex items-center gap-2 mt-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    s < step
                      ? "bg-blue-600 text-white"
                      : s === step
                      ? "bg-blue-600 text-white"
                      : "bg-slate-200 text-slate-500"
                  }`}
                >
                  {s < step ? "✓" : s}
                </div>
                {s < 3 && (
                  <div
                    className={`w-12 h-1 mx-2 ${
                      s < step ? "bg-blue-600" : "bg-slate-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-500 mt-2">
            Step {step}:{" "}
            {step === 1
              ? "Basic Info"
              : step === 2
              ? "Marking Criteria"
              : "Custom Instructions"}
          </p>
        </CardHeader>

        <CardContent>
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">
                  Rubric Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., History SBQ Assessment"
                  className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && (
                  <p className="text-sm text-red-500">{errors.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">
                  Subject <span className="text-red-500">*</span>
                </Label>
                <Select value={subject} onValueChange={setSubject}>
                  <SelectTrigger
                    className={errors.subject ? "border-red-500" : ""}
                  >
                    <SelectValue placeholder="Select subject..." />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((s) => (
                      <SelectItem key={s.value} value={s.value}>
                        {s.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.subject && (
                  <p className="text-sm text-red-500">{errors.subject}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description (optional)</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the assignment..."
                  rows={3}
                />
                <p className="text-xs text-slate-500">
                  {description.length}/500 characters
                </p>
              </div>
            </div>
          )}

          {/* Step 2: Criteria */}
          {step === 2 && (
            <div className="space-y-4">
              <p className="text-sm text-slate-600">
                Add the criteria you&apos;ll use to assess student work.
                Weightings must total 100%.
              </p>

              {errors.criteria && (
                <p className="text-sm text-red-500">{errors.criteria}</p>
              )}

              <div className="space-y-4">
                {criteria.map((criterion, index) => (
                  <div
                    key={criterion.id}
                    className="p-4 border border-slate-200 rounded-lg space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-slate-700">
                        Criterion {index + 1}
                      </span>
                      {criteria.length > 1 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeCriterion(criterion.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>

                    <div className="grid grid-cols-4 gap-3">
                      <div className="col-span-3">
                        <Input
                          value={criterion.name}
                          onChange={(e) =>
                            updateCriterion(criterion.id, "name", e.target.value)
                          }
                          placeholder="e.g., Source Analysis"
                        />
                      </div>
                      <div>
                        <div className="flex items-center">
                          <Input
                            type="number"
                            value={criterion.weight || ""}
                            onChange={(e) =>
                              updateCriterion(
                                criterion.id,
                                "weight",
                                parseInt(e.target.value) || 0
                              )
                            }
                            min={0}
                            max={100}
                            className="text-center"
                          />
                          <span className="ml-1 text-slate-500">%</span>
                        </div>
                      </div>
                    </div>

                    <Textarea
                      value={criterion.description}
                      onChange={(e) =>
                        updateCriterion(
                          criterion.id,
                          "description",
                          e.target.value
                        )
                      }
                      placeholder="What does this criterion assess?"
                      rows={2}
                    />
                  </div>
                ))}
              </div>

              {criteria.length < 10 && (
                <Button
                  variant="outline"
                  onClick={addCriterion}
                  className="w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Another Criterion
                </Button>
              )}

              <div
                className={`p-3 rounded-lg ${
                  totalWeight === 100
                    ? "bg-green-50 border border-green-200"
                    : "bg-amber-50 border border-amber-200"
                }`}
              >
                <p
                  className={`text-sm font-medium ${
                    totalWeight === 100 ? "text-green-700" : "text-amber-700"
                  }`}
                >
                  Total: {totalWeight}% / 100%
                  {totalWeight !== 100 && (
                    <span className="font-normal ml-2">
                      {totalWeight < 100
                        ? `Add ${100 - totalWeight}% more`
                        : `Remove ${totalWeight - 100}%`}
                    </span>
                  )}
                </p>
              </div>

              {errors.weight && (
                <p className="text-sm text-red-500">{errors.weight}</p>
              )}
            </div>
          )}

          {/* Step 3: Custom Instructions */}
          {step === 3 && (
            <div className="space-y-4">
              <p className="text-sm text-slate-600">
                Add any special instructions for the AI when marking. This is
                optional but recommended.
              </p>

              <div className="space-y-2">
                <Label htmlFor="instructions">Custom Instructions</Label>
                <Textarea
                  id="instructions"
                  value={customInstructions}
                  onChange={(e) => setCustomInstructions(e.target.value)}
                  placeholder="e.g., Pay special attention to whether students identify source bias. This is a common weakness. Also watch for anachronistic interpretations of historical events."
                  rows={6}
                />
                <p className="text-xs text-slate-500">
                  {customInstructions.length}/500 characters
                </p>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-800 mb-2">Tips:</h4>
                <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
                  <li>Mention common mistakes students make</li>
                  <li>Specify any specific terminology to look for</li>
                  <li>Note any grade-level expectations</li>
                  <li>Include any topic-specific requirements</li>
                </ul>
              </div>

              {errors.submit && (
                <p className="text-sm text-red-500">{errors.submit}</p>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-6 pt-4 border-t border-slate-200">
            {step > 1 ? (
              <Button variant="outline" onClick={handleBack}>
                ← Back
              </Button>
            ) : (
              <Button variant="outline" asChild>
                <Link href="/rubrics">Cancel</Link>
              </Button>
            )}

            {step < 3 ? (
              <Button onClick={handleNext}>Next →</Button>
            ) : (
              <Button onClick={handleSubmit} disabled={isLoading}>
                {isLoading ? "Creating..." : "Save & Generate Code"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="text-center">
          <DialogHeader>
            <DialogTitle className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="h-6 w-6 text-green-600" />
              </div>
              Rubric Created!
            </DialogTitle>
            <DialogDescription className="text-center">
              Your assignment code is:
            </DialogDescription>
          </DialogHeader>

          <div className="my-4">
            <code className="text-3xl font-mono font-bold text-blue-600 bg-blue-50 px-6 py-3 rounded-lg">
              {generatedCode}
            </code>
          </div>

          <p className="text-sm text-slate-500 mb-4">
            Share this code with your students so they can submit their essays.
          </p>

          <div className="flex flex-col gap-3">
            <Button onClick={handleCopyCode} variant="outline">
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
            <Button asChild>
              <Link href="/rubrics">Go to Rubrics</Link>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
