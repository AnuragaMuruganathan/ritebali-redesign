// Kinetic heading: each word rises inside its own mask (stays within its line box).
type Props = {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** "load" = CSS animation on page load (hero); "scroll" = GSAP on scroll (Motion.tsx) */
  mode?: "load" | "scroll";
  id?: string;
};

export default function Split({ text, as: Tag = "h2", className = "", mode = "scroll", id }: Props) {
  const words = text.split(" ");
  return (
    <Tag id={id} className={`display ${className}`} data-split={mode === "scroll" ? "" : undefined} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="wm">
            <span style={{ "--i": i } as React.CSSProperties}>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
