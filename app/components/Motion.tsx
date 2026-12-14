"use client";
import { useLayoutEffect } from "react";
import { gsap, ScrollSmoother, ScrollTrigger, SplitText } from "./motion/gsap";
import { scenes, type Scene } from "./motion/scenes";
import { cursor, listen, magnetic, type Cleanup } from "./motion/pointer";

const $ = <T extends HTMLElement = HTMLElement>(
  selector: string,
  scope: ParentNode = document,
) => scope.querySelector<T>(selector);
const $$ = <T extends Element = HTMLElement>(
  selector: string,
  scope?: Element,
) => gsap.utils.toArray<T>(selector, scope);

// The preloader runs once per page load, even if a resize rebuilds the rest.
let introPlayed = false;

/** Plays once when the element scrolls into view. */
const onEnter = (trigger: Element | string, start = "top 80%") => ({
  trigger,
  start,
  toggleActions: "play none none none",
});

/** Counts a figure like "$6M", "99.9%" or "15 hrs" up from zero. */
function countUp(element: HTMLElement) {
  const text = element.textContent ?? "";
  const [, prefix, digits, suffix] =
    text.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/) ?? [];
  if (!digits) return;
  const decimals = digits.split(".")[1]?.length ?? 0;
  const value = { current: 0 };
  gsap.to(value, {
    current: Number(digits),
    duration: 2,
    ease: "power3.out",
    onUpdate: () => {
      element.textContent = `${prefix}${value.current.toFixed(decimals)}${suffix}`;
    },
    onComplete: () => {
      element.textContent = text;
    },
  });
}

/** Rolls a stacked column of numbers to show the given row. */
function rollTo(track: HTMLElement | null, index: number) {
  if (!track) return;
  const row = track.children[0] as HTMLElement | undefined;
  gsap.to(track, {
    y: -(row?.offsetHeight ?? 0) * index,
    duration: 0.8,
    ease: "expo.out",
    overwrite: true,
  });
}

/** Section titles rise line by line from behind a mask. */
function titles() {
  $$(".section-title, .contact-title").forEach((title) => {
    const split = SplitText.create(title, {
      type: "lines",
      mask: "lines",
      linesClass: "title-line",
    });
    gsap.from(split.lines, {
      yPercent: 110,
      rotation: 3,
      transformOrigin: "0% 100%",
      duration: 1.4,
      stagger: 0.12,
      ease: "expo.out",
      scrollTrigger: onEnter(title, "top 85%"),
    });
  });
  $$(".label").forEach((label) => {
    gsap.from(label, {
      autoAlpha: 0,
      y: 16,
      duration: 1,
      ease: "expo.out",
      scrollTrigger: onEnter(label, "top 90%"),
    });
  });
}

/* ------------------------------------------------------------------ */
/* Preloader and hero                                                  */
/* ------------------------------------------------------------------ */

