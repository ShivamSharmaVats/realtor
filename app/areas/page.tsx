import type { Metadata } from "next";
import Link from "next/link";
import { ActionHeader } from "@/components/layout/action-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AreaFinderForm } from "@/components/forms/area-finder-form";

export const metadata: Metadata = {
  title: "Areas | Relatora",
  description: "Find the right neighborhood match for your goals.",
};

export default function AreasPage(): React.JSX.Element {
  return (
    <>
      <ActionHeader activeHref="/listings" tag="Area guide" title="Explore Victorville areas" />
      <main className="section">
        <div className="back-row">
          <Link className="button button-secondary" href="/">
            Back to Home
          </Link>
        </div>
        <article className="card">
          <AreaFinderForm buttonLabel="Find areas" />
        </article>
      </main>
      <SiteFooter text="Area guidance" />
    </>
  );
}
