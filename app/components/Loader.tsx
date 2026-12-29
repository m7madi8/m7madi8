import HroubGlyph from "./HroubGlyph";
import "./hroub-loader.css";

/** Short, calm fallback for route loading; never replay the full intro here. */
export default function Loader() {
  return (
    <div className="hroub-route-loader" role="status" aria-label="Loading page">
      <HroubGlyph className="hroub-route-loader-mark" />
    </div>
  );
}