function intro(smoother: ScrollSmoother) {
  const root = document.documentElement;
  const preloader = $(".preloader");
  const chars = SplitText.create(".hero-word", { type: "chars" })
    .chars as HTMLElement[];
  gsap.set([".hero-name", "[data-hero]", ".nav"], { visibility: "visible" });

  if (introPlayed || !preloader) {
    root.classList.remove("js-motion");
    return chars;
  }
  introPlayed = true;
  // Take over from the CSS that showed the preloader before hydration.
  gsap.set(preloader, { display: "flex" });
  root.classList.remove("js-motion");
  // While the preloader covers the page, keep it parked at the very top:
  // phones may restore an old scroll position (or jump to a #hash) once the
  // page finishes loading, which would otherwise be revealed as section 2.
  const toTop = () => {
    smoother.scrollTop(0);
    window.scrollTo(0, 0);
  };
  toTop();
  smoother.paused(true);
  window.addEventListener("load", toTop, { once: true });

  const num = $(".preloader-num");
  const count = { value: 0 };
  const hero = 2.15;
  gsap
    .timeline({
      defaults: { ease: "expo.out" },
      onComplete: () => {
        window.removeEventListener("load", toTop);
        smoother.paused(false);
      },
    })
    .from(".preloader-word span", { yPercent: 110, duration: 1.1, stagger: 0.08 }, 0)
    .from(".preloader-top", { autoAlpha: 0, duration: 0.8 }, 0)
    .to(
      count,
      {
        value: 100,
        duration: 1.7,
        ease: "power2.inOut",
        onUpdate: () => {
          if (num) num.textContent = String(Math.round(count.value));
        },
      },
      0,
    )
    .to(".preloader-bar i", { scaleX: 1, duration: 1.7, ease: "power2.inOut" }, 0)
    .to(
      ".preloader-word span",
      { yPercent: -110, duration: 0.6, stagger: 0.05, ease: "expo.in" },
      1.55,
    )
    .to(
      ".preloader-top, .preloader-bottom",
      { autoAlpha: 0, duration: 0.4, ease: "power2.in" },
      1.75,
    )
    .add(toTop, 1.8)
    .to(
      preloader,
      { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "expo.inOut" },
      1.85,
    )
    .set(preloader, { display: "none" })
    .from(
      chars,
      {
        yPercent: 105,
        rotationX: -90,
        autoAlpha: 0,
        filter: "blur(10px)",
        transformOrigin: "50% 100% -60px",
        transformPerspective: 900,
        duration: 1.6,
        stagger: 0.06,
      },
      hero,
    )
    .from(".hero-dot", { scale: 0, duration: 1, ease: "back.out(4)" }, hero + 0.7)
    .from(
      ".nav",
      { yPercent: -100, autoAlpha: 0, duration: 1.2 },
      hero + 0.3,
    )
    .from(
      ".hero-meta-item",
      { y: 30, autoAlpha: 0, duration: 1.1, stagger: 0.08 },
      hero + 0.3,
    )
    .from(
      ".hero-intro",
      { y: 40, autoAlpha: 0, filter: "blur(12px)", duration: 1.3 },
      hero + 0.5,
    )
    .from(
      ".hero-ring",
      { scale: 0, rotation: -180, duration: 1.4, ease: "back.out(1.6)" },
      hero + 0.6,
    );
  return chars;
}

/** As you scroll away, the name's letters lift off at different speeds. */
function heroScroll(chars: HTMLElement[]) {
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    })
    .to(
      chars,
      {
        yPercent: (i) => -30 - ((i * 37) % 70),
        rotation: (i) => (i % 2 ? 6 : -6),
        ease: "none",
      },
      0,
    )
    .to(".hero-meta, .hero-foot", { y: -80, autoAlpha: 0, ease: "none" }, 0);

  // The ring spins on its own and whips round faster with scroll speed.
  const spin = gsap.to(".hero-ring-text", {
    rotation: 360,
    duration: 14,
    repeat: -1,
    ease: "none",
  });
  ScrollTrigger.create({
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    onUpdate: (self) => {
      const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 120, 12);
      gsap
        .timeline()
        .to(spin, { timeScale: boost * self.direction, duration: 0.2 })
        .to(spin, { timeScale: 1, duration: 1.2, ease: "power2.out" });
    },
  });
}

