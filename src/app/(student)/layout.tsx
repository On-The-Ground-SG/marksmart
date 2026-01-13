import { StudentNav } from "@/components/layout/student-nav";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // TODO: Get user from session
  const user = {
    name: "Marcus Wong",
    email: "marcus@student.edu",
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <StudentNav user={user} />
      <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
