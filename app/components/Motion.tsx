"use client";
import { useLayoutEffect } from "react";
import { gsap, ScrollTrigger, SplitText } from "./motion/gsap";
import { scenes } from "./motion/scenes";

/** Counts a figure like "$6M/year", "99.9%" or "250K+" up from zero. */
function countUp(element: HTMLElement) {
  const text = element.textContent ?? "";
  const [, prefix, digits, suffix] =
    text.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/) ?? [];
  if (!digits) return;
  const decimals = digits.split(".")[1]?.length ?? 0;
  const value = { current: 0 };
  gsap.to(value, {
    current: Number(digits),
    duration: 1.4,
    ease: "power3.out",
    onUpdate: () => {
      element.textContent = `${prefix}${value.current.toFixed(decimals)}${suffix}`;
    },
    // Always settle on the exact printed figure.
    onComplete: () => {
      element.textContent = text;
    },
  });
}

function intro() {
  const items = gsap.utils.toArray<HTMLElement>("[data-hero]");
  const title = document.querySelector<HTMLElement>(".hero-title");
  const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
  gsap.set(items, { autoAlpha: 1 });
  document.documentElement.classList.remove("js-motion");
  if (title) {
    // Split by line so the gradient span stays whole.
    const split = SplitText.create(title, { type: "lines", mask: "lines" });
    timeline.from(split.lines, {
      yPercent: 110,
      duration: 1,
      stagger: 0.1,
      ease: "power4.out",
    });
  }
  timeline.from(
    items.filter((item) => item !== title),
    { autoAlpha: 0, y: 18, duration: 0.8, stagger: 0.09 },
    0.25,
  );
  timeline.add(() => {
    document
      .querySelectorAll<HTMLElement>(".stats .count")
      .forEach((stat) => countUp(stat));
  }, 0.75);
  gsap.to(".hero-glow", {
    xPercent: (i) => (i ? -12 : 10),
    yPercent: (i) => (i ? 10 : -6),
    duration: 7,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
  });
}

function reveals() {
  gsap.set("[data-reveal]", { autoAlpha: 0, y: 28 });
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 88%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        overwrite: true,
      }),
  });
  gsap.utils.toArray<HTMLElement>(".role .count").forEach((metric) => {
    ScrollTrigger.create({
      trigger: metric,
      start: "top 85%",
      once: true,
      onEnter: () => countUp(metric),
    });
  });
}

/** Each project cover plays its entrance once, then idles only on screen. */
function covers() {
  gsap.utils.toArray<HTMLElement>("[data-scene]").forEach((visual) => {
    const make = scenes[visual.dataset.scene ?? ""];
    if (!make) return;
    const { enter, loop } = make(visual);
    let visible = false;
    enter.eventCallback("onComplete", () => {
      if (visible) loop.play();
    });
    const show = () => {
      visible = true;
      if (enter.progress() < 1) enter.play();
      else loop.play();
    };
    const hide = () => {
      visible = false;
      loop.pause();
    };
    ScrollTrigger.create({
      trigger: visual,
      start: "top 80%",
      end: "bottom top",
      onEnter: show,
      onEnterBack: show,
      onLeave: hide,
      onLeaveBack: hide,
    });
  });
}

export default function Motion() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      intro();
      reveals();
      covers();
    });
    return () => mm.revert();
  }, []);
  return null;
}
