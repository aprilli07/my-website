import { gsap, SplitText } from "./gsap";

// Entrance and idle loops for the illustrated project covers.
export type Scene = { enter: gsap.core.Timeline; loop: gsap.core.Timeline };

const $ = (scope: Element, selector: string) =>
  Array.from(scope.querySelectorAll<HTMLElement>(selector));
const paused = (vars: gsap.TimelineVars = {}) =>
  gsap.timeline({ paused: true, ...vars });

/** Links draw across the concept map, then the recommender's route lights up. */
function graph(visual: HTMLElement): Scene {
  const enter = paused({ defaults: { ease: "power3.out" } });
  enter
    .fromTo(
      $(visual, ".graph-edges path"),
      { drawSVG: "0%" },
      {
        drawSVG: "100%",
        stagger: { each: 0.04, from: "random" },
        duration: 0.7,
        ease: "power2.inOut",
      },
    )
    .from(
      $(visual, ".graph-nodes circle"),
      {
        scale: 0,
        transformOrigin: "50% 50%",
        stagger: { each: 0.05, from: "random" },
        duration: 0.6,
        ease: "back.out(3)",
      },
      0.1,
    )
    .fromTo(
      $(visual, ".graph-route"),
      { drawSVG: "0%" },
      { drawSVG: "100%", duration: 1.2, ease: "power2.inOut" },
      0.7,
    )
    .from(
      $(visual, ".graph-label"),
      {
        x: -70,
        rotation: -14,
        autoAlpha: 0,
        duration: 0.9,
        ease: "back.out(1.6)",
      },
      0.9,
    );
  // A spark keeps travelling the route, node to node.
  const spark = $(visual, ".graph-spark");
  gsap.set(spark, { drawSVG: "0% 0%", opacity: 1 });
  const loop = paused({ repeat: -1, repeatDelay: 0.6 });
  loop
    .fromTo(
      spark,
      { drawSVG: "0% 0%" },
      { drawSVG: "88% 100%", duration: 1.8, ease: "power1.inOut" },
    )
    .to(spark, { drawSVG: "100% 100%", duration: 0.25, ease: "none" });
  return { enter, loop };
}

/** The voice waveform rises, then the price line it predicts draws in. */
function earnings(visual: HTMLElement): Scene {
  const bars = $(visual, ".earnings-wave i");
  const enter = paused({ defaults: { ease: "expo.out" } });
  enter
    .from($(visual, ".earnings-decoration"), {
      rotation: 90,
      scale: 0.4,
      autoAlpha: 0,
      duration: 1.4,
    })
    .from(
      $(visual, ".earnings-card"),
      {
        y: 190,
        rotation: -9,
        scale: 0.8,
        duration: 1.2,
        ease: "back.out(1.3)",
      },
      0.1,
    )
    .from(
      bars,
      {
        scaleY: 0,
        transformOrigin: "50% 100%",
        stagger: 0.025,
        duration: 0.6,
        ease: "back.out(2)",
      },
      0.5,
    )
    .fromTo(
      $(visual, ".earnings-line"),
      { drawSVG: "0%" },
      { drawSVG: "100%", duration: 1.2, ease: "power2.inOut" },
      0.8,
    )
    .from($(visual, ".earnings-area"), { autoAlpha: 0, duration: 0.8 }, 1.4)
    .from(
      $(visual, ".earnings-badge"),
      { scale: 0, duration: 0.5, ease: "back.out(3)" },
      1.6,
    );
  // The call keeps talking: bars rise and fall like live audio.
  const loop = paused({ repeat: -1, repeatRefresh: true });
  loop.to(bars, {
    scaleY: () => gsap.utils.random(0.35, 1.1),
    transformOrigin: "50% 100%",
    duration: 0.45,
    ease: "sine.inOut",
    stagger: { each: 0.02, from: "random" },
  });
  return { enter, loop };
}

/** Blocks pop up, roads and the river draw in, pins drop onto the map. */
function city(visual: HTMLElement): Scene {
  const enter = paused({ defaults: { ease: "power3.out" } });
  enter
    .from($(visual, ".city-buildings rect"), {
      scale: 0,
      transformOrigin: "50% 50%",
      stagger: { each: 0.025, from: "random" },
      duration: 0.5,
      ease: "back.out(2)",
    })
    .fromTo(
      $(visual, ".city-river"),
      { drawSVG: "0%" },
      { drawSVG: "100%", duration: 1.3, ease: "power2.inOut" },
      0,
    )
    .fromTo(
      $(visual, ".city-roads path"),
      { drawSVG: "0%" },
      { drawSVG: "100%", stagger: 0.08, duration: 1.1, ease: "power2.inOut" },
      0.1,
    )
    .from(
      $(visual, ".map-marker"),
      { y: -130, autoAlpha: 0, stagger: 0.18, duration: 1, ease: "bounce.out" },
      0.7,
    )
    .from(
      $(visual, ".city-label"),
      {
        x: -70,
        rotation: -14,
        autoAlpha: 0,
        duration: 0.9,
        ease: "back.out(1.6)",
      },
      0.9,
    );
  const loop = paused({ repeat: -1, repeatDelay: 1 });
  loop.fromTo(
    $(visual, ".map-marker"),
    { boxShadow: "0 0 0 0px #27392c55" },
    { boxShadow: "0 0 0 26px #27392c00", stagger: 0.35, duration: 1.5 },
  );
  return { enter, loop };
}

