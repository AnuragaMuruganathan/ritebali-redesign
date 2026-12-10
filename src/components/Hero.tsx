import HeroVideo from "./HeroVideo";
import Split from "./Split";
import Img from "./Img";
import { Arrow } from "./Icons";
import { BOOK_CLASS_URL } from "@/lib/content";

export default function Hero() {
  return (
    <section id="home" className="frame tone-ink hero" aria-labelledby="hero-title">
      <HeroVideo />
      <div className="hero-shade" aria-hidden="true" />

      <div className="wrap relative z-[1] grid min-h-[70svh] items-end gap-6 lg:min-h-0 lg:grid-cols-[1fr_auto]">
        <div className="max-w-[900px]">
          <Split id="hero-title" as="h1" mode="load" text="Find Your Ritual" className="h-xl hero-title" />
          <p className="lead hero-fade mt-4 max-w-[52ch] text-[var(--bone)]">
            Gym, recovery, cafe and The Lab, together in Pererenan, Bali.
          </p>
          <div className="hero-fade mt-6 flex flex-wrap gap-[5px]">
            <a href="#memberships" className="btn btn-solid-light">
              <span className="btn-label">View memberships</span>
              <Arrow />
            </a>
            <a href={BOOK_CLASS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
              <span className="btn-label">Book a class</span>
            </a>
          </div>
        </div>

        <a href="#about" className="award hero-fade media zoom block w-[min(340px,100%)] self-end" aria-label="Voted 2026 Best Gym in Bali by Honeycombers">
          <Img name="award" alt="Honeycombers Awards: 2026 Best Gym in Bali" sizes="340px" />
        </a>
      </div>
    </section>
  );
}
