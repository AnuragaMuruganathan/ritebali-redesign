"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CLASSES, BOOK_CLASS_URL, SCHEDULE_PDF } from "@/lib/content";
import { useRovingTabs } from "@/lib/useRovingTabs";
import { useInViewOnce } from "@/lib/useInViewOnce";
import Img from "./Img";
import Split from "./Split";
import { Arrow } from "./Icons";

const EASE = [0.22, 1, 0.36, 1] as const;
const fade = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.35, ease: EASE },
};

export default function Classes() {
  const [i, setI] = useState(0);
  const c = CLASSES[i];
  const { onKeyDown, tabProps } = useRovingTabs(CLASSES.length, i, setI);
  const { ref, seen } = useInViewOnce<HTMLElement>();

  return (
    <section id="classes" ref={ref} className="frame tone-bone" aria-labelledby="cls-title">
      <div className="wrap cls-grid">
        <div className="cls-nav">
          <Split id="cls-title" text="Performance Classes" className="h-lg" />
          <div role="tablist" aria-label="Class categories" aria-orientation="vertical" className="cls-tabs" onKeyDown={onKeyDown} data-reveal>
            {CLASSES.map((x, idx) => (
              <button
                key={x.name}
                {...tabProps(idx)}
                role="tab"
                id={`cls-tab-${idx}`}
                aria-selected={i === idx}
                aria-controls="cls-panel"
                onClick={() => setI(idx)}
                onMouseEnter={() => setI(idx)}
                className="cls-tab"
              >
                <span>{x.name}</span>
                <Arrow className="h-4 w-4" />
              </button>
            ))}
          </div>
        </div>

        <div className="media cls-photo" data-reveal-img>
          {CLASSES.map((x, idx) => (seen || idx === i) && (
            <div key={x.name} className={`layer ${idx === i ? "is-active" : ""}`} aria-hidden={idx !== i}>
              <Img name={x.image.name} alt={idx === i ? x.image.alt : ""} sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>

        <div id="cls-panel" role="tabpanel" aria-labelledby={`cls-tab-${i}`} className="cls-panel tone-ink">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={c.name} {...fade}>
              <h3 className="display h-md">{c.name}</h3>
              <p className="copy muted-d mt-3">{c.text}</p>
            </motion.div>
          </AnimatePresence>

          <div className="media cls-photo2">
            {CLASSES.map((x, idx) => (seen || idx === i) && (
              <div key={x.name} className={`layer ${idx === i ? "is-active" : ""}`} aria-hidden={idx !== i}>
                <Img name={x.image2.name} alt={idx === i ? x.image2.alt : ""} sizes="(min-width:1024px) 45vw, 100vw" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.ul key={c.name} className="cls-list" {...fade}>
              {c.list.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </motion.ul>
          </AnimatePresence>

          <div className="flex flex-wrap gap-[5px]">
            <a href={BOOK_CLASS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-solid-light">
              <span className="btn-label">Book a class</span>
              <Arrow />
            </a>
            <a href={SCHEDULE_PDF} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
              <span className="btn-label">Schedule</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
