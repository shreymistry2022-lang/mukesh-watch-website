import { isAdminAuthenticated } from "@/lib/auth";
import { buildMetadata } from "@/lib/seo";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "Admin | Mukesh Watch",
  description: "Workshop administration for Mukesh Watch.",
  path: "/admin/",
  noIndex: true,
});

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  return <AdminDashboard initialAuthenticated={authenticated} />;
}
