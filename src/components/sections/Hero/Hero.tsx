import { heroImage } from "@/content/images";
import { HeroSlider } from "./HeroSlider";
import styles from "./Hero.module.css";

/** Home hero: full-screen videos playing one after another, with the header floating over it. */
export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title" data-under-nav="">
      <HeroSlider
        image={heroImage}
        videos={["/videos/hero-plant.mp4", "/videos/hero-parts.mp4", "/videos/hero-machine.mp4"]}
        eyebrow="HDPE blow moulding since 1958"
        heading={"Tested in-house,\nevery batch."}
        text="Leak, drop, pressure and stacking tests in our own lab, for the jerry cans, barrels, sharps collectors and chutes we mould in Chennai."
        cta="Explore products"
        href="/products/"
      />
    </section>
  );
}
