import {
  ArrowUpRight,
  Github,
  ScanLine,
  Leaf,
  Mail,
  Sparkles,
  MapPin,
} from "lucide-react";
const projects = [
  {
    title: "Tangent",
    category: "AI / CONTENT DISCOVERY",
    description:
      "Follow the rabbit hole. An AI content discovery engine that maps 200K concepts and recommends where your curiosity should go next.",
    tech: [
      "Java",
      "Spring Boot",
      "Python",
      "FastAPI",
      "Kafka",
      "PostgreSQL",
      "pgvector",
      "LightGBM",
      "Terraform",
      "EC2",
      "S3",
      "Docker",
      "React Native",
    ],
    github: "https://github.com/aprilli07/tangent",
    visual: "graph",
  },
  {
    title: "Earnings Voice Alpha",
    category: "ML / STOCK RETURN PREDICTION",
    description:
      "Listen between the lines. Turning how executives sound on earnings calls into signals for predicting stock returns.",
    tech: [
      "Python",
      "PyTorch",
      "Whisper",
      "pyannote",
      "openSMILE",
      "FinBERT",
      "LightGBM",
      "DuckDB",
      "PyArrow",
      "FFmpeg",
      "pytest",
    ],
    github: "https://github.com/aprilli07/earnings-voice-alpha",
    visual: "earnings",
  },
  {
    title: "CityWatch",
    category: "AI / HACKCANADA 2026",
    description:
      "A smarter lens on the city. AI-powered infrastructure monitoring and prediction, built for the places we call home.",
    tech: [
      "Python",
      "TypeScript",
      "React Native",
      "TensorFlow",
      "Keras",
      "scikit-learn",
      "OpenCV",
      "FastAPI",
      "PostgreSQL",
      "GeoPandas",
      "PostGIS",
    ],
    github: "https://github.com/aprilli07/CityWatch",
    visual: "city",
  },
  {
    title: "NutriLens",
    category: "MOBILE / TECHNOVA 2025",
    description:
      "Know what’s on your plate. A barcode-scanning mobile app that checks food against your dietary needs, built with a team of four.",
    tech: [
      "React Native",
      "TypeScript",
      "Expo",
      "Node.js",
      "MySQL",
      "Gemini API",
    ],
    github: "https://github.com/aprilli07/NutriLens",
    visual: "nutrition",
  },
  {
    title: "MailGest",
    category: "AI / PRODUCTIVITY",
    description:
      "Less inbox. More clarity. An AI-powered web app that summarizes your emails and sorts them by priority.",
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "GCP",
      "Gemini API",
      "OAuth",
    ],
    github: "https://github.com/aprilli07/MailGest",
    link: "https://mail-gest.vercel.app/",
    visual: "mail",
  },
  {
    title: "Guess Who",
    category: "JAVA / A LITTLE NOSTALGIA",
    description:
      "A familiar game, built from scratch. Bringing the classic character-guessing board game to the desktop.",
    tech: ["Java", "Swing", "AWT"],
    github: "https://github.com/aprilli07/GuessWho",
    visual: "game",
  },
];
const ROADS = [
  "M-20 90 620 270",
  "M70-20 250 370",
  "M400-20 340 370",
  "M-20 290 620 30",
];
// Tangent's concept graph: nodes, the links between them, and one route
// (by node index) that the recommender follows.
const GRAPH_NODES = [
  [60, 160],
  [160, 200],
  [80, 290],
  [240, 105],
  [270, 255],
  [350, 55],
  [370, 175],
  [430, 295],
  [480, 110],
  [545, 215],
  [560, 45],
  [190, 320],
];
const GRAPH_EDGES = [
  [0, 1],
  [0, 3],
  [1, 2],
  [1, 4],
  [1, 3],
  [2, 11],
  [3, 5],
  [3, 6],
  [4, 6],
  [4, 11],
  [4, 7],
  [5, 8],
  [5, 10],
  [6, 8],
  [6, 7],
  [7, 9],
  [8, 9],
  [8, 10],
];
const GRAPH_ROUTE = [0, 3, 6, 8, 9];
const routePath = GRAPH_ROUTE.map(
  (node, i) => `${i ? "L" : "M"}${GRAPH_NODES[node].join(" ")}`,
).join("");
// A fixed, natural-looking voice waveform (no randomness, so SSR matches).
const WAVE = [
  28, 46, 62, 40, 75, 90, 58, 34, 52, 80, 96, 70, 44, 30, 56, 84, 66, 38, 50,
  72, 92, 60, 36, 48, 68, 54, 32, 26,
];
function ProjectVisual({ type, index }: { type: string; index: number }) {
  const caption = (
    <span className="visual-caption">
      CONCEPT VISUAL / {String(index + 1).padStart(2, "0")}
    </span>
  );
  if (type === "graph")
    return (
      <div
        className="project-visual graph-visual"
        data-scene="graph"
        aria-hidden="true"
      >
        <div className="graph-map">
          <svg viewBox="0 0 600 350">
            <g className="graph-edges" stroke="#7fae9c" strokeWidth="2">
              {GRAPH_EDGES.map(([a, b]) => (
                <path
                  key={`${a}-${b}`}
                  d={`M${GRAPH_NODES[a].join(" ")}L${GRAPH_NODES[b].join(" ")}`}
                />
              ))}
            </g>
            <path
              className="graph-route"
              d={routePath}
              fill="none"
              stroke="#1f3b33"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="graph-spark"
              d={routePath}
              fill="none"
              stroke="#f4fbf7"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <g className="graph-nodes">
              {GRAPH_NODES.map(([x, y], i) => {
                const onRoute = GRAPH_ROUTE.includes(i);
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r={onRoute ? 12 : 8}
                    fill={onRoute ? "#1f3b33" : "#f4fbf7"}
                    stroke="#1f3b33"
                    strokeWidth={onRoute ? 0 : 2}
                  />
                );
              })}
            </g>
          </svg>
        </div>
        <div className="visual-floating graph-label">
          <span className="visual-logo">
            <span className="status-dot" /> tangent
          </span>
          <span>WHERE CURIOSITY LEADS NEXT.</span>
        </div>
        {caption}
      </div>
    );
  if (type === "earnings")
    return (
      <div
        className="project-visual earnings-visual"
        data-scene="earnings"
        aria-hidden="true"
      >
        <div className="earnings-decoration">$</div>
        <div className="earnings-card">
          <div className="earnings-head">
            <span>
              <i className="earnings-live" /> EARNINGS CALL / Q3
            </span>
            <b>VOICE → SIGNAL</b>
          </div>
          <div className="earnings-wave">
            {WAVE.map((height, i) => (
              <i key={i} style={{ height: `${height}%` }} />
            ))}
          </div>
          <svg
            className="earnings-chart"
            viewBox="0 0 300 80"
            preserveAspectRatio="none"
          >
            <path
              className="earnings-area"
              d="M0 64 30 58 60 62 90 48 120 52 150 38 180 42 210 26 240 30 270 14 300 10V80H0Z"
              fill="#e9cf87"
            />
            <path
              className="earnings-line"
              d="M0 64 30 58 60 62 90 48 120 52 150 38 180 42 210 26 240 30 270 14 300 10"
              fill="none"
              stroke="#4b3a12"
              strokeWidth="2.5"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <span className="earnings-badge">How it sounds ↗ what it does</span>
        </div>
        {caption}
      </div>
    );
  if (type === "city")
    return (
      <div
        className="project-visual city-visual"
        data-scene="city"
        aria-hidden="true"
      >
        <div className="city-map">
          <svg viewBox="0 0 600 350">
            {["#b3b7a8", "#f3f1e6"].map((stroke, layer) => (
              <g
                className="city-roads"
                fill="none"
                stroke={stroke}
                strokeWidth={layer ? 12 : 18}
                key={stroke}
              >
                {ROADS.map((road) => (
                  <path d={road} key={road} />
                ))}
              </g>
            ))}
            <path
              className="city-river"
              d="M0 160q140 110 300 15T600 230"
              fill="none"
              stroke="#94ad97"
              strokeWidth="38"
            />
            <g className="city-buildings" fill="#a9ae9c">
              {Array.from({ length: 16 }, (_, i) => (
                <rect
                  key={i}
                  x={35 + (i % 4) * 150}
                  y={25 + Math.floor(i / 4) * 85}
                  width="42"
                  height="25"
                  rx="3"
                  transform={`rotate(16 ${55 + (i % 4) * 150} ${40 + Math.floor(i / 4) * 85})`}
                />
              ))}
            </g>
          </svg>
          <span className="map-marker marker-one">
            <MapPin size={20} />
          </span>
          <span className="map-marker marker-two">
            <MapPin size={17} />
          </span>
          <span className="map-marker marker-three">
            <MapPin size={17} />
          </span>
        </div>
        <div className="visual-floating city-label">
          <span className="visual-logo">
            <span className="status-dot" /> CityWatch
          </span>
          <span>BETTER DATA. BETTER CITIES.</span>
        </div>
        {caption}
      </div>
    );
  if (type === "nutrition")
    return (
      <div
        className="project-visual nutrition-visual"
        data-scene="nutrition"
        aria-hidden="true"
      >
        <span className="nutrition-word">
          good
          <br />
          <i>for you.</i>
        </span>
        <div className="nutrition-phone">
          <div className="phone-notch" />
          <div className="phone-logo">
            <Leaf size={15} /> NutriLens
          </div>
          <div className="scan-window">
            <div className="orange-fruit">
              <span />
            </div>
            <ScanLine className="scan-frame" size={114} strokeWidth={0.6} />
            <span className="scan-beam" />
          </div>
          <span className="phone-small">A FRESH PERSPECTIVE</span>
          <strong>Food, understood.</strong>
          <div className="phone-lines">
            <i />
            <i />
            <i />
          </div>
          <span className="scan-button">
            Scan. Learn. Enjoy. <ArrowUpRight size={12} />
          </span>
        </div>
        {caption}
      </div>
    );
  if (type === "mail")
    return (
      <div
        className="project-visual mail-visual"
        data-scene="mail"
        aria-hidden="true"
      >
        <div className="mail-decoration">@</div>
        <div className="mail-window">
          <div className="window-bar">
            <span />
            <span />
            <span />
            <b>mailgest</b>
            <Sparkles size={13} />
          </div>
          <div className="mail-window-body">
            <p>
              Your inbox, <i>with perspective.</i>
            </p>
            {[
              "The important stuff",
              "A little inspiration",
              "Everything else",
            ].map((line, i) => (
              <div className="fake-mail" key={line}>
                <span>
                  <Mail size={14} />
                </span>
                <div>
                  <strong>{line}</strong>
                  <i />
                </div>
                <span className="mail-badge">
                  {["Focus", "Read", "Sorted"][i]}
                </span>
              </div>
            ))}
          </div>
        </div>
        {caption}
      </div>
    );
  return (
    <div
      className="project-visual game-visual"
      data-scene="game"
      aria-hidden="true"
    >
      <div className="guess-title">
        GUESS <i>WHO?</i>
        <span>ONE QUESTION AT A TIME.</span>
      </div>
      <div className="face-grid">
        {Array.from({ length: 8 }, (_, i) => (
          <div className={`face-card face-${i}`} key={i}>
            <div className="face-hair" />
            <div className="face-head">
              <span className="face-eyes">• •</span>
              <span className="face-mouth" />
            </div>
            <div className="face-shirt" />
            <span className="face-card-label">
              {["?", "?", "?", "?", "?", "?", "?", "?"][i]}
            </span>
          </div>
        ))}
      </div>
      {caption}
    </div>
  );
}
export default function Projects() {
  return (
    <section id="projects" className="projects">
      <svg
        className="edge"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 0H100V0Q50 0 0 0Z" />
      </svg>
      <div className="section-top" data-reveal>
        <span className="eyebrow">02 / SELECTED WORK</span>
        <span className="eyebrow">CURIOSITY, PUT INTO PRACTICE.</span>
      </div>
      <div className="projects-rail">
        <div className="section-heading" data-reveal>
          <h2>
            Made to solve.
            <br />
            <span className="serif">Built to explore.</span>
          </h2>
          <a
            className="text-link"
            href="https://github.com/aprilli07"
            target="_blank"
            rel="noopener noreferrer"
          >
            More on GitHub <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="projects-grid">
          {projects.map((project, i) => (
            <article className="project-card" key={project.title} data-reveal>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-visual-link"
                aria-label={`Explore ${project.title} on GitHub`}
              >
                <ProjectVisual type={project.visual} index={i} />
                <span className="project-open">
                  <ArrowUpRight size={24} />
                </span>
              </a>
              <div className="project-meta">
                <span className="eyebrow">{project.category}</span>
                <span className="eyebrow">0{i + 1}</span>
              </div>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-footer">
                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source code`}
                  >
                    <Github size={17} />
                  </a>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="rail-hud" aria-hidden="true">
        <span className="rail-count">
          <b>01</b> / {String(projects.length).padStart(2, "0")}
        </span>
        <div className="rail-bar">
          <i />
        </div>
        <span>KEEP SCROLLING →</span>
      </div>
    </section>
  );
}
