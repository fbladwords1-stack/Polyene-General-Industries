import { heroImage } from "@/content/images";
import { HeroSlider } from "./HeroSlider";
import styles from "./Hero.module.css";

/** Home hero: one full-screen photo with the header floating over it. */
export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <HeroSlider
        image={heroImage}
        video="/videos/hero-plant.mp4"
        eyebrow="// HDPE blow moulding since 1958 //"
        heading={"Tested in-house,\nevery batch."}
        text="Leak, drop, pressure and stacking tests in our own lab, for the jerry cans, barrels, sharps collectors and chutes we mould in Chennai."
        cta="Explore products"
        href="/products/"
        secondary={{ label: "Request a Quote", href: "/request-a-quote/" }}
      />
    </section>
  );
}
