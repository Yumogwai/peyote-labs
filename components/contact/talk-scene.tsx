"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** Source painting size: every layer is placed in its pixel space. */
const W = 1536;
const H = 864;
/** Horizontal focus of the cover crop (same as the old object-[70%_center]). */
const FOCUS_X = 0.7;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/**
 * Painted backdrop for "Talk to us", split into layers: the cherub rides the
 * scroll (down as you scroll down, back up as you scroll up), the woman lifts her head toward it while
 * the pointer moves and goes back to her phone when it rests. Touch: cherub only.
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
    let lookTarget = 0;
    let look = 0;
    let away = 1;
    let rest = 0;
    let frame = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      tx = e.clientX / innerWidth - 0.5;
      ty = e.clientY / innerHeight - 0.5;
      lookTarget = 1;
      clearTimeout(rest);
      rest = window.setTimeout(() => (lookTarget = 0), 1400);
    };

    const tick = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      look += (lookTarget - look) * 0.05;

      // Tied straight to scroll, both ways: 1 while the section's top is at the
      // bottom of the screen (cherub high, over the section above), 0 once it
      // reaches the top (cherub in place), past that he keeps sinking a little.
      const top = el.getBoundingClientRect().top;
      const target = reduced ? 0 : clamp(top / innerHeight, -0.3, 1);
      away += (target - away) * 0.12;
      const d = reduced ? 10 : 26;
      ch.style.transform = `translate3d(${x * d - away * sw * 0.05}px, ${y * d - away * sh * 0.5}px, 0) rotate(${x * d * 0.06 - away * 9}deg)`;
      hd.style.transform = `rotate(${look * (reduced ? 3 : 6)}deg)`;
      frame = requestAnimationFrame(tick);
    };

    addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(tick);
    return () => {
      removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
      clearTimeout(rest);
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
