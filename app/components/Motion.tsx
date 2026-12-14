"use client";
import { useLayoutEffect } from "react";
import { gsap, ScrollTrigger, SplitText } from "./motion/gsap";
import { scenes } from "./motion/scenes";

const $$ = <T extends Element = HTMLElement>(
  selector: string,
  scope?: Element,
) => gsap.utils.toArray<T>(selector, scope);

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
    duration: 1.6,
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

/** The name flips up letter by letter, then everything else follows in. */
function intro() {
  const items = $$("[data-hero]");
  const name = document.querySelector<HTMLElement>(".hero-name");
  const tagline = document.querySelector<HTMLElement>(".hero-tagline");
  gsap.set(items, { autoAlpha: 1 });
  document.documentElement.classList.remove("js-motion");

  const timeline = gsap.timeline({ defaults: { ease: "expo.out" } });
  timeline.from(".site-header", { yPercent: -100, duration: 1.2 }, 0.2);
  if (name) {
    const split = SplitText.create(name, { type: "chars" });
    timeline.from(
      split.chars,
      {
        yPercent: 90,
        rotationX: -100,
        autoAlpha: 0,
        filter: "blur(12px)",
        transformOrigin: "50% 100% -40px",
        transformPerspective: 700,
        duration: 1.5,
        stagger: 0.07,
      },
      0,
    );
  }
  timeline
    .from(
      ".hero-pill",
      { y: -30, scale: 0.8, autoAlpha: 0, duration: 1.1, ease: "back.out(2)" },
      0.35,
    )
    .from(
      tagline,
      { y: 40, autoAlpha: 0, filter: "blur(14px)", duration: 1.3 },
      0.55,
    )
    .from(
      [".hero-sub", ".hero-actions"],
      { y: 40, autoAlpha: 0, duration: 1.2, stagger: 0.12 },
      0.75,
    )
    .from(
      ".hero-glow",
      { scale: 0.3, autoAlpha: 0, duration: 2.4, stagger: 0.2 },
      0,
    )
    .from(
      ".hero-grid",
      { autoAlpha: 0, scale: 1.3, duration: 2.2, ease: "power2.out" },
      0,
    );

  // The glows drift, and the whole hero sinks away as you scroll past it.
  gsap.to(".hero-glow", {
    xPercent: (i) => (i ? -18 : 14),
    yPercent: (i) => (i ? 16 : -10),
    duration: 6,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
  });
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    })
    .to(".hero-name", { yPercent: 40, scale: 0.86, ease: "none" }, 0)
    .to(".hero-inner", { y: 140, autoAlpha: 0, ease: "none" }, 0)
    .to(".hero-bg", { yPercent: 35, ease: "none" }, 0);
}

/** A soft light that follows the pointer around the hero. */
function spotlight() {
  const hero = document.querySelector<HTMLElement>(".hero");
  const light = document.querySelector<HTMLElement>(".hero-spotlight");
  if (!hero || !light) return;
  const x = gsap.quickTo(light, "x", { duration: 0.8, ease: "power3.out" });
  const y = gsap.quickTo(light, "y", { duration: 0.8, ease: "power3.out" });
  const move = (event: PointerEvent) => {
    const box = hero.getBoundingClientRect();
    x(event.clientX - box.left);
    y(event.clientY - box.top);
  };
  const enter = () => gsap.to(light, { opacity: 1, duration: 0.6 });
  const leave = () => gsap.to(light, { opacity: 0, duration: 0.6 });
  hero.addEventListener("pointermove", move);
  hero.addEventListener("pointerenter", enter);
  hero.addEventListener("pointerleave", leave);
  return () => {
    hero.removeEventListener("pointermove", move);
    hero.removeEventListener("pointerenter", enter);
    hero.removeEventListener("pointerleave", leave);
  };
}

/** Section titles rise word by word from behind a mask. */
function headers() {
  $$(".section-header").forEach((header) => {
    const title = header.querySelector("h2");
    const timeline = gsap.timeline({
      defaults: { ease: "expo.out" },
      scrollTrigger: { trigger: header, start: "top 80%", once: true },
    });
    if (title) {
      const split = SplitText.create(title, { type: "words", mask: "words" });
      timeline.from(split.words, {
        yPercent: 120,
        rotation: 6,
        duration: 1.3,
        stagger: 0.08,
      });
    }
    timeline.from(
      $$(".eyebrow, .lead, .text-link", header),
      { y: 30, autoAlpha: 0, duration: 1, stagger: 0.1 },
      0.1,
    );
  });
}

