import type { Metadata } from "next";
import { SimpleActionPage } from "@/components/pages/simple-action-page";

export const metadata: Metadata = {
  title: "Manage Rentals",
  description: "Track listings, applications, and lease tasks.",
};

export default function ManageRentalsPage(): React.JSX.Element {
  return (
    <SimpleActionPage
      activeHref="/manage-rentals"
      heroTitle="Manage rentals"
      bodyText="Track listings, applications, and lease tasks."
      footerText="Rental management"
    />
  );
}
