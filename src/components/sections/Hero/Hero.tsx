import type { SiteText } from "@/content/site";
import { HeroSlider } from "./HeroSlider";
import styles from "./Hero.module.css";

/** Home hero: full-screen videos playing one after another, with the header floating over it. */
export function Hero({ text: t }: { text: SiteText["home"]["hero"] }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title" data-under-nav="">
      <HeroSlider
        image={t.image}
        videos={["/videos/hero-plant.mp4", "/videos/hero-parts.mp4", "/videos/hero-machine.mp4"]}
        eyebrow={t.kicker}
        heading={t.title}
        text={t.text}
        cta={t.button}
        href="/products/"
      />
    </section>
  );
}
