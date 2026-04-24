import Link from "next/link";

const leftLinks = [
  { href: "/listings", label: "Buy" },
  { href: "/rent", label: "Rent" },
  { href: "/sell", label: "Sell" },
  { href: "/mortgage", label: "Get a mortgage" },
  { href: "/agents", label: "Find an agent" },
];

const rightLinks = [
  { href: "/manage-rentals", label: "Manage rentals" },
  { href: "/advertise", label: "Advertise" },
  { href: "/help", label: "Get help" },
];

export function TopNav(): React.JSX.Element {
  return (
    <header className="top-nav-wrap">
      <nav className="top-nav">
        <div className="top-nav-group">
          {leftLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>

        <Link className="nero-logo" href="/" aria-label="Nero home">
          <span className="nero-mark" />
          <span>Nero</span>
        </Link>

        <div className="top-nav-group top-nav-right">
          {rightLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link className="signin-btn" href="/signin">
            Sign in
          </Link>
        </div>
      </nav>
    </header>
  );
}
