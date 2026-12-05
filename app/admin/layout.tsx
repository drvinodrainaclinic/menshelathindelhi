import { logoutAction } from "@/lib/actions";
import { isAdmin } from "@/lib/auth";
import AdminSidebar from "@/components/AdminSidebar";

export const metadata = {
  title: "Admin | Dr. Vinod Raina Clinic",
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const authed = await isAdmin();

  if (authed) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex flex-col lg:flex-row">
        <AdminSidebar logoutAction={logoutAction} />
        <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-6xl">
          {children}
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
