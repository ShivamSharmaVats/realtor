import type { Metadata } from "next";
import Link from "next/link";
import { ActionHeader } from "@/components/layout/action-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { RealtorForm } from "@/components/forms/realtor-form";

export const metadata: Metadata = {
  title: "Realtors | Relatora",
  description: "Connect with trusted Victorville realtors.",
};

export default function RealtorsPage(): React.JSX.Element {
  return (
    <>
      <ActionHeader activeHref="/agents" tag="Realtor network" title="Meet our realtors" />
      <main>
        <section className="section">
          <div className="back-row">
            <Link className="button button-secondary" href="/">
              Back to Home
            </Link>
          </div>
          <div className="scroll-row">
            <article className="card">
              <h4>Jordan Blake</h4>
              <p className="accent">Luxury properties</p>
            </article>
            <article className="card">
              <h4>Camila Rivera</h4>
              <p className="accent">Family homes</p>
            </article>
            <article className="card">
              <h4>Noah Patel</h4>
              <p className="accent">Investment opportunities</p>
            </article>
          </div>
        </section>

        <section className="section">
          <article className="card">
            <RealtorForm
              defaultMessage="I would like a realtor recommendation."
              teamLabel="realtor"
            />
          </article>
        </section>
      </main>
      <SiteFooter text="Realtor support" />
    </>
  );
}
