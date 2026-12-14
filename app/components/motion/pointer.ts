import { gsap } from "./gsap";

export type Cleanup = () => void;

/** Adds a listener and hands back the function that removes it. */
export function listen<K extends keyof HTMLElementEventMap>(
  target: HTMLElement | Document | Window,
  type: K,
  handler: (event: HTMLElementEventMap[K]) => void,
): Cleanup {
  const fn = handler as EventListener;
  target.addEventListener(type, fn);
  return () => target.removeEventListener(type, fn);
}

/**
 * A dot that tracks the pointer and a ring that trails it. The ring opens
 * into a labelled disc over anything with data-cursor, and swells over links.
 */
export function cursor(): Cleanup | undefined {
  const root = document.querySelector<HTMLElement>(".cursor");
  const dot = root?.querySelector<HTMLElement>(".cursor-dot");
  const ring = root?.querySelector<HTMLElement>(".cursor-ring");
  const label = root?.querySelector<HTMLElement>(".cursor-label");
  if (!root || !dot || !ring || !label) return;

  const fast = { duration: 0.12, ease: "power3.out" };
  const slow = { duration: 0.55, ease: "power3.out" };
  const dotX = gsap.quickTo(dot, "x", fast);
  const dotY = gsap.quickTo(dot, "y", fast);
  const ringX = gsap.quickTo(ring, "x", slow);
  const ringY = gsap.quickTo(ring, "y", slow);
  let shown = false;
  let state = "";

  const setState = (next: string, text = "") => {
    if (next === state) return;
    state = next;
    const size = next === "label" ? 92 : next === "link" ? 64 : 40;
    gsap.to(ring, {
      width: size,
      height: size,
      marginLeft: -size / 2,
      marginTop: -size / 2,
      backgroundColor: next === "label" ? "#ffffff" : "rgba(255,255,255,0)",
      duration: 0.5,
      ease: "expo.out",
      overwrite: "auto",
    });
    gsap.to(dot, { scale: next ? 0 : 1, duration: 0.3, overwrite: "auto" });
    if (text) label.textContent = text;
    gsap.to(label, {
      opacity: next === "label" ? 1 : 0,
      scale: next === "label" ? 1 : 0.6,
      duration: 0.35,
      overwrite: "auto",
    });
  };

  const offs = [
    listen(window, "pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      if (!shown) {
        shown = true;
        gsap.set([dot, ring], { x: event.clientX, y: event.clientY });
        gsap.to(root, { autoAlpha: 1, duration: 0.3 });
      }
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
    }),
    listen(document, "pointerover", (event) => {
      const target = (event.target as Element).closest<HTMLElement>(
        "[data-cursor], a, button, input, textarea",
      );
      if (!target) return setState("");
      const text = target.dataset.cursor;
      setState(text ? "label" : "link", text);
    }),
    listen(document.documentElement, "pointerleave", () => {
      shown = false;
      gsap.to(root, { autoAlpha: 0, duration: 0.3 });
    }),
    listen(window, "pointerdown", () =>
      gsap.to(ring, { scale: 0.8, duration: 0.2 }),
    ),
    listen(window, "pointerup", () =>
      gsap.to(ring, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.4)" }),
    ),
  ];
  return () => {
    offs.forEach((off) => off());
    gsap.set(root, { autoAlpha: 0 });
  };
}

/** Elements with data-magnetic lean toward the pointer and spring back. */
export function magnetic(): Cleanup {
  const offs = gsap.utils
    .toArray<HTMLElement>("[data-magnetic]")
    .flatMap((element) => [
      listen(element, "pointermove", (event) => {
        const box = element.getBoundingClientRect();
        gsap.to(element, {
          x: (event.clientX - box.left - box.width / 2) * 0.35,
          y: (event.clientY - box.top - box.height / 2) * 0.35,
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
