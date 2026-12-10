"use client";
import { useState } from "react";
import { COACHES, PT_FOCUS, wa } from "@/lib/content";
import Img from "./Img";
import Split from "./Split";
import { Arrow } from "./Icons";

export default function Coaches() {
  const [i, setI] = useState(0);

  return (
    <section id="coaches" className="frame tone-ink" aria-labelledby="coach-title">
      <div className="wrap coach-grid">
        <div className="coach-side">
          <div>
            <Split id="coach-title" text="Coached by the Best" className="h-md" />
            <p className="copy muted-d mt-3 max-w-[36ch]" data-reveal>
              Personal training from an international team of expert coaches. Tailored programs, focused guidance, results you can feel.
            </p>
          </div>
          <div className="media coach-pt" data-reveal-img>
            <Img name="pt-banner" alt="Personal training session at RITE" sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full object-cover" />
          </div>
          <ul className="flex flex-wrap gap-[5px]" data-reveal aria-label="Personal training focus">
            {PT_FOCUS.map((p) => (
              <li key={p} className="chip">{p}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-[5px]" data-reveal>
            <a href={wa("Hi RITE, I would like to book a personal training session.")} target="_blank" rel="noopener noreferrer" className="btn btn-solid-light">
              <span className="btn-label">Book personal training</span>
              <Arrow />
            </a>
          </div>
        </div>

        <ul className="coach-panels" data-reveal-img aria-label="RITE coaches">
          {COACHES.map((c, idx) => {
            const on = idx === i;
            return (
              <li key={c.name} className={`coach ${on ? "is-on" : ""}`}>
                <button
                  type="button"
                  className="coach-btn"
                  aria-expanded={on}
                  aria-label={`${c.name}, ${c.role}`}
                  onClick={() => setI(idx)}
                  onMouseEnter={() => setI(idx)}
                  onFocus={() => setI(idx)}
                >
                  <span className="media coach-photo">
                    <Img name={c.image} alt="" sizes="(min-width:1024px) 50vw, 60vw" className="h-full w-full object-cover" />
                  </span>
                  <span className="coach-name" aria-hidden="true">{c.name}</span>
                  <span className="coach-info" aria-hidden={!on}>
                    <span className="coach-info-name">{c.name}</span>
                    <span className="coach-role">{c.role}</span>
                    <span className="coach-bio">{c.bio}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
