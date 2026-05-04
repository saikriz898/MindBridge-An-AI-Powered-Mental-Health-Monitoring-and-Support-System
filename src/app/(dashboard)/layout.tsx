import { Sidebar } from "@/components/dashboard/Sidebar";
import { MobileSidebar } from "@/components/mobile/MobileSidebar";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex h-screen w-full bg-[#020203] overflow-hidden flex-col md:flex-row">
      <Sidebar />
      <MobileSidebar />
      <main className="flex-1 relative h-full overflow-y-auto pt-20 md:pt-0">
        <div className="w-full max-w-[1400px] mx-auto p-4 sm:p-6 md:p-10 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {children}
        </div>
      </main>
    </div>
  );
}
