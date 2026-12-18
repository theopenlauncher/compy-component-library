import { useEffect, useRef } from "react";

/* ══ DotField ══════════════════════════════════════════════
   The page's dotted ground, drawn on one fixed canvas.

   Near the pointer the dots swell, brighten toward the accent and
   lean away from it with a smooth falloff; when the pointer leaves
   they ease back. A press sends a ring outward through the grid.

   The loop only runs while something is settling and parks itself
   once the pointer is still and every ripple has passed. Under
   prefers-reduced-motion it draws the grid once and listens to
   nothing. */

const GAP = 24;          // grid spacing, css px
const BASE_R = 0.7;      // resting dot radius
const REACH = 160;       // pointer influence radius
const PUSH = 9;          // max displacement away from the pointer
const GROW = 1.1;        // extra radius at the centre
const RIPPLE_SPEED = 0.55;  // px per ms
const RIPPLE_LIFE = 750;    // ms  (reaches ~410px)
const RIPPLE_WIDTH = 40;    // px

/* resting dot colour and the accent the dots warm toward (sage) */
const REST = [236, 232, 223] as const;
const LIT = [181, 196, 158] as const;

type Ripple = { x: number; y: number; t0: number };

export function DotField() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1;

    /* the pointer as it really is, and as the field sees it (smoothed) */
    const aim = { x: -9999, y: -9999, on: 0 };
    const seen = { x: -9999, y: -9999, on: 0 };
    const ripples: Ripple[] = [];
    let raf = 0;
    let prev = 0;

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);

      /* a faint glow under the pointer */
      if (seen.on > 0.01) {
        const g = ctx.createRadialGradient(seen.x, seen.y, 0, seen.x, seen.y, REACH * 1.6);
        g.addColorStop(0, `rgba(${LIT[0]},${LIT[1]},${LIT[2]},${0.07 * seen.on})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(seen.x - REACH * 2, seen.y - REACH * 2, REACH * 4, REACH * 4);
      }

      const live = ripples.map((r) => {
        const age = now - r.t0;
        return { x: r.x, y: r.y, rad: age * RIPPLE_SPEED, fade: 1 - age / RIPPLE_LIFE };
      });

      /* resting dots go in one path; touched dots are drawn after it */
      const lit: { x: number; y: number; r: number; fill: string }[] = [];
      ctx.beginPath();
      const ox = (w % GAP) / 2;
      const oy = (h % GAP) / 2;
      for (let y = oy; y < h + GAP; y += GAP) {
        for (let x = ox; x < w + GAP; x += GAP) {
          let dx = 0, dy = 0, t = 0;

          if (seen.on > 0.01) {
            const vx = x - seen.x, vy = y - seen.y;
            const d = Math.hypot(vx, vy);
            if (d < REACH) {
              const f = (1 - d / REACH) ** 2 * seen.on; // smooth falloff
              t = f;
              const push = f * PUSH;
              dx += (vx / (d || 1)) * push;
              dy += (vy / (d || 1)) * push;
            }
          }

          for (const r of live) {
            const vx = x - r.x, vy = y - r.y;
            const d = Math.hypot(vx, vy);
            const band = 1 - Math.abs(d - r.rad) / RIPPLE_WIDTH;
            if (band > 0) {
              const f = band * band * r.fade;
              t = Math.max(t, f * 0.9);
              dx += (vx / (d || 1)) * f * 5;
              dy += (vy / (d || 1)) * f * 5;
            }
          }

          if (t < 0.004) {
            ctx.moveTo(x + BASE_R, y);
            ctx.arc(x, y, BASE_R, 0, Math.PI * 2);
          } else {
            const c = REST.map((v, i) => Math.round(v + (LIT[i] - v) * Math.min(1, t * 1.4)));
            lit.push({
              x: x + dx,
              y: y + dy,
              r: BASE_R + t * GROW,
              fill: `rgba(${c[0]},${c[1]},${c[2]},${Math.min(0.85, 0.16 + t * 0.7)})`,
            });
          }
        }
      }
      ctx.fillStyle = `rgba(${REST[0]},${REST[1]},${REST[2]},0.16)`;
      ctx.fill();

      for (const d of lit) {
        ctx.fillStyle = d.fill;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      const dt = prev ? Math.min((now - prev) / 16.67, 3) : 1;
      prev = now;

      /* ease the seen pointer toward the real one; frame-rate independent */
      const follow = 1 - Math.pow(1 - 0.22, dt);
      const fade = 1 - Math.pow(1 - (aim.on ? 0.12 : 0.06), dt);
      if (seen.on < 0.01 && aim.on) { seen.x = aim.x; seen.y = aim.y; }
      seen.x += (aim.x - seen.x) * follow;
      seen.y += (aim.y - seen.y) * follow;
      seen.on += (aim.on - seen.on) * fade;

      while (ripples.length && now - ripples[0].t0 > RIPPLE_LIFE) ripples.shift();

      draw(now);

      const settled =
        Math.abs(aim.x - seen.x) < 0.2 &&
        Math.abs(aim.y - seen.y) < 0.2 &&
        Math.abs(aim.on - seen.on) < 0.004 &&
        ripples.length === 0;
      if (settled) {
        seen.on = aim.on;
        draw(now);
        raf = 0;
        prev = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

    size();
    draw(performance.now());

    if (still) {
      const onResize = () => { size(); draw(performance.now()); };
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      aim.x = e.clientX; aim.y = e.clientY; aim.on = 1;
      wake();
    };
    const leave = () => { aim.on = 0; wake(); };
    const down = (e: PointerEvent) => {
      // Clicks on a live component belong to the component, not the background.
      if ((e.target as Element | null)?.closest?.("[data-no-ripple]")) return;
      ripples.push({ x: e.clientX, y: e.clientY, t0: performance.now() });
      if (ripples.length > 4) ripples.shift();
      wake();
    };
    const onResize = () => { size(); draw(performance.now()); };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="dotfield" aria-hidden="true" />;
}
