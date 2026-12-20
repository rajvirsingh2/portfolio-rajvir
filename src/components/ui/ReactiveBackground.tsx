"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

/** A fluid, velocity-sensitive window into a second layer of the background. */
export function ReactiveBackground() {
  const reveal = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = reveal.current;
    if (!node) return;
    const preference = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let radius = 0;
    let active = false;

    const draw = () => {
      frame = 0;
      const dx = targetX - x;
      const dy = targetY - y;
      const targetRadius = active ? 158 : 0;
      const speed = Math.min(Math.hypot(dx, dy) / 140, 1);
      const direction = Math.atan2(dy, dx);
      x += dx * 0.18;
      y += dy * 0.18;
      radius += (targetRadius - radius) * 0.16;

      if (radius < 0.8 && !active) {
        radius = 0;
        node.style.clipPath = "circle(0px at 0 0)";
        return;
      }

      // Pull the rear of the reveal along its path, then use quadratic curves
      // between points so the boundary stretches like a drop of liquid.
      const points = Array.from({ length: 12 }, (_, index) => {
        const angle = index * Math.PI * 2 / 12;
        const stretch = Math.cos(angle - direction);
        const wave = Math.sin(angle * 3 + direction) * (0.035 + speed * 0.08);
        const r = radius * (1 + wave + speed * (0.18 * stretch * stretch - 0.2 * stretch));
        return { x: x + Math.cos(angle) * r, y: y + Math.sin(angle) * r };
      });
      const midpoint = (a: typeof points[number], b: typeof points[number]) =>
        `${((a.x + b.x) / 2).toFixed(1)} ${((a.y + b.y) / 2).toFixed(1)}`;
      const first = midpoint(points[11], points[0]);
      const path = points.map((point, i) =>
        `Q ${point.x.toFixed(1)} ${point.y.toFixed(1)} ${midpoint(point, points[(i + 1) % points.length])}`
      ).join(" ");
      node.style.clipPath = `path("M ${first} ${path} Z")`;
      node.style.setProperty("--liquid-x", `${x}px`);
      node.style.setProperty("--liquid-y", `${y}px`);

      if (Math.hypot(dx, dy) > 0.5 || Math.abs(radius - targetRadius) > 0.5) {
        frame = requestAnimationFrame(draw);
      }
    };

    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const move = (event: PointerEvent) => {
      if (!preference.matches || event.pointerType !== "mouse") return;
      if (!active && radius === 0) {
        x = event.clientX;
        y = event.clientY;
      }
      targetX = event.clientX;
      targetY = event.clientY;
      active = true;
      schedule();
    };
    const leave = () => { active = false; schedule(); };
    const reset = () => {
      if (preference.matches) return;
      cancelAnimationFrame(frame);
      frame = 0;
      active = false;
      radius = 0;
      node.style.clipPath = "circle(0px at 0 0)";
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    preference.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      preference.removeEventListener("change", reset);
    };
  }, []);

  return (
    <div ref={reveal} className="liquid-reveal" aria-hidden="true">
      <div className="liquid-grid" />
      <div className="liquid-orbit" />
      <div className="liquid-type">
        <span>RAJVIR</span>
        <span className="liquid-type-accent">SINGH.</span>
      </div>
      <div className="liquid-caption"><span>IDEAS IN MOTION</span><span>RS / PORTFOLIO</span></div>
      <div className="liquid-colour" />
    </div>
  );
}

/**
 * MouseGlow - A tiny blob "pet" that chases the cursor: tilts in the
 * direction of travel, eyes track movement, blinks occasionally, and
 * opens its mouth over interactive elements. Elements can set a
 * `data-cursor` attribute to show a terminal-style label pill.
 *
 * Position/tilt/eyes are driven by motion values (no React re-render
 * per mousemove) so the blob keeps up with fast cursor movement.
 */
