import Link from "next/link";

interface GuideHeaderProps {
  activeHref: string;
  tag: string;
  title: string;
}

const links = [
  { href: "/listings", label: "Listings" },
  { href: "/realtors", label: "Realtors" },
  { href: "/areas", label: "Areas" },
  { href: "/tools", label: "Tools" },
  { href: "/contact", label: "Contact" },
];

export function GuideHeader({ activeHref, tag, title }: GuideHeaderProps): React.JSX.Element {
  return (
    <header className="hero">
      <nav className="nav">
        <h1>
          <Link href="/">Home Match Guide</Link>
        </h1>
        <div className="nav-links">
          {links.map((link) => (
            <Link
              key={link.href}
              className={link.href === activeHref ? "active" : undefined}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
      <section className="hero-content">
        <p className="tag">{tag}</p>
        <h2>{title}</h2>
      </section>
    </header>
  );
}
