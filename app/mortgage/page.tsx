import type { Metadata } from "next";
import { SimpleActionPage } from "@/components/pages/simple-action-page";

export const metadata: Metadata = {
  title: "Get a Mortgage",
  description: "Mortgage prep tools.",
};

export default function MortgagePage(): React.JSX.Element {
  return (
    <SimpleActionPage
      activeHref="/mortgage"
      heroTitle="Mortgage prep"
      bodyText="Start pre-approval and monthly payment planning here."
      footerText="Mortgage tools"
    />
  );
}