export function MouseGlow() {
  const [isHovering, setIsHovering] = useState(false);
  const [blink, setBlink] = useState(false);
  const [tripping, setTripping] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  // Raw cursor-driven values
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const tilt = useMotionValue(0);
  const eyeX = useMotionValue(0);
  const eyeY = useMotionValue(0);

  // Snappy springs — high stiffness, low mass, so the pet keeps up
  const sx = useSpring(mx, { stiffness: 600, damping: 32, mass: 0.12 });
  const sy = useSpring(my, { stiffness: 600, damping: 32, mass: 0.12 });
  const sTilt = useSpring(tilt, { stiffness: 400, damping: 24, mass: 0.15 });
  const sEyeX = useSpring(eyeX, { stiffness: 700, damping: 35, mass: 0.1 });
  const sEyeY = useSpring(eyeY, { stiffness: 700, damping: 35, mass: 0.1 });
  const pupilX = useTransform(sEyeX, (v) => v * 0.4);
  const pupilY = useTransform(sEyeY, (v) => v * 0.4);

  // Label pill trails the blob
  const pillX = useTransform(sx, (v) => v + 36);
  const pillY = useTransform(sy, (v) => v + 8);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let last: { x: number; y: number } | null = null;
    let speedEma = 0;
    let tripActive = false;
    const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));
    const move = (e: MouseEvent) => {
      // First event after mount: no previous point, so no delta — prevents
      // a phantom "shake" from the sentinel position
      if (!last) {
        last = { x: e.clientX, y: e.clientY };
        mx.jump(e.clientX + 14);
        my.jump(e.clientY + 14);
        return;
      }
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      last = { x: e.clientX, y: e.clientY };
      mx.set(e.clientX + 14);
      my.set(e.clientY + 14);
      tilt.set(clamp(dx * 0.9, 16));
      eyeX.set(clamp(dx * 0.4, 3));
      eyeY.set(clamp(dy * 0.4, 3));

      // Shake detection: sustained high speed sends the blob on a trip
      speedEma = speedEma * 0.75 + Math.hypot(dx, dy) * 0.25;
      if (speedEma > 70 && !tripActive) {
        tripActive = true;
        setTripping(true);
        setTimeout(() => {
          tripActive = false;
          speedEma = 0;
          setTripping(false);
        }, 3000);
      }
    };

    const over = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      setIsHovering(
        !!(el.closest("a") || el.closest("button") || el.closest("[data-hover]"))
      );
      const labelled = el.closest("[data-cursor]") as HTMLElement | null;
      setLabel(labelled?.dataset.cursor ?? null);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);

    // Occasional blink
    const blinkLoop = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 140);
    }, 3200);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      clearInterval(blinkLoop);
    };
  }, [mx, my, tilt, eyeX, eyeY]);

  const shownLabel = tripping ? "reality.exe not responding" : label;

  return (
    <>
      <motion.div
        className="cursor-companion pointer-events-none fixed top-0 left-0 z-[100] hidden lg:block"
        style={{ x: sx, y: sy }}
      >
        <motion.div style={{ rotate: tripping ? 0 : sTilt }}>
          <motion.div
            animate={
              tripping
                ? {
                    rotate: [0, -24, 24, -16, 16, -8, 8, 0],
                    scale: [1, 1.25, 0.9, 1.2, 1],
                  }
                : { rotate: 0, scale: isHovering ? 1.35 : 1 }
            }
            transition={
              tripping
                ? { duration: 0.9, repeat: Infinity, ease: "easeInOut" }
                : { type: "spring", stiffness: 400, damping: 22, mass: 0.2 }
            }
          >
            {/* Blob body */}
            <div className={`relative w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 shadow-[0_2px_12px_rgba(52,211,153,0.45)] flex flex-col items-center justify-center ${tripping ? "animate-trip" : ""}`}>
              {/* Eyes */}
              <motion.div className="flex gap-[5px]" style={{ x: sEyeX, y: sEyeY }}>
                {[0, 1].map((eye) => (
                  <span key={eye} className="relative w-[7px] h-[7px] rounded-full bg-white flex items-center justify-center overflow-hidden">
                    {tripping ? (
                      /* Spiral pupil while hallucinating */
                      <span
                        className="w-[6px] h-[6px] rounded-full animate-pupil-spin"
                        style={{ background: "conic-gradient(#18181b 0 25%, transparent 25% 50%, #18181b 50% 75%, transparent 75%)" }}
                      />
                    ) : (
                      <motion.span
                        animate={{ scaleY: blink ? 0.1 : 1 }}
                        transition={{ duration: 0.08 }}
                        className="w-[3.5px] h-[3.5px] rounded-full bg-zinc-900"
                        style={{ x: pupilX, y: pupilY }}
                      />
                    )}
                  </span>
                ))}
              </motion.div>
              {/* Mouth: dot idle, grin on hover, wavy gape mid-trip */}
              <motion.div
                animate={
                  tripping
                    ? { width: 7, height: 7, borderRadius: "40% 60% 55% 45%", marginTop: 1, rotate: [0, 180, 360] }
                    : isHovering
                    ? { width: 8, height: 6, borderRadius: "0 0 8px 8px", marginTop: 2, rotate: 0 }
                    : { width: 3, height: 2, borderRadius: 4, marginTop: 2, rotate: 0 }
                }
                transition={
                  tripping
                    ? { duration: 1.2, repeat: Infinity, ease: "linear" }
                    : { type: "spring", stiffness: 400, damping: 22 }
                }
                className="bg-zinc-900/80"
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Terminal-style cursor label */}
      <AnimatePresence>
        {shownLabel && (
          <motion.div
            key={shownLabel}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.15 }}
            style={{ x: pillX, y: pillY }}
            className={`cursor-companion pointer-events-none fixed left-0 top-0 z-[101] hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#0d1117]/95 border shadow-[0_4px_20px_rgba(0,0,0,0.5)] font-mono text-[11px] whitespace-nowrap ${
              tripping ? "border-red-400/40 text-red-300" : "border-emerald-400/30 text-emerald-300"
            }`}
          >
            <span className={tripping ? "text-red-500/70" : "text-emerald-500/70"}>$</span>
            {shownLabel}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
