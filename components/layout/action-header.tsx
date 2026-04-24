import Link from "next/link";

interface ActionHeaderProps {
  activeHref: string;
  tag?: string;
  title: string;
}

const links = [
  { href: "/listings", label: "Buy" },
  { href: "/rent", label: "Rent" },
  { href: "/sell", label: "Sell" },
  { href: "/mortgage", label: "Get a mortgage" },
  { href: "/agents", label: "Find an agent" },
  { href: "/manage-rentals", label: "Manage rentals" },
  { href: "/advertise", label: "Advertise" },
  { href: "/help", label: "Get help" },
];

export function ActionHeader({ activeHref, tag, title }: ActionHeaderProps): React.JSX.Element {
  return (
    <header className="hero">
      <div className="action-bar">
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
      <div className="nav">
        <h1>
          <Link href="/">Home Match</Link>
        </h1>
      </div>
      <section className="hero-content">
        {tag ? <p className="tag">{tag}</p> : null}
        <h2>{title}</h2>
      </section>
    </header>
  );
}
