"use client";
import { useEffect, useRef, useState } from "react";
import { BENEFITS, BENEFITS_PDF, wa } from "@/lib/content";
import Img from "./Img";
import Split from "./Split";
import { Plus } from "./Icons";

export default function Benefits() {
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState(false);
  const hold = useRef(false);
  const ref = useRef<HTMLElement>(null);

  // gentle auto-advance while visible; pauses on hover / focus (no visible controls or counters)
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = false;
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.intersectionRatio >= 0.5;
        if (e.isIntersecting) setSeen(true); // mount the other artboards only once the section is on screen
      },
      { threshold: [0, 0.5] }
    );
    if (ref.current) io.observe(ref.current);
    const t = window.setInterval(() => {
      if (!still && visible && !hold.current) setI((v) => (v + 1) % BENEFITS.length);
    }, 5200);
    return () => {
      window.clearInterval(t);
      io.disconnect();
    };
  }, []);


  return (
    <section
      id="benefits"
      ref={ref}
      className="frame tone-ink2"
      aria-labelledby="ben-title"
      onMouseEnter={() => (hold.current = true)}
      onMouseLeave={() => (hold.current = false)}
      onFocus={() => (hold.current = true)}
      onBlur={() => (hold.current = false)}
    >
      <div className="wrap ben-grid">
        <div className="ben-art media" data-reveal-img>
          {BENEFITS.map((x, idx) => (seen || idx === i) && (
            <div key={x.name} className={`layer ${idx === i ? "is-active" : ""}`} aria-hidden={idx !== i}>
              <Img name={x.image.name} alt={idx === i ? x.image.alt : ""} sizes="(min-width:1024px) 60vw, 100vw" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>

        <div className="ben-side">
          <div>
            <Split id="ben-title" text="Member Benefits" className="h-lg" />
            <p className="copy muted-d mt-3 max-w-[40ch]" data-reveal>
              More time, more company and better value for every RITE member.
            </p>
          </div>

          <ul className="ben-list">
            {BENEFITS.map((x, idx) => {
              const on = idx === i;
              return (
                <li key={x.name} className={`ben-item ${on ? "is-on" : ""}`}>
                  <button type="button" aria-expanded={on} aria-controls={`ben-${idx}`} onClick={() => setI(idx)} className="ben-btn">
                    <span className="ben-name">{x.name}</span>
                    <Plus className="ben-plus h-4 w-4 shrink-0" />
                  </button>
                  <div id={`ben-${idx}`} className="ben-body" role="region" aria-label={x.name}>
                    <div>
                      <p className="copy muted-d pb-4 pr-8">{x.text}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-wrap gap-[5px]" data-reveal>
            <a href={wa("Hi RITE, I would like to know more about the member benefits.")} target="_blank" rel="noopener noreferrer" className="btn btn-solid-light">
              <span className="btn-label">Ask about benefits</span>
            </a>
            <a href={BENEFITS_PDF} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
              <span className="btn-label">Full details</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
