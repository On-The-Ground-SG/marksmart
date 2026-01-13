import { Sidebar } from "@/components/layout/sidebar";

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // TODO: Get user from session
  const user = {
    name: "Rachel Tan",
    email: "rachel@school.edu",
  };

  // TODO: Get pending count from database
  const pendingCount = 3;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar user={user} pendingCount={pendingCount} />
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