/** Letters of the name fatten toward the pointer (Geist is a variable font). */
function heroPointer(chars: HTMLElement[]): Cleanup | undefined {
  const hero = $(".hero");
  if (!hero) return;
  let centers: { x: number; y: number }[] = [];
  const measure = () => {
    centers = chars.map((char) => {
      const box = char.getBoundingClientRect();
      return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    });
  };
  const offs = [
    listen(hero, "pointerenter", measure),
    listen(hero, "pointermove", (event) => {
      chars.forEach((char, i) => {
        const center = centers[i];
        if (!center) return;
        const distance = Math.hypot(
          event.clientX - center.x,
          event.clientY - center.y,
        );
        const pull = Math.max(0, 1 - distance / 420);
        gsap.to(char, {
          fontWeight: 600 + 300 * pull,
          duration: 0.6,
          ease: "power3.out",
          overwrite: "auto",
        });
      });
    }),
    listen(hero, "pointerleave", () => {
      gsap.to(chars, {
        fontWeight: 600,
        duration: 1,
        ease: "power3.out",
        overwrite: "auto",
      });
    }),
  ];
  return () => offs.forEach((off) => off());
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

/** The introduction inks in word by word as you read down it. */
function about() {
  const text = $(".about-text");
  if (text) {
    const split = SplitText.create(text, { type: "words" });
    gsap.fromTo(
      split.words,
      { opacity: 0.14 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: {
          trigger: text,
          start: "top 80%",
          end: "bottom 50%",
          scrub: true,
        },
      },
    );
  }
  const stats = $$(".stat");
  gsap
    .timeline({
      defaults: { ease: "expo.out" },
      scrollTrigger: onEnter(".stats", "top 85%"),
    })
    .fromTo(
      stats,
      { "--line-progress": 0 },
      { "--line-progress": 1, duration: 1.4, stagger: 0.15 },
    )
    .from(
      $$(".stat-value, .stat dd"),
      { y: 40, autoAlpha: 0, duration: 1.2, stagger: 0.08 },
      0.15,
    )
    .add(() => $$(".stat .count").forEach(countUp), 0.15);
}

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

function experience(wide: boolean) {
  const items = $$(".exp-item");
  const track = $(".exp-counter-track");
  const index = $$(".exp-index li");

  items.forEach((item, i) => {
    gsap.fromTo(
      $(".exp-line", item),
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: item,
          start: "top 92%",
          end: "top 45%",
          scrub: true,
        },
      },
    );
    const company = $(".exp-company", item);
    const chars = company
      ? SplitText.create(company.querySelector("a") ?? company, {
          type: "words,chars",
        }).chars
      : [];
    gsap
      .timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: onEnter(item, "top 78%"),
      })
      .from(chars, {
        yPercent: 80,
        autoAlpha: 0,
        rotationX: -80,
        transformPerspective: 600,
        duration: 1.2,
        stagger: 0.022,
      })
      .from(
        $$(".exp-dates, .exp-role, .exp-arrow", item),
        { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 },
        0.2,
      )
      .from(
        $$(".exp-points li", item),
        { y: 30, autoAlpha: 0, duration: 1, stagger: 0.07 },
        0.3,
      )
      .from(
        $$(".chip", item),
        {
          scale: 0.6,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.03,
          ease: "back.out(2.5)",
        },
        0.55,
      );

    // The counter and index follow the role in the middle of the screen.
    ScrollTrigger.create({
      trigger: item,
      start: "top 55%",
      end: "bottom 55%",
      onToggle: (self) => {
        if (!self.isActive) return;
        rollTo(track, i);
        index.forEach((li, j) => li.classList.toggle("is-active", i === j));
      },
    });
  });
  index[0]?.classList.add("is-active");

  if (wide) {
    const aside = $(".exp-aside");
    if (aside)
      ScrollTrigger.create({
        trigger: ".exp-list",
        start: "top 110px",
        end: () => `bottom ${110 + aside.offsetHeight}px`,
        pin: aside,
        pinSpacing: false,
      });
  }
  gsap.from(".exp-aside > *", {
    y: 40,
    autoAlpha: 0,
    duration: 1.2,
    stagger: 0.1,
    ease: "expo.out",
    scrollTrigger: onEnter(".exp-layout"),
  });
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

/** Starts a cover's entrance once, and runs its idle loop only while seen. */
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

function cardText(card: HTMLElement) {
  const title = $(".project-title a", card);
  const tl = gsap.timeline({ defaults: { ease: "expo.out" }, paused: true });
  if (title) {
    const split = SplitText.create(title, { type: "chars" });
    tl.from(split.chars, {
      yPercent: 100,
      autoAlpha: 0,
      duration: 1,
      stagger: 0.025,
    });
  }
  return tl
    .from(
      $$(".project-meta, .project-desc, .project-links", card),
      { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 },
      0.1,
    )
    .from(
      $$(".chip", card),
      { y: 12, autoAlpha: 0, duration: 0.6, stagger: 0.03 },
      0.3,
    );
}

