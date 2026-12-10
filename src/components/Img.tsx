/* eslint-disable @next/next/no-img-element */
// Local responsive image: two pre-built WebP widths (see scripts/optimize-images.mjs).
// Plain <img> keeps a real srcset while Next image optimization is off (images.unoptimized).
import sizesJson from "@/lib/image-sizes.json";

type Entry = { w: number; h: number; lg?: number; sm?: number };
const SIZES = sizesJson as unknown as Record<string, Entry>;

type Props = {
  name: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

export default function Img({ name, alt, sizes = "50vw", priority = false, className, style }: Props) {
  const e = SIZES[name];
  if (!e) throw new Error(`Unknown image: ${name}`);
  const isPartner = name.startsWith("partners/");
  if (isPartner) {
    return (
      <img src={`/img/${name}.webp`} alt={alt} width={e.w} height={e.h} loading="lazy" decoding="async" className={className} style={style} />
    );
  }
  const lg = e.lg ?? e.w;
  const sm = e.sm ?? lg;
  const height = Math.round((e.h / e.w) * lg);
  return (
    <img
      src={`/img/${name}.webp`}
      srcSet={sm < lg ? `/img/${name}-sm.webp ${sm}w, /img/${name}.webp ${lg}w` : undefined}
      sizes={sizes}
      alt={alt}
      width={lg}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
      style={style}
    />
  );
}
