import type { Metadata } from "next";
import { ActionHeader } from "@/components/layout/action-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { RealtorForm } from "@/components/forms/realtor-form";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sell Homes | Home Match Guide",
  description: "List with the right agent.",
};

export default function SellPage(): React.JSX.Element {
  return (
    <>
      <ActionHeader activeHref="/sell" tag="Seller tools" title="List with the right agent" />

      <main>
        <section className="section">
          <div className="back-row">
            <Link className="button button-secondary" href="/">
              Back to Home
            </Link>
          </div>
          <div className="scroll-row">
            <article className="card">
              <img
                className="realtor-photo"
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80"
                alt="Sarah"
              />
              <h4>Sarah Lopez</h4>
              <p className="accent">High Desert seller specialist</p>
            </article>
            <article className="card">
              <img
                className="realtor-photo"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
                alt="Marcus"
              />
              <h4>Marcus Reed</h4>
              <p className="accent">Pricing strategy</p>
            </article>
            <article className="card">
              <img
                className="realtor-photo"
                src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80"
                alt="Ana"
              />
              <h4>Ana Morales</h4>
              <p className="accent">Luxury and staging</p>
            </article>
          </div>
        </section>

        <section className="section">
          <article className="card">
            <RealtorForm
              defaultMessage="I want to sell my home."
              teamLabel="selling team"
            />
          </article>
        </section>
      </main>

      <SiteFooter text="Sell with confidence" />
    </>
  );
}
