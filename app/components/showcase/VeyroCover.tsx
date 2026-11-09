type VeyroCoverProps = {
  tone?: "plate" | "statement";
};

/** Typographic plate for the VÉYRO concept — not a screenshot of a shop. */
export default function VeyroCover({ tone = "plate" }: VeyroCoverProps) {
  return (
    <div className={`veyro-cover veyro-cover--${tone}`} aria-hidden>
      <p className="veyro-cover-mark">VÉYRO</p>
      <span className="veyro-cover-rule" />
      <p className="veyro-cover-line">Form. Without noise.</p>
    </div>
  );
}
