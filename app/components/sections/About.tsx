import { stats } from "@/content";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about-grid">
        <p className="label">
          <span>(01)</span> About
        </p>
        <div>
          <p className="about-text">
            I’m a Computer Science student at the University of Waterloo who
            turns messy, real-world problems into software people rely on —
            from cloud platforms at Ontario Power Generation to LLM pipelines at
            AuxioAI.
          </p>
          <dl className="stats">
            {stats.map((stat) => (
              <div className="stat" key={stat.value}>
                <dt className="stat-value">
                  <span className="count">{stat.value}</span>
                </dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