/** Roles rise in one by one while a line fills down the timeline. */
function experience() {
  gsap.from(".roles-line i", {
    scaleY: 0,
    ease: "none",
    scrollTrigger: {
      trigger: ".roles",
      start: "top 65%",
      end: "bottom 65%",
      scrub: 0.6,
    },
  });
  $$(".role").forEach((role) => {
    const timeline = gsap.timeline({
      defaults: { ease: "expo.out" },
      scrollTrigger: { trigger: role, start: "top 82%", once: true },
    });
    timeline
      .from(role, {
        y: 140,
        autoAlpha: 0,
        scale: 0.9,
        rotationX: 14,
        transformOrigin: "50% 0%",
        transformPerspective: 1400,
        duration: 1.4,
      })
      .from(
        role.querySelector(".company-badge"),
        { scale: 0, rotation: -120, duration: 1, ease: "back.out(2.2)" },
        0.25,
      )
      .from(
        $$(".role-company, .role-dates, .role-kind, .role-title", role),
        { x: -40, autoAlpha: 0, duration: 1, stagger: 0.07 },
        0.3,
      )
      .from(
        $$("li", role),
        { x: 60, autoAlpha: 0, duration: 1, stagger: 0.09 },
        0.45,
      )
      .from(
        $$(".chip", role),
        {
          scale: 0.4,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.035,
          ease: "back.out(2.5)",
        },
        0.7,
      )
      .add(() => $$(".count", role).forEach(countUp), 0.6);
  });
}

/** Cards flip up in turn, their covers drift as you scroll, and tilt on hover. */
function projects(finePointer: boolean) {
  const cleanups: (() => void)[] = [];
  $$(".project-card").forEach((card, i) => {
    gsap.from(card, {
      y: 180,
      autoAlpha: 0,
      rotationX: -22,
      scale: 0.88,
      transformOrigin: "50% 100%",
      transformPerspective: 1200,
      duration: 1.5,
      delay: (i % 2) * 0.15,
      ease: "expo.out",
      scrollTrigger: { trigger: card, start: "top 90%", once: true },
    });
    const cover = card.querySelector(".project-cover");
    const visual = card.querySelector(".project-visual");
    if (cover && visual)
      gsap.fromTo(
        visual,
        { yPercent: -8, scale: 1.18 },
        {
          yPercent: 8,
          scale: 1.18,
          ease: "none",
          scrollTrigger: {
            trigger: cover,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    if (!finePointer) return;
    const rotateX = gsap.quickTo(card, "rotationX", {
      duration: 0.6,
      ease: "power3.out",
    });
    const rotateY = gsap.quickTo(card, "rotationY", {
      duration: 0.6,
      ease: "power3.out",
    });
    gsap.set(card, { transformPerspective: 1100 });
    const move = (event: PointerEvent) => {
      const box = card.getBoundingClientRect();
      rotateY(((event.clientX - box.left) / box.width - 0.5) * 8);
      rotateX(-((event.clientY - box.top) / box.height - 0.5) * 8);
    };
    const leave = () => {
      rotateX(0);
      rotateY(0);
    };
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerleave", leave);
    cleanups.push(() => {
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerleave", leave);
    });
  });
  return () => cleanups.forEach((cleanup) => cleanup());
}

/** Each project cover plays its entrance once, then idles only on screen. */
function covers() {
  $$("[data-scene]").forEach((visual) => {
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
      start: "top 75%",
      end: "bottom top",
      onEnter: show,
      onEnterBack: show,
      onLeave: hide,
      onLeaveBack: hide,
    });
  });
}

/** The contact panel opens out to full width as it scrolls into view. */
function contact() {
  const panel = document.querySelector<HTMLElement>(".contact-panel");
  if (!panel) return;
  gsap.fromTo(
    panel,
    { clipPath: "inset(8% 12% 8% 12% round 48px)" },
    {
      clipPath: "inset(0% 0% 0% 0% round 28px)",
      ease: "none",
      scrollTrigger: {
        trigger: panel,
        start: "top bottom",
        end: "top 35%",
        scrub: 0.6,
      },
    },
  );
  const title = panel.querySelector("h2");
  const timeline = gsap.timeline({
    defaults: { ease: "expo.out" },
    scrollTrigger: { trigger: panel, start: "top 60%", once: true },
  });
  if (title) {
    const split = SplitText.create(title, { type: "words", mask: "words" });
    timeline.from(split.words, {
      yPercent: 120,
      rotation: 6,
      duration: 1.3,
      stagger: 0.07,
    });
  }
  timeline
    .from(
      $$(".eyebrow, .lead, .email-row, .contact-links a", panel),
      { y: 30, autoAlpha: 0, duration: 1, stagger: 0.08 },
      0.15,
    )
    .from(
      panel.querySelector(".contact-form"),
      {
        x: 80,
        autoAlpha: 0,
        rotationY: -12,
        transformPerspective: 1200,
        duration: 1.4,
      },
      0.2,
    )
    .from(
      $$(".contact-form label, .contact-form .button", panel),
      { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.08 },
      0.45,
    );
}

function footer() {
  gsap.from($$(".footer-top > *, .footer-bottom"), {
    y: 40,
    autoAlpha: 0,
    duration: 1,
    stagger: 0.1,
    ease: "expo.out",
    scrollTrigger: { trigger: ".footer", start: "top 92%", once: true },
  });
}

export default function Motion() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        fine: "(pointer: fine)",
      },
      (context) => {
        const { motion, fine } = context.conditions ?? {};
        if (!motion) return;
        intro();
        headers();
        experience();
        covers();
        contact();
        footer();
        const cleanups = [
          projects(Boolean(fine)),
          fine ? spotlight() : undefined,
        ];
        return () => cleanups.forEach((cleanup) => cleanup?.());
      },
    );
    return () => mm.revert();
  }, []);
  return null;
}
