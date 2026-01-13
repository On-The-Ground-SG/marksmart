"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  title: string;
  backHref?: string;
  backLabel?: string;
  actions?: React.ReactNode;
}

export function Header({ title, backHref, backLabel, actions }: HeaderProps) {
  return (
    <header className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-4">
        {backHref && (
          <Button variant="ghost" size="sm" asChild>
            <Link href={backHref} className="flex items-center gap-1">
              <ChevronLeft className="h-4 w-4" />
              {backLabel || "Back"}
            </Link>
          </Button>
        )}
        <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </header>
  );
}
