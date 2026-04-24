import type { Metadata } from "next";
import { SimpleActionPage } from "@/components/pages/simple-action-page";

export const metadata: Metadata = {
  title: "Help",
  description: "Support for buying, renting, selling, and loans.",
};

export default function HelpPage(): React.JSX.Element {
  return (
    <SimpleActionPage
      activeHref="/help"
      heroTitle="Help center"
      bodyText="Support for buying, renting, selling, and loans."
      footerText="Help and support"
    />
  );
}
