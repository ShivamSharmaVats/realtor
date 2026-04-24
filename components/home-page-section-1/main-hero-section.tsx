import styles from "@/components/home-page-section-1/home-page-section-one.module.css";

export function MainHeroSection(): React.JSX.Element {
  return (
    <section className={styles.mainSection}>
      <div className={styles.mainInner}>
        <h1 className={styles.mainTitle}>
          Find the Right Property
          <br />
          With Confidence
        </h1>

        <div className={styles.metaBlock}>
          <hr className={styles.rule} />
          <div className={styles.metaRow}>
            <p className={styles.metaText}>Chicago, United States (EST)</p>
            <p className={styles.metaText}>✉ contact@relatora.com</p>
          </div>
        </div>
      </div>
    </section>
  );
}