/** The phone swings in and a live scan beam sweeps over the fruit. */
function nutrition(visual: HTMLElement): Scene {
  const beam = $(visual, ".scan-beam");
  gsap.set(beam, { autoAlpha: 1 });
  const enter = paused({ defaults: { ease: "expo.out" } });
  enter
    .from($(visual, ".nutrition-phone"), {
      y: 300,
      rotation: 34,
      duration: 1.4,
      ease: "back.out(1.2)",
    })
    .from(
      SplitText.create($(visual, ".nutrition-word"), { type: "chars" }).chars,
      {
        yPercent: 90,
        autoAlpha: 0,
        rotation: -20,
        stagger: 0.04,
        duration: 0.8,
      },
      0.2,
    )
    .from(
      $(visual, ".orange-fruit"),
      { scale: 0, rotation: -90, duration: 1, ease: "back.out(2.2)" },
      0.6,
    )
    .from(
      $(visual, ".phone-lines i"),
      { scaleX: 0, transformOrigin: "0 50%", stagger: 0.1, duration: 0.6 },
      0.9,
    );
  const loop = paused({ repeat: -1, yoyo: true, repeatDelay: 0.25 });
  loop.fromTo(
    beam,
    { top: "8%" },
    { top: "90%", duration: 1.5, ease: "sine.inOut" },
  );
  return { enter, loop };
}

/** Mail slides in, gets labelled, and the inbox keeps quietly re-sorting. */
function mail(visual: HTMLElement): Scene {
  const rows = $(visual, ".fake-mail");
  const enter = paused({ defaults: { ease: "expo.out" } });
  enter
    .from($(visual, ".mail-decoration"), {
      rotation: -120,
      scale: 0.4,
      autoAlpha: 0,
      duration: 1.4,
    })
    .from(
      $(visual, ".mail-window"),
      { y: 190, rotation: 9, scale: 0.8, duration: 1.2, ease: "back.out(1.3)" },
      0.1,
    )
    .from(rows, { x: 170, autoAlpha: 0, stagger: 0.12, duration: 0.8 }, 0.55)
    .from(
      $(visual, ".mail-badge"),
      { scale: 0, stagger: 0.12, duration: 0.5, ease: "back.out(3)" },
      0.9,
    );
  const span = () => rows[2].offsetTop - rows[0].offsetTop;
  const swap = { duration: 0.7, ease: "power3.inOut" };
  const loop = paused({ repeat: -1, repeatDelay: 1.6 });
  loop
    .to(rows[2], { y: () => -span(), ...swap }, 0)
    .to(rows[0], { y: () => span(), ...swap }, 0)
    .to(
      $(visual, ".window-bar svg"),
      { rotation: 360, duration: 1.2, ease: "power2.inOut" },
      0,
    )
    .to(rows, { y: 0, ...swap }, 2.4);
  return { enter, loop };
}

/** Cards stand up on the board, then suspects fold down one question at a time. */
function game(visual: HTMLElement): Scene {
  const cards = $(visual, ".face-card");
  const enter = paused({ defaults: { ease: "expo.out" } });
  enter
    .from($(visual, ".guess-title"), {
      scale: 2.1,
      autoAlpha: 0,
      rotation: -28,
      duration: 0.9,
    })
    .from(
      cards,
      {
        rotationX: -105,
        transformOrigin: "50% 100%",
        transformPerspective: 500,
        stagger: { each: 0.08, from: "random" },
        duration: 0.9,
        ease: "back.out(2)",
      },
      0.2,
    );
  const loop = paused({ repeat: -1, repeatDelay: 1.4 });
  [5, 2, 7, 0].forEach((index, step) => {
    loop.to(
      cards[index],
      { rotationX: -88, duration: 0.45, ease: "power2.in" },
      step * 0.8,
    );
  });
  loop.to(
    cards,
    { rotationX: 0, duration: 0.8, ease: "back.out(2)", stagger: 0.04 },
    "+=0.9",
  );
  return { enter, loop };
}

export const scenes: Record<string, (visual: HTMLElement) => Scene> = {
  graph,
  earnings,
  city,
  nutrition,
  mail,
  game,
};
