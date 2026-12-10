/* eslint-disable @next/next/no-img-element */
import { NAV, EMAIL, INSTAGRAM, LINKEDIN } from "@/lib/content";
import { Instagram, LinkedIn } from "./Icons";
import FooterHeight from "./FooterHeight";

export default function Footer() {
  return (
    <footer id="site-footer" className="site-footer">
      <FooterHeight />
      <div className="wrap bar-inner footer-row">
        <a href="#home" aria-label="RITE Bali, back to top" className="logo-link">
          <img src="/img/logo.png" alt="RITE" width={480} height={160} loading="lazy" className="h-[30px] w-auto" />
        </a>
        <nav aria-label="Footer" className="footer-nav">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="nav-link u-link">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-[5px]">
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="icon-btn"><Instagram className="h-5 w-5" /></a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-btn"><LinkedIn className="h-5 w-5" /></a>
        </div>
      </div>
      <div className="wrap bar-inner footer-meta">
        <p>Jl. Pantai Pererenan No.158, Badung, Bali</p>
        <a href={`mailto:${EMAIL}`} className="u-link">{EMAIL}</a>
        <p>RITE Bali 2026</p>
      </div>
    </footer>
  );
}
