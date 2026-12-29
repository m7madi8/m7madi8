import Link from "next/link";
import type { CSSProperties } from "react";
import HroubGlyph, { type HroubGlyphVariant } from "./HroubGlyph";
import "./brand-mark.css";

export type BrandMarkTone = "light" | "dark" | "gray" | "inherit";
export type BrandMarkSize = "xs" | "sm" | "md" | "lg" | "xl" | "display";

type BrandMarkProps = {
  href?: string | null;
  tone?: BrandMarkTone;
  size?: BrandMarkSize;
  variant?: HroubGlyphVariant;
  animate?: boolean;
  className?: string;
  style?: CSSProperties;
  "aria-label"?: string;
};

/** HROUB: standalone symbol for chrome, wordmark for the display signature. */
export default function BrandMark({
  href = "/",
  tone = "light",
  size = "md",
  variant = size === "display" ? "wordmark" : "symbol",
  animate = true,
  className = "",
  style,
  "aria-label": ariaLabel = href ? "HROUB — Home" : "HROUB",
}: BrandMarkProps) {
  const classes = [
    "brand-mark",
    `brand-mark--${tone}`,
    `brand-mark--${size}`,
    `brand-mark--${variant}`,
    animate ? "brand-mark--animate" : "",
    className,
  ].filter(Boolean).join(" ");

  const glyph = <HroubGlyph variant={variant} className="brand-mark-glyph" />;

  if (href) {
    return (
      <Link href={href} className={classes} style={style} aria-label={ariaLabel} data-cursor>
        {glyph}
      </Link>
    );
  }

  return (
    <span className={classes} style={style} aria-label={ariaLabel} role="img">
      {glyph}
    </span>
  );
}
