import { Suspense } from "react";
import { SubmissionsContent } from "./submissions-content";

export default function SubmissionsPage() {
  return (
    <Suspense fallback={<SubmissionsPageSkeleton />}>
      <SubmissionsContent />
    </Suspense>
  );
}

function SubmissionsPageSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-8 bg-slate-200 rounded w-48 mb-6"></div>
      <div className="flex gap-4 mb-6">
        <div className="h-10 bg-slate-200 rounded w-24"></div>
        <div className="h-10 bg-slate-200 rounded w-24"></div>
        <div className="h-10 bg-slate-200 rounded w-24"></div>
        <div className="h-10 bg-slate-200 rounded w-44 ml-auto"></div>
      </div>
      <div className="space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-20 bg-slate-200 rounded"></div>
        ))}
      </div>
    </div>
  );
}
