"use client";
import { useLayoutEffect } from "react";
import { gsap, ScrollTrigger, SplitText } from "./motion/gsap";
import { scenes, type Scene } from "./motion/scenes";

type Cleanup = () => void;

const $$ = <T extends Element = HTMLElement>(
  selector: string,
  scope?: Element,
) => gsap.utils.toArray<T>(selector, scope);

/** Adds a listener and hands back the function that removes it. */
function listen<K extends keyof HTMLElementEventMap>(
  target: HTMLElement,
  type: K,
  handler: (event: HTMLElementEventMap[K]) => void,
): Cleanup {
  target.addEventListener(type, handler);
  return () => target.removeEventListener(type, handler);
}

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

/** Rises a heading word by word from behind a mask. */
function riseWords(element: Element | null, timeline: gsap.core.Timeline) {
  if (!element) return;
  const split = SplitText.create(element, { type: "words", mask: "words" });
  timeline.from(split.words, {
    yPercent: 120,
    rotation: 6,
    duration: 1.3,
    stagger: 0.07,
  });
}

/** The name flips up letter by letter, then everything else follows in. */
function intro() {
  const items = $$("[data-hero]");
  const name = document.querySelector<HTMLElement>(".hero-name");
  gsap.set(items, { autoAlpha: 1 });
  document.documentElement.classList.remove("js-motion");

  const chars = name
    ? (SplitText.create(name, { type: "chars" }).chars as HTMLElement[])
    : [];
  gsap
    .timeline({ defaults: { ease: "expo.out" } })
    .from(".site-header", { yPercent: -100, duration: 1.2 }, 0.2)
    .from(
      chars,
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
    )
    .from(
      ".hero-pill",
      { y: -30, scale: 0.8, autoAlpha: 0, duration: 1.1, ease: "back.out(2)" },
      0.35,
    )
    .from(
      ".hero-tagline",
      { y: 40, autoAlpha: 0, filter: "blur(14px)", duration: 1.3 },
      0.55,
    )
    .from(".hero-actions", { y: 40, autoAlpha: 0, duration: 1.2 }, 0.8)
    .from(".scroll-cue", { y: -20, autoAlpha: 0, duration: 1 }, 1.2)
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
    .to(".hero-bg", { yPercent: 35, ease: "none" }, 0)
    .to(".scroll-cue", { autoAlpha: 0, ease: "none", duration: 0.2 }, 0);
  return chars;
}

/** Letters of the name swell toward the pointer, like a dock. */
function proximity(chars: HTMLElement[]): Cleanup | undefined {
  const hero = document.querySelector<HTMLElement>(".hero");
  const light = document.querySelector<HTMLElement>(".hero-spotlight");
  if (!hero || !light) return;
  const lightX = gsap.quickTo(light, "x", {
    duration: 0.8,
    ease: "power3.out",
  });
  const lightY = gsap.quickTo(light, "y", {
    duration: 0.8,
    ease: "power3.out",
  });
  let centers: { x: number; y: number }[] = [];
  const measure = () => {
    centers = chars.map((char) => {
      const box = char.getBoundingClientRect();
      return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    });
  };
  const offs = [
    listen(hero, "pointerenter", () => {
      measure();
      gsap.to(light, { opacity: 1, duration: 0.6 });
    }),
    listen(hero, "pointermove", (event) => {
      const box = hero.getBoundingClientRect();
      lightX(event.clientX - box.left);
      lightY(event.clientY - box.top);
      chars.forEach((char, i) => {
        const center = centers[i];
        if (!center) return;
        const distance = Math.hypot(
          event.clientX - center.x,
          event.clientY - center.y,
        );
        const pull = Math.max(0, 1 - distance / 280);
        gsap.to(char, {
          fontWeight: 600 + 300 * pull,
          yPercent: -8 * pull,
          duration: 0.5,
          ease: "power3.out",
          overwrite: "auto",
        });
      });
    }),
    listen(hero, "pointerleave", () => {
      gsap.to(light, { opacity: 0, duration: 0.6 });
      gsap.to(chars, {
        fontWeight: 600,
        yPercent: 0,
        duration: 0.8,
        ease: "elastic.out(1, 0.5)",
        overwrite: "auto",
      });
    }),
  ];
  return () => offs.forEach((off) => off());
}

/** The introduction darkens word by word as you read down it. */
function about() {
  const text = document.querySelector(".about-text");
  if (!text) return;
  const split = SplitText.create(text, { type: "words" });
  gsap.fromTo(
    split.words,
    { color: "#cdd1d9" },
    {
      color: "#0b0d12",
      stagger: 0.1,
      ease: "none",
      scrollTrigger: {
        trigger: text,
        start: "top 78%",
        end: "bottom 45%",
        scrub: true,
      },
    },
  );
  gsap.from(".about .eyebrow", {
    y: 24,
    autoAlpha: 0,
    duration: 1,
    ease: "expo.out",
    scrollTrigger: {
      trigger: ".about",
      start: "top 80%",
      toggleActions: "play none none none",
    },
  });
}

