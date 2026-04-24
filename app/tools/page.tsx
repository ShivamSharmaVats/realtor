import type { Metadata } from "next";
import Link from "next/link";
import { ActionHeader } from "@/components/layout/action-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AreaFinderForm } from "@/components/forms/area-finder-form";

export const metadata: Metadata = {
  title: "Tools | Relatora",
  description: "Use smart tools for your home search and planning.",
};

export default function ToolsPage(): React.JSX.Element {
  return (
    <>
      <ActionHeader activeHref="/mortgage" tag="Planning tools" title="Plan your next move" />
      <main className="section">
        <div className="back-row">
          <Link className="button button-secondary" href="/">
            Back to Home
          </Link>
        </div>
        <article className="card">
          <AreaFinderForm buttonLabel="Build my plan" />
        </article>
      </main>
      <SiteFooter text="Tools and planning" />
    </>
  );
}
