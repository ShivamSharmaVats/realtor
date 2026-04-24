import type { Metadata } from "next";
import { SimpleActionPage } from "@/components/pages/simple-action-page";

export const metadata: Metadata = {
  title: "Find an Agent",
  description: "Connect with local agents by specialty.",
};

export default function AgentsPage(): React.JSX.Element {
  return (
    <SimpleActionPage
      activeHref="/agents"
      heroTitle="Agent directory"
      bodyText="Connect with local agents by specialty."
      footerText="Agent support"
    />
  );
}
