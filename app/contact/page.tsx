import type { Metadata } from "next";
import Link from "next/link";
import { ActionHeader } from "@/components/layout/action-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { RealtorForm } from "@/components/forms/realtor-form";

export const metadata: Metadata = {
  title: "Contact | Relatora",
  description: "Get in touch with the Relatora team.",
};

export default function ContactPage(): React.JSX.Element {
  return (
    <>
      <ActionHeader activeHref="/help" tag="Contact" title="Talk with our advisor team" />
      <main className="section">
        <div className="back-row">
          <Link className="button button-secondary" href="/">
            Back to Home
          </Link>
        </div>
        <article className="card">
          <RealtorForm
            defaultMessage="I need help with buying, renting, or selling."
            teamLabel="Relatora"
          />
        </article>
      </main>
      <SiteFooter text="Contact support" />
    </>
  );
}
