import Link from "next/link";
import { auth, signOut } from "@/auth";
import styles from "@/components/home-page-section-1/home-page-section-one.module.css";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/help" },
  { label: "Property", href: "/listings" },
  { label: "Agents", href: "/agents" },
];

export async function HeroNavbar(): Promise<React.JSX.Element> {
  const session = await auth();
  const isAdmin = session?.user?.role === "ADMIN";

  return (
    <header className={styles.heroNavbar}>
      <div className={styles.brand}>
        <span className={styles.brandMark} aria-hidden="true">
          <span className={styles.brandDot} />
          <span className={styles.brandDot} />
          <span className={styles.brandDot} />
          <span className={styles.brandDot} />
          <span className={styles.brandDot} />
          <span className={styles.brandDot} />
          <span className={styles.brandDot} />
          <span className={styles.brandDot} />
          <span className={styles.brandDot} />
        </span>
        <span>Relatora</span>
      </div>

      <nav className={styles.menu} aria-label="Primary">
        {links.map((item) => (
          <Link key={item.label} className={styles.menuLink} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>

      <Link className={styles.contactButton} href="/contact">
        Contact Us
      </Link>

      <div className={styles.authActions}>
        {session?.user ? (
          <>
            {isAdmin ? (
              <Link href="/admin" className={styles.authLink}>
                Admin
              </Link>
            ) : null}
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
              }}
            >
              <button type="submit" className={styles.authLinkButton}>
                Sign Out
              </button>
            </form>
          </>
        ) : (
          <Link href="/signin" className={styles.authLink}>
            Sign In
          </Link>
        )}
      </div>
    </header>
  );
}
