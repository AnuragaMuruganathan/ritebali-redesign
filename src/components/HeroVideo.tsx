"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";

// Background loop: autoplay, muted, no controls. The 6 MB file is only requested after the
// page has loaded (poster shows first). Reduced-motion visitors keep the still poster.
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(mq.matches);
    update();
    mq.addEventListener("change", update);

    const start = () => {
      const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      if (idle) idle(() => setLoad(true), { timeout: 1200 });
      else window.setTimeout(() => setLoad(true), 300);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      mq.removeEventListener("change", update);
      window.removeEventListener("load", start);
    };
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!load || still || !v) return;
    v.load();
    v.play().catch(() => {});
  }, [load, still]);

  return (
    <div className="hero-media media" aria-hidden="true">
      {still ? (
        <img src="/img/hero-poster.webp" alt="" width={1200} height={675} fetchPriority="high" />
      ) : (
        <video
          ref={ref}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster="/img/hero-poster.webp"
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
        >
          {load && <source src="/media/hero.mp4" type="video/mp4" />}
        </video>
      )}
    </div>
  );
}
