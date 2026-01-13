import { Suspense } from "react";
import { RubricsContent } from "./rubrics-content";

export default function RubricsPage() {
  return (
    <Suspense fallback={<RubricsPageSkeleton />}>
      <RubricsContent />
    </Suspense>
  );
}

function RubricsPageSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-8 bg-slate-200 rounded w-48 mb-6"></div>
      <div className="flex gap-4 mb-6">
        <div className="h-10 bg-slate-200 rounded flex-1"></div>
        <div className="h-10 bg-slate-200 rounded w-44"></div>
        <div className="h-10 bg-slate-200 rounded w-44"></div>
      </div>
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-24 bg-slate-200 rounded"></div>
        ))}
      </div>
    </div>
  );
}
