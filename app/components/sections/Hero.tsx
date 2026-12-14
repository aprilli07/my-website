import { ArrowDown, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-glow" />
        <div className="hero-glow two" />
        <div className="hero-spotlight" />
      </div>
      <div className="container hero-inner">
        <a className="hero-pill" href="#contact" data-hero>
          <span className="status-dot live" />
          Open to new opportunities
          <b>
            Let’s talk <ArrowRight size={13} />
          </b>
        </a>
        <h1 className="hero-name" data-hero>
          April Li
        </h1>
        <p className="hero-tagline" data-hero>
          Software developer building reliable products and{" "}
          <span className="gradient-text">practical AI.</span>
        </p>
        <p className="hero-sub" data-hero>
          I’m a Computer Science student at the University of Waterloo. I’ve
          shipped cloud platforms at Ontario Power Generation, LLM pipelines at
          AuxioAI, and production web apps at Accelerate Alberta.
        </p>
        <div className="hero-actions" data-hero>
          <a className="button button-primary" href="#projects">
            View my work <ArrowRight size={16} className="nudge" />
          </a>
          <a
            className="button button-secondary"
            href="/April_Li_Resume.pdf"
            download
          >
            Download résumé <ArrowDown size={16} className="nudge-down" />
          </a>
        </div>
      </div>
    </section>
  );
}
