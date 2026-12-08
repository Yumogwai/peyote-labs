"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** Source painting size: every layer is placed in its pixel space. */
const W = 1536;
const H = 864;
/** Horizontal focus of the cover crop (same as the old object-[70%_center]). */
const FOCUS_X = 0.7;

/** Neck point the head turns around, in painting pixels. */
const NECK_X = 1265;
const NECK_Y = 330;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/**
 * Painted backdrop for "Talk to us", split into layers: on desktop the cherub
 * glides down from above the screen on scroll and lands under "About the studio"
 * (data-cherub-anchor); on narrow screens he rides the
 * scroll (down as you scroll down, back up as you scroll up), the woman's head follows the
 * cursor: toward the cherub she looks up, toward her phone she looks down. Touch: cherub only.
 */
export function TalkScene() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const sky = useRef<HTMLDivElement>(null);
  const cherub = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const st = stage.current;
    const sk = sky.current;
    const ch = cherub.current;
    const hd = head.current;
    if (!el || !st || !sk || !ch || !hd) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = matchMedia("(min-width: 1024px)");

    // object-cover by hand, so the layers share one coordinate space
    let sw = 0;
    let sh = 0;
    const fit = () => {
      const { width, height } = el.getBoundingClientRect();
      const s = Math.max(width / W, height / H);
      sw = W * s;
      sh = H * s;
      for (const s of [st, sk]) {
        s.style.width = `${sw}px`;
        s.style.height = `${sh}px`;
        s.style.left = `${(width - sw) * FOCUS_X}px`;
        s.style.top = `${(height - sh) / 2}px`;
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);

    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let px = -1;
    let py = -1;
    let look = 0;
    let away = 1;
    let land = 0;
    let frame = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      px = e.clientX;
      py = e.clientY;
      tx = px / innerWidth - 0.5;
      ty = py / innerHeight - 0.5;
    };

    // Head follows the cursor: aim at her phone and it stays down, aim at the
    // cherub (up and left of her) and she lifts it. Angles from the neck, in
    // painting space: phone ~167deg, cherub ~208deg (screen y points down).
    const lookAt = () => {
      if (px < 0) return 0;
      const r = st.getBoundingClientRect();
      const nx = r.left + (NECK_X / W) * r.width;
      const ny = r.top + (NECK_Y / H) * r.height;
      const a = ((Math.atan2(py - ny, px - nx) * 180) / Math.PI + 360) % 360;
      if (a < 90) return -0.25; // cursor right of her and below: back to the phone
      return clamp((a - 167) / 41, -0.25, 1.15);
    };

    const tick = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      look += (lookAt() - look) * 0.08;

      // Tied straight to scroll, both ways: 1 while the section's top is at the
      // bottom of the screen (cherub high, over the section above), 0 once it
      // reaches the top (cherub in place), past that he keeps sinking a little.
      const d = reduced ? 10 : 26;
      const anchor = wide.matches
        ? document.querySelector<HTMLElement>("[data-cherub-anchor]")
        : null;
      if (anchor) {
        // Desktop: he waits above the screen, glides down as the studio
        // section scrolls up, pauses under "About the studio" (wings brushing
        // the photo), then carries on down to the woman. Tied to scroll both ways.
        const a = anchor.getBoundingClientRect();
        const r = sk.getBoundingClientRect();
        const cw = (393 / W) * sw;
        const chh = (cw * 297) / 393;
        const baseX = r.left + (728 / W) * sw;
        const baseY = r.top + (5 / H) * sh;
        const restX = a.left - cw * 0.3;
        const restY = a.bottom + 12;
        // Flight spans the whole studio section: starts as it peeks in at
        // the bottom, lands once the link is 60% up the screen
        const secTop =
          anchor.closest("section")?.getBoundingClientRect().top ?? a.top;
        const span = a.bottom - secTop + innerHeight * 0.4;
        const target = reduced
          ? 0
          : clamp((a.bottom - innerHeight * 0.6) / span);
        away += (target - away) * 0.12;
        const e = away * away * (3 - 2 * away);
        // Second leg: from under the link down to his spot in the painting,
        // letter to the woman, done when "Talk to us" fills the screen
        const gap = el.getBoundingClientRect().top - a.bottom;
        const goal = reduced
          ? 1
          : clamp((innerHeight * 0.6 - a.bottom) / (innerHeight * 0.6 + gap));
        land += (goal - land) * 0.12;
        const q = land * land * (3 - 2 * land);
        const ax = restX + e * cw * 0.8;
        const ay = restY + e * (-chh - 60 - restY);
        const cx = ax + (baseX - ax) * q;
        const cy = ay + (baseY - ay) * q;
        const tilt = -e * 12 + Math.sin(q * Math.PI) * 8;
        ch.style.transform = `translate3d(${cx - baseX + x * d}px, ${cy - baseY + y * d}px, 0) rotate(${x * d * 0.06 + tilt}deg)`;
      } else {
        const top = el.getBoundingClientRect().top;
        const target = reduced ? 0 : clamp(top / innerHeight, -0.3, 1);
        away += (target - away) * 0.12;
        ch.style.transform = `translate3d(${x * d - away * sw * 0.05}px, ${y * d - away * sh * 0.5}px, 0) rotate(${x * d * 0.06 - away * 9}deg)`;
      }
      hd.style.transform = `rotate(${look * (reduced ? 4 : 8)}deg)`;
      frame = requestAnimationFrame(tick);
    };

    addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(tick);
    return () => {
      removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, []);

  return (
    <div
      ref={root}
      aria-hidden
      className="pointer-events-none absolute inset-0"
    >
      {/* painting, clipped to the section */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div ref={stage} className="absolute">
          <Image
            src="/hero/talk/bg.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-fill"
          />

          {/* head + hair, pivoting at the neck */}
          <div
            ref={head}
            className="absolute will-change-transform"
            style={{
              left: `${(1150 / W) * 100}%`,
              top: `${(91 / H) * 100}%`,
              width: `${(238 / W) * 100}%`,
              transformOrigin: "48.3% 96.8%",
            }}
          >
            <Image
              src="/hero/talk/head.webp"
              alt=""
              width={238}
              height={247}
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>

      {/* cherub: above the section gradients, not clipped at the top, so it starts over the section above */}
      <div className="absolute inset-0 -z-[5] overflow-x-clip max-lg:brightness-[.45]">
        <div ref={sky} className="absolute">
          <div
            ref={cherub}
            className="absolute will-change-transform"
            style={{
              left: `${(728 / W) * 100}%`,
              top: `${(5 / H) * 100}%`,
              width: `${(393 / W) * 100}%`,
            }}
          >
            <Image
              src="/hero/talk/cherub.webp"
              alt=""
              width={393}
              height={297}
              className="hero-bob h-auto w-full [animation-duration:8s]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
