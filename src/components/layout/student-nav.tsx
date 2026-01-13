"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { PlusCircle, FolderOpen, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  {
    label: "Submit Essay",
    href: "/submit",
    icon: PlusCircle,
  },
  {
    label: "My Submissions",
    href: "/submissions",
    icon: FolderOpen,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

interface StudentNavProps {
  user?: {
    name: string;
    email: string;
  };
}

export function StudentNav({ user }: StudentNavProps) {
  const pathname = usePathname();

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/submit" className="flex items-center gap-2">
            <span className="text-xl font-bold text-blue-600">MarkSmart</span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/submit" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* User */}
          <div className="flex items-center gap-3">
            {user && (
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-medium text-sm">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm text-slate-700">{user.name}</span>
              </div>
            )}
            <Button variant="ghost" size="sm" asChild>
              <Link href="/api/auth/logout">
                <LogOut className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