function headers() {
  $$(".section-header").forEach((header) => {
    const timeline = gsap.timeline({
      defaults: { ease: "expo.out" },
      scrollTrigger: {
        trigger: header,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });
    riseWords(header.querySelector("h2"), timeline);
    timeline.from(
      $$(".eyebrow, .lead, .text-link", header),
      { y: 30, autoAlpha: 0, duration: 1, stagger: 0.1 },
      0.1,
    );
  });
}

/** Each role rises in; on roomy screens the next one stacks over it. */
function experience(stack: boolean) {
  const roles = $$(".role");
  roles.forEach((role) => {
    gsap
      .timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: {
          trigger: role,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      })
      .from(role, {
        y: 140,
        autoAlpha: 0,
        rotationX: 14,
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
  if (!stack) return;
  roles.slice(0, -1).forEach((role, i) => {
    gsap.to(role, {
      scale: 0.93,
      "--shade": 0.06,
      ease: "none",
      scrollTrigger: {
        trigger: roles[i + 1],
        start: "top bottom",
        end: `top ${96 + (i + 1) * 20}px`,
        scrub: true,
      },
    });
  });
}

/** Starts a cover's entrance once, and keeps its idle loop to when it's seen. */
function controlScene(visual: HTMLElement) {
  const make = scenes[visual.dataset.scene ?? ""];
  if (!make) return;
  const { enter, loop }: Scene = make(visual);
  let active = false;
  enter.eventCallback("onComplete", () => {
    if (active) loop.play();
  });
  return {
    play() {
      active = true;
      if (enter.progress() < 1) enter.play();
      else loop.play();
    },
    pause() {
      active = false;
      loop.pause();
    },
  };
}

/** Rows reveal as they arrive and lean with scroll speed. */
function projectRows(): Cleanup {
  $$(".project-row").forEach((row) => {
    const timeline = gsap.timeline({
      defaults: { ease: "expo.out" },
      scrollTrigger: {
        trigger: row,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
    const title = row.querySelector("h3 a");
    if (title) {
      const split = SplitText.create(title, { type: "chars", mask: "chars" });
      timeline.from(split.chars, {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.025,
      });
    }
    timeline
      .from(
        $$(".project-num, .project-main p, .project-side > *", row),
        { y: 30, autoAlpha: 0, duration: 1, stagger: 0.08 },
        0.1,
      )
      .from(
        $$(".chip", row),
        {
          y: 16,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.025,
          ease: "back.out(2)",
        },
        0.35,
      );
  });
  const lean = gsap.quickTo(".project-main", "skewY", {
    duration: 0.5,
    ease: "power3.out",
  });
  ScrollTrigger.create({
    trigger: ".project-list",
    start: "top bottom",
    end: "bottom top",
    onUpdate: (self) =>
      lean(gsap.utils.clamp(-3, 3, self.getVelocity() / -400)),
    onToggle: () => lean(0),
  });
  const settle = () => lean(0);
  ScrollTrigger.addEventListener("scrollEnd", settle);
  return () => ScrollTrigger.removeEventListener("scrollEnd", settle);
}

/** Touch / small screens: each row's cover plays inline as it appears. */
function inlineCovers() {
  $$(".project-row-cover [data-scene]").forEach((visual) => {
    const scene = controlScene(visual);
    if (!scene) return;
    gsap.from(visual.parentElement, {
      clipPath: "inset(18% 10% 18% 10% round 18px)",
      ease: "none",
      scrollTrigger: {
        trigger: visual,
        start: "top bottom",
        end: "top 55%",
        scrub: true,
      },
    });
    ScrollTrigger.create({
      trigger: visual,
      start: "top 75%",
      end: "bottom top",
      onEnter: scene.play,
      onEnterBack: scene.play,
      onLeave: scene.pause,
      onLeaveBack: scene.pause,
    });
  });
}

/** Desktop: the hovered project's cover follows the cursor. */
function cursorPreview(): Cleanup | undefined {
  const list = document.querySelector<HTMLElement>(".project-list");
  const preview = document.querySelector<HTMLElement>(".project-preview");
  if (!list || !preview) return;
  const items = $$(".preview-item", preview);
  const sceneFor = items.map((item) => {
    const visual = item.querySelector<HTMLElement>("[data-scene]");
    return visual ? controlScene(visual) : undefined;
  });
  const moveX = gsap.quickTo(preview, "x", {
    duration: 0.7,
    ease: "power3.out",
  });
  const moveY = gsap.quickTo(preview, "y", {
    duration: 0.7,
    ease: "power3.out",
  });
  const tilt = gsap.quickTo(preview, "rotation", {
    duration: 0.6,
    ease: "power3.out",
  });
  gsap.set(preview, { scale: 0.6 });
  let current = -1;
  let lastX = 0;
  // Sit in the open space right of the descriptions, drifting a little
  // with the cursor; the vertical position follows it fully.
  const anchorX = (clientX: number) => {
    const box = list.getBoundingClientRect();
    const home = box.left + box.width * 0.7;
    return home + (clientX - home) * 0.12;
  };

  const show = (index: number) => {
    if (index === current) return;
    const previous = current;
    current = index;
    sceneFor[previous]?.pause();
    if (previous >= 0)
      gsap.to(items[previous], {
        yPercent: index > previous ? -30 : 30,
        autoAlpha: 0,
        duration: 0.5,
        ease: "power3.inOut",
      });
    gsap.fromTo(
      items[index],
      {
        autoAlpha: 1,
        yPercent: 0,
        clipPath:
          index > previous ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
      },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.6,
        ease: "power3.inOut",
      },
    );
    sceneFor[index]?.play();
  };

  const rowOffs = $$(".project-row", list).map((row) =>
    listen(row, "pointerenter", () => show(Number(row.dataset.index))),
  );
  const offs = [
    ...rowOffs,
    listen(list, "pointerenter", (event) => {
      gsap.set(preview, {
        x: anchorX(event.clientX),
        y: event.clientY,
      });
      lastX = event.clientX;
      gsap.to(preview, {
        autoAlpha: 1,
        scale: 1,
        duration: 0.6,
        ease: "back.out(1.6)",
      });
    }),
    listen(list, "pointermove", (event) => {
      moveX(anchorX(event.clientX));
      moveY(event.clientY);
      tilt(gsap.utils.clamp(-14, 14, (event.clientX - lastX) * 0.6));
      lastX = event.clientX;
    }),
    listen(list, "pointerleave", () => {
      tilt(0);
      sceneFor[current]?.pause();
      if (current >= 0) gsap.set(items[current], { autoAlpha: 0 });
      current = -1;
      gsap.to(preview, {
        autoAlpha: 0,
        scale: 0.6,
        duration: 0.4,
        ease: "power3.in",
      });
    }),
  ];
  return () => offs.forEach((off) => off());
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
  const timeline = gsap.timeline({
    defaults: { ease: "expo.out" },
    scrollTrigger: {
      trigger: panel,
      start: "top 60%",
      toggleActions: "play none none none",
    },
  });
  riseWords(panel.querySelector("h2"), timeline);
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

/** The giant name rises into the bottom of the page as you arrive. */
function footer() {
  gsap.from($$(".footer-top > *, .footer-bottom"), {
    y: 40,
    autoAlpha: 0,
    duration: 1,
    stagger: 0.1,
    ease: "expo.out",
    scrollTrigger: {
      trigger: ".footer",
      start: "top 92%",
      toggleActions: "play none none none",
    },
  });
  const mark = document.querySelector(".footer-mark");
  if (!mark) return;
  const split = SplitText.create(mark, { type: "chars" });
  gsap.from(split.chars, {
    yPercent: 100,
    rotation: (i) => (i % 2 ? 8 : -8),
    ease: "none",
    stagger: 0.06,
    scrollTrigger: {
      trigger: ".footer",
      start: "top 75%",
      end: "bottom bottom",
      scrub: 0.8,
    },
  });
}

function progress() {
  gsap.to(".scroll-progress", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
  });
}

/** Buttons lean toward the pointer and spring back when it leaves. */
function magnetic(): Cleanup {
  const offs = $$("[data-magnetic]").flatMap((element) => [
    listen(element, "pointermove", (event) => {
      const box = element.getBoundingClientRect();
      gsap.to(element, {
        x: (event.clientX - box.left - box.width / 2) * 0.35,
        y: (event.clientY - box.top - box.height / 2) * 0.45,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });
    }),
    listen(element, "pointerleave", () => {
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 1,
        ease: "elastic.out(1, 0.35)",
        overwrite: "auto",
      });
    }),
  ]);
  return () => offs.forEach((off) => off());
}

export default function Motion() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        fine: "(hover: hover) and (pointer: fine)",
        preview: "(hover: hover) and (pointer: fine) and (min-width: 960px)",
        stack: "(min-width: 960px) and (min-height: 700px)",
      },
      (context) => {
        const { motion, fine, preview, stack } = context.conditions ?? {};
        if (!motion) return;
        const chars = intro();
        progress();
        about();
        headers();
        experience(Boolean(stack));
        contact();
        footer();
        const cleanups: (Cleanup | undefined)[] = [projectRows()];
        if (preview) cleanups.push(cursorPreview());
        else inlineCovers();
        if (fine) cleanups.push(proximity(chars), magnetic());
        return () => cleanups.forEach((cleanup) => cleanup?.());
      },
    );
    return () => mm.revert();
  }, []);
  return null;
}
