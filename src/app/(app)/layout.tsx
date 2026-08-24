import { requireUser } from "@/lib/dal";
import { DesktopSidebar, MobileHeader } from "./app-sidebar";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();

  return (
    <div className="flex min-h-svh">
      <DesktopSidebar email={user.email} />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileHeader email={user.email} />
        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
