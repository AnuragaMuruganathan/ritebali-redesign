import { PILLARS, PARTNERS, MAPS } from "@/lib/content";
import Img from "./Img";
import Split from "./Split";
import { Arrow } from "./Icons";

export default function About() {
  return (
    <section id="about" className="frame tone-stone" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div className="media about-facade zoom" data-reveal-img>
          <Img name="about-facade" alt="RITE signage on the facade of the club in Pererenan" sizes="(min-width:1024px) 80vw, 230vw" className="h-full w-full object-cover" />
          <div className="about-coast">
            <p className="display h-md">Where calm meets the coast</p>
            <p className="copy mt-2 max-w-[44ch]">Two minutes from Pererenan Beach, a quiet step beyond the energy of Canggu.</p>
            <a href={MAPS} target="_blank" rel="noopener noreferrer" className="u-link mt-3 inline-flex items-center gap-2">
              Jl. Pantai Pererenan No.158 <Arrow className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="about-text tone-bone">
          <Split id="about-title" text="A Sanctuary Built with Intention" className="h-md" />
          <p className="copy muted-l" data-reveal>
            RITE is Bali&apos;s contemporary wellness sanctuary, where training, recovery and nourishment become one calm ritual. Arrive as you are. Leave restored and aligned.
          </p>
        </div>

        <div className="media about-photo zoom" data-reveal-img>
          <Img name="slide2" alt="Garden pool in the RITE recovery area" sizes="(min-width:1024px) 50vw, 150vw" className="h-full w-full object-cover" />
        </div>

        <ul className="about-pillars tone-ink" aria-label="What RITE stands for">
          {PILLARS.map((p) => (
            <li key={p.name} data-reveal>
              <h3 className="h-sm display">{p.name}</h3>
              <p className="copy muted-d mt-1">{p.text}</p>
            </li>
          ))}
        </ul>


        <div className="about-partners tone-ink">
          <p className="partners-lead">Member perks at our partners</p>
          <div className="marquee" role="img" aria-label="Logos of RITE partner venues in Bali">
            {[0, 1].map((k) => (
              <div key={k} className="marquee-track" aria-hidden={k === 1}>
                {PARTNERS.map((p) => (
                  <span key={p} className="partner">
                    <Img name={`partners/${p}`} alt="" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
