import { ArrowDown } from "lucide-react";

const RING = "Scroll to explore • Scroll to explore • ";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-meta" data-hero>
        <span className="hero-meta-item">Software Developer</span>
        <span className="hero-meta-item">University of Waterloo — CS</span>
        <span className="hero-meta-item hero-status">
          <span className="status-dot live" /> Open to 2027 roles
        </span>
      </div>

      <h1 className="hero-name" aria-label="April Li">
        <span className="hero-word" aria-hidden="true">
          April
        </span>
        <span className="hero-word" aria-hidden="true">
          Li<span className="hero-dot">.</span>
        </span>
      </h1>

      <div className="container hero-foot">
        <p className="hero-intro" data-hero>
          I build reliable products, cloud platforms and{" "}
          <em>practical AI</em> — software that makes everyday work measurably
          better.
        </p>
        <a
          className="hero-ring"
          href="#about"
          aria-label="Scroll to introduction"
          data-hero
          data-magnetic
        >
          <svg viewBox="0 0 120 120" className="hero-ring-text">
            <defs>
              <path
                id="ring-path"
                d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"
              />
            </defs>
            <text>
              <textPath href="#ring-path" textLength="287" lengthAdjust="spacing">{RING}</textPath>
            </text>
          </svg>
          <ArrowDown size={20} className="hero-ring-arrow" />
        </a>
      </div>
    </section>
  );
}
