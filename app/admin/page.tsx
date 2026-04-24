import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage(): Promise<React.JSX.Element> {
  const session = await auth();

  if (!session?.user) {
    redirect("/signin");
  }

  if (session.user.role !== "ADMIN") {
    redirect("/");
  }

  const listings = await prisma.listing.findMany({ orderBy: { updatedAt: "desc" } });

  return (
    <AdminDashboard
      initialListings={listings}
      adminName={session.user.name ?? session.user.email ?? "Admin"}
    />
  );
}