/** Desktop: the section pins and the cards slide past horizontally. */
function projectsPinned() {
  const section = $(".projects");
  const track = $(".projects-track");
  if (!section || !track) return;
  const cards = $$(".project-card", track);
  const countTrack = $(".projects-count-track");
  const distance = () => track.scrollWidth - window.innerWidth;
  let current = 0;

  const skew = gsap.quickTo(cards, "skewX", {
    duration: 0.6,
    ease: "power3.out",
  });
  const slide = gsap.to(track, {
    x: () => -distance(),
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: () => `+=${distance()}`,
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        gsap.set(".projects-bar i", { scaleX: self.progress });
        const next = Math.round(self.progress * (cards.length - 1));
        if (next !== current) {
          current = next;
          rollTo(countTrack, next);
        }
        skew(gsap.utils.clamp(-5, 5, self.getVelocity() / -350));
      },
      onToggle: () => skew(0),
    },
  });
  const settle = () => skew(0);
  ScrollTrigger.addEventListener("scrollEnd", settle);

  // Whatever is already on screen plays in as the section arrives.
  const onScreen = (card: HTMLElement) =>
    card.offsetLeft < window.innerWidth * 0.95;
  gsap.from(".projects-progress", {
    autoAlpha: 0,
    y: 20,
    duration: 1,
    ease: "expo.out",
    scrollTrigger: onEnter(section, "top 70%"),
  });

  cards.forEach((card) => {
    const cover = $(".project-cover", card);
    const inner = $(".project-cover-inner", card);
    const visual = $("[data-scene]", card);
    const scene = visual ? controlScene(visual) : undefined;
    const text = cardText(card);

    if (onScreen(card)) {
      gsap
        .timeline({ scrollTrigger: onEnter(section, "top 60%") })
        .fromTo(
          cover,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.3,
            ease: "expo.inOut",
            delay: card.offsetLeft / 2500,
            onComplete: () => scene?.play(),
          },
        )
        .add(() => {
          text.play();
        }, "-=0.6");
    } else {
      // Later cards open up as they slide in from the right.
      gsap.fromTo(
        cover,
        { clipPath: "inset(10% 0% 10% 30% round 6px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 6px)",
          ease: "none",
          scrollTrigger: {
            containerAnimation: slide,
            trigger: card,
            start: "left right",
            end: "left 55%",
            scrub: true,
          },
        },
      );
      ScrollTrigger.create({
        containerAnimation: slide,
        trigger: card,
        start: "left 80%",
        onEnter: () => text.play(),
      });
    }
    // The illustration drifts inside its frame, and only animates when seen.
    gsap.fromTo(
      inner,
      { xPercent: 6 },
      {
        xPercent: -6,
        ease: "none",
        scrollTrigger: {
          containerAnimation: slide,
          trigger: card,
          start: "left right",
          end: "right left",
          scrub: true,
        },
      },
    );
    if (scene && !onScreen(card))
      ScrollTrigger.create({
        containerAnimation: slide,
        trigger: card,
        start: "left 75%",
        end: "right 0%",
        onToggle: (self) => (self.isActive ? scene.play() : scene.pause()),
      });
  });

  gsap.from(".project-more", {
    scale: 0.8,
    rotation: 4,
    autoAlpha: 0,
    ease: "none",
    scrollTrigger: {
      containerAnimation: slide,
      trigger: ".project-more",
      start: "left right",
      end: "left 60%",
      scrub: true,
    },
  });
  return () => ScrollTrigger.removeEventListener("scrollEnd", settle);
}

/** Small screens: cards stack, each wiping in as it arrives. */
function projectsStacked() {
  $$(".project-card").forEach((card) => {
    const cover = $(".project-cover", card);
    const visual = $("[data-scene]", card);
    const scene = visual ? controlScene(visual) : undefined;
    const text = cardText(card);
    gsap.fromTo(
      cover,
      { clipPath: "inset(15% 8% 15% 8% round 24px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 6px)",
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "top 45%",
          scrub: true,
        },
      },
    );
    ScrollTrigger.create({
      trigger: card,
      start: "top 70%",
      end: "bottom top",
      onEnter: () => {
        text.play();
        scene?.play();
      },
      onEnterBack: () => scene?.play(),
      onLeave: () => scene?.pause(),
      onLeaveBack: () => scene?.pause(),
    });
  });
}

/* ------------------------------------------------------------------ */
/* Contact and footer                                                  */
/* ------------------------------------------------------------------ */

