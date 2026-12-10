import { PLANS, MEMBERSHIP_PDF, wa } from "@/lib/content";
import Img from "./Img";
import Split from "./Split";
import { Arrow, Check } from "./Icons";

export default function Memberships() {
  return (
    <section id="memberships" className="frame tone-stone" aria-labelledby="mem-title">
      <div className="wrap mem-layout">
        <div className="mem-head">
          <Split id="mem-title" text="Memberships" className="h-lg" />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2" data-reveal>
            <p className="copy muted-l">Prices in IDR, tax included.</p>
            <a href={MEMBERSHIP_PDF} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark min-h-[42px]">
              <span className="btn-label">Download PDF</span>
            </a>
          </div>
        </div>

        <div className="mem-grid">
          <div className="media mem-photo" data-reveal-img>
            <Img name="coach-team" alt="Kettlebell training at RITE" sizes="(min-width:1024px) 40vw, 100vw" className="h-full w-full object-cover" />
          </div>

          {PLANS.map((p) => (
            <article key={p.name} className="plan" data-reveal>
              <h3 className="plan-name">{p.name}</h3>
              <ul className="plan-perks">
                {p.perks.map((k) => (
                  <li key={k}>
                    <Check className="h-4 w-4 shrink-0" />
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
              <p className="plan-price">
                {p.price} <span className="plan-cur">IDR</span>
              </p>
              <a
                href={wa(`Hi RITE, I would like to book the ${p.name} membership.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="plan-cta"
                aria-label={`Book ${p.name} on WhatsApp`}
              >
                <span>Book now</span>
                <Arrow className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
