import { ArrowUpRight, ScanLine, Leaf, Mail, Sparkles, MapPin } from "lucide-react";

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
export default function ProjectVisual({ type }: { type: string }) {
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
    </div>
  );
}