function contact() {
  const section = $(".contact");
  if (!section) return;
  // The dark panel opens out to full width as it rises in.
  gsap.fromTo(
    section,
    { clipPath: "inset(0% 5% 0% 5% round 120px 120px 0px 0px)" },
    {
      clipPath: "inset(0% 0% 0% 0% round 56px 56px 0px 0px)",
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "top 30%",
        scrub: true,
      },
    },
  );

  // An endless marquee that speeds up and reverses with your scrolling.
  const marquee = gsap.to(".marquee-track", {
    xPercent: -50,
    duration: 22,
    repeat: -1,
    ease: "none",
  });
  ScrollTrigger.create({
    trigger: section,
    start: "top bottom",
    end: "bottom top",
    onUpdate: (self) => {
      const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 6);
      gsap
        .timeline()
        .to(marquee, { timeScale: boost * self.direction, duration: 0.2 })
        .to(marquee, { timeScale: self.direction, duration: 1, ease: "power2.out" });
    },
  });
  gsap.to(".marquee-star", {
    rotation: 360,
    duration: 6,
    repeat: -1,
    ease: "none",
  });
  gsap.from(".marquee-item", {
    yPercent: 100,
    duration: 1.4,
    ease: "expo.out",
    scrollTrigger: onEnter(section, "top 75%"),
  });

  gsap
    .timeline({
      defaults: { ease: "expo.out" },
      scrollTrigger: onEnter(".contact-grid", "top 75%"),
    })
    .from(".email-row", { y: 30, autoAlpha: 0, duration: 1.1 }, 0.3)
    .from(
      ".contact-socials li",
      { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 },
      0.4,
    )
    .from(
      ".contact-form > *",
      { y: 40, autoAlpha: 0, duration: 1.1, stagger: 0.1 },
      0.2,
    );
}

/** The giant name rises into the bottom of the page as you arrive. */
function footer() {
  const marks = $$(".footer-mark span");
  const chars = marks.flatMap(
    (mark) => SplitText.create(mark, { type: "chars" }).chars,
  );
  gsap.from(chars, {
    yPercent: 100,
    rotation: (i) => (i % 2 ? 10 : -10),
    ease: "none",
    stagger: 0.05,
    scrollTrigger: {
      trigger: ".footer",
      start: "top bottom",
      end: "bottom bottom",
      scrub: 0.6,
    },
  });
}

/** The nav tucks away while you read down and returns when you scroll up. */
function navAutoHide() {
  const hide = gsap.to(".nav", {
    y: -90,
    duration: 0.6,
    ease: "power3.inOut",
    paused: true,
  });
  ScrollTrigger.create({
    start: 300,
    end: "max",
    onUpdate: (self) => (self.direction === 1 ? hide.play() : hide.reverse()),
    onLeaveBack: () => hide.reverse(),
  });
}

/** In-page links glide there through ScrollSmoother. */
function anchors(smoother: ScrollSmoother): Cleanup {
  return listen(document, "click", (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>(
      'a[href^="#"]',
    );
    const hash = link?.getAttribute("href");
    if (!hash || hash === "#main") return;
    const target = hash === "#top" ? 0 : document.querySelector(hash);
    if (target === null) return;
    event.preventDefault();
    smoother.scrollTo(target, true, "top top");
  });
}

export default function Motion() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    // Start every visit at the hero, not wherever the browser last was.
    ScrollTrigger.clearScrollMemory("manual");
    window.scrollTo(0, 0);
    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        fine: "(hover: hover) and (pointer: fine)",
        wide: "(min-width: 960px) and (min-height: 620px)",
      },
      (context) => {
        const { motion, fine, wide } = context.conditions ?? {};
        if (!motion) {
          root.classList.remove("js-motion");
          return;
        }
        root.classList.add("has-smoother");
        root.classList.toggle("has-pin", Boolean(wide));
        const smoother = ScrollSmoother.create({
          wrapper: "#smooth-wrapper",
          content: "#smooth-content",
          smooth: 1.1,
          effects: true,
        });

        const chars = intro(smoother);
        heroScroll(chars);
        titles();
        about();
        experience(Boolean(wide));
        const cleanups: (Cleanup | undefined)[] = [anchors(smoother)];
        if (wide) cleanups.push(projectsPinned());
        else projectsStacked();
        contact();
        footer();
        navAutoHide();
        if (fine) cleanups.push(cursor(), heroPointer(chars), magnetic());

        // Web fonts change line lengths: measure again once they're in.
        document.fonts?.ready.then(() => ScrollTrigger.refresh());

        return () => {
          cleanups.forEach((cleanup) => cleanup?.());
          smoother.kill();
          root.classList.remove("has-smoother", "has-pin");
        };
      },
    );
    return () => mm.revert();
  }, []);
  return null;
}
