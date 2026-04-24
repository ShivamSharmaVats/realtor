import Link from "next/link";
import { ActionHeader } from "@/components/layout/action-header";
import { SiteFooter } from "@/components/layout/site-footer";

interface SimpleActionPageProps {
  activeHref: string;
  heroTitle: string;
  bodyText: string;
  footerText: string;
}

export function SimpleActionPage({
  activeHref,
  heroTitle,
  bodyText,
  footerText,
}: SimpleActionPageProps): React.JSX.Element {
  return (
    <>
      <ActionHeader activeHref={activeHref} title={heroTitle} />
      <main className="section">
        <div className="back-row">
          <Link className="button button-secondary" href="/">
            Back to Home
          </Link>
        </div>
        <article className="card">
          <p>{bodyText}</p>
        </article>
      </main>
      <SiteFooter text={footerText} />
    </>
  );
}
