import Image from "next/image";
import styles from "@/components/home-page-section-1/home-page-section-one.module.css";

interface HeroBackgroundImageProps {
  src: string;
  alt: string;
}

export function HeroBackgroundImage({ src, alt }: HeroBackgroundImageProps): React.JSX.Element {
  return (
    <div className={styles.heroBgLayer} aria-hidden="true">
      <Image src={src} alt={alt} fill priority className={styles.heroBgImage} />
      <div className={styles.heroBgOverlay} />
    </div>
  );
}
