// Shown only while html.js-motion is set; the intro timeline counts it up and
// lifts it away.
export default function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader-top">
        <span>April Li</span>
        <span>Portfolio — 2026</span>
      </div>
      <div className="preloader-words">
        {["Reliable", "products,", "practical", "AI."].map((word) => (
          <span className="preloader-word" key={word}>
            <span>{word}</span>
          </span>
        ))}
      </div>
      <div className="preloader-bottom">
        <span className="preloader-count">
          <span className="preloader-num">0</span>
        </span>
        <span className="preloader-bar">
          <i />
        </span>
      </div>
    </div>
  );
}
