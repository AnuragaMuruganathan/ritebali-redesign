"use client";
import { useState } from "react";
import { EMAIL, INSTAGRAM, LINKEDIN, MAPS, WA_NUMBER, wa } from "@/lib/content";
import Img from "./Img";
import Split from "./Split";
import { Arrow, Instagram, LinkedIn, WhatsApp } from "./Icons";

const REASONS = ["Memberships", "Personal training", "Classes", "Events", "Partnership opportunities", "Press or media", "Lost and found", "General information"];

export default function Contact() {
  const [error, setError] = useState("");
  const [invalid, setInvalid] = useState<string[]>([]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("name") || "").trim();
    const message = String(f.get("message") || "").trim();
    const missing = [!name && "name", !message && "message"].filter(Boolean) as string[];
    setInvalid(missing);
    if (missing.length) {
      setError(missing.length === 2 ? "Add your name and a short message, then send again." : missing[0] === "name" ? "Add your name, then send again." : "Add a short message, then send again.");
      (form.elements.namedItem(missing[0]) as HTMLElement | null)?.focus();
      return;
    }
    setError("");
    const text = [
      `Hi RITE, my name is ${name}.`,
      f.get("email") ? `Email: ${f.get("email")}` : "",
      f.get("phone") ? `WhatsApp: ${f.get("phone")}` : "",
      `Topic: ${f.get("reason")}`,
      `In Bali now: ${f.get("inbali")}`,
      "",
      message,
    ]
      .filter((l) => l !== null)
      .join("\n");
    window.open(wa(text), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contact" className="frame frame--last tone-ink" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="media contact-photo" data-reveal-img>
          <Img name="slide3" alt="RITE café bar and garden pool" sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full object-cover" />
        </div>

        <div className="contact-info tone-ink2">
          <Split id="contact-title" text="Contact Us" className="h-lg" />
          <dl className="contact-list">
            <div>
              <dt>Email</dt>
              <dd><a className="u-link" href={`mailto:${EMAIL}`}>{EMAIL}</a></dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd><a className="u-link" href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer">+62 822-3665-9949</a></dd>
            </div>
            <div>
              <dt>Visit</dt>
              <dd><a className="u-link" href={MAPS} target="_blank" rel="noopener noreferrer">Jl. Pantai Pererenan No.158, Badung, Bali</a></dd>
            </div>
            <div>
              <dt>Open daily</dt>
              <dd>6am to 10pm</dd>
            </div>
          </dl>
          <div className="flex items-center gap-[5px]" data-reveal>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="RITE Bali on Instagram" className="icon-btn"><Instagram className="h-5 w-5" /></a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="RITE Bali on LinkedIn" className="icon-btn"><LinkedIn className="h-5 w-5" /></a>
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Joining the RITE team")}`} className="btn btn-ghost-light ml-1 min-h-[44px]">
              <span className="btn-label">Join the team</span>
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={onSubmit} noValidate aria-label="Send RITE a message on WhatsApp">
          <div className="field">
            <label htmlFor="c-name">Name</label>
            <input id="c-name" name="name" autoComplete="name" required aria-invalid={invalid.includes("name")} aria-describedby="c-err" />
          </div>
          <div className="field">
            <label htmlFor="c-email">Email</label>
            <input id="c-email" name="email" type="email" autoComplete="email" spellCheck={false} />
          </div>
          <div className="field">
            <label htmlFor="c-phone">WhatsApp number</label>
            <input id="c-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" />
          </div>
          <div className="field">
            <label htmlFor="c-reason">Why are you contacting us</label>
            <select id="c-reason" name="reason" defaultValue="Memberships">
              {REASONS.map((r) => <option key={r}>{r}</option>)}
            </select>
          </div>
          <fieldset className="field contact-span">
            <legend className="text-[14px] text-[var(--muted-d)]">Are you in Bali at the moment</legend>
            <div className="mt-1 flex gap-[5px]">
              {["Yes", "No"].map((v) => (
                <label key={v} className="radio-pill">
                  <input type="radio" name="inbali" value={v} defaultChecked={v === "Yes"} />
                  <span>{v}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="field contact-span contact-msg">
            <label htmlFor="c-msg">Message</label>
            <textarea id="c-msg" name="message" rows={2} required aria-invalid={invalid.includes("message")} aria-describedby="c-err" />
          </div>
          <div className="contact-span flex flex-wrap items-center gap-4">
            <button type="submit" className="btn btn-solid-light">
              <WhatsApp className="h-4 w-4" />
              <span className="btn-label">Send message</span>
              <Arrow />
            </button>
            <p id="c-err" role="alert" aria-live="polite" className="text-[15px] text-[var(--bone)]">{error}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
