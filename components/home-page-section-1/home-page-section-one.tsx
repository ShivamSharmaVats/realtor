import { HeroBackgroundImage } from "@/components/home-page-section-1/hero-background-image";
import { HeroNavbar } from "@/components/home-page-section-1/hero-navbar";
import { MainHeroSection } from "@/components/home-page-section-1/main-hero-section";
import { HomePageScrollContent } from "@/components/home-page-section-1/home-page-scroll-content";
import styles from "@/components/home-page-section-1/home-page-section-one.module.css";

export function HomePageSectionOne(): React.JSX.Element {
  return (
    <>
      <section className={styles.heroSection}>
        <HeroBackgroundImage
          src="https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=2400&q=80"
          alt="Luxury home background"
        />
        <div className={styles.heroContent}>
          <HeroNavbar />
          <MainHeroSection />
        </div>
      </section>
      <HomePageScrollContent />
    </>
  );
}
