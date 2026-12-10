"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CLUB } from "@/lib/content";
import { useRovingTabs } from "@/lib/useRovingTabs";
import { useInViewOnce } from "@/lib/useInViewOnce";
import Img from "./Img";
import Split from "./Split";
import { Arrow } from "./Icons";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Club() {
  const [i, setI] = useState(0);
  const space = CLUB[i];
  const { onKeyDown, tabProps } = useRovingTabs(CLUB.length, i, setI);
  const { ref, seen } = useInViewOnce<HTMLElement>();

  return (
    <section id="club" ref={ref} className="frame tone-ink" aria-labelledby="club-title">
      <div className="wrap club-grid">
        {/* Left: space selector */}
        <div className="club-panel tone-ink2">
          <div>
            <Split id="club-title" text="The Club" className="h-lg" />
            <p className="copy muted-d mt-3 max-w-[38ch]" data-reveal>
              Train, recover, refuel and measure, all under one roof.
            </p>
          </div>

          <div role="tablist" aria-label="Club spaces" aria-orientation="vertical" className="club-tabs" onKeyDown={onKeyDown} data-reveal>
            {CLUB.map((c, idx) => (
              <button
                key={c.key}
                {...tabProps(idx)}
                role="tab"
                id={`club-tab-${c.key}`}
                aria-selected={i === idx}
                aria-controls="club-detail"
                onClick={() => setI(idx)}
                onMouseEnter={() => setI(idx)}
                className="club-tab"
              >
                <span className="club-tab-name">{c.name}</span>
                <span className="club-tab-tag">{c.tagline}</span>
              </button>
            ))}
          </div>

          <div id="club-detail" role="tabpanel" aria-labelledby={`club-tab-${space.key}`} className="club-detail">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={space.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <p className="copy text-[var(--bone)]">{space.text}</p>
                <ul className="mt-3 flex flex-wrap gap-[5px]">
                  {space.chips.map((c) => (
                    <li key={c} className="chip">{c}</li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
            <a href="#memberships" className="btn btn-ghost-light mt-4">
              <span className="btn-label">Access with any membership</span>
              <Arrow />
            </a>
          </div>
        </div>

        {/* Right: photo bento. Once the section is on screen every space's photos are mounted, so switching cross-fades instantly. */}
        <div className="club-bento" data-reveal-img>
          {[0, 1, 2].map((slot) => (
            <div key={slot} className={`media club-cell club-cell-${slot}`}>
              {CLUB.map((c, idx) => (seen || idx === i) && (
                <div
                  key={c.key}
                  className={`layer ${idx === i ? "is-active" : ""}`}
                  style={{ transitionDelay: idx === i ? `${slot * 60}ms` : "0ms" }}
                  aria-hidden={idx !== i}
                >
                  <Img
                    name={c.images[slot].name}
                    alt={idx === i ? c.images[slot].alt : ""}
                    sizes={slot === 0 ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 60vw, 80vw"}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
