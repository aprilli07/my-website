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
            I study Computer Science at the University of Waterloo and build
            software for the real world. Across three internships, I’ve shipped
            enterprise cloud platforms at Ontario Power Generation, LLM
            pipelines at AuxioAI and a production web platform at Accelerate
            Alberta.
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
