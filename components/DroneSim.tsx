"use client";

import { useEffect, useRef } from "react";

/*
 * Pixel-art fixed-wing UAV seen from above.
 *
 * Rendered on a low-resolution canvas (1 canvas px = PX css px) and upscaled
 * with `image-rendering: pixelated`. The flight model is a coordinated-turn
 * kinematic aircraft: it can't hover, keeps a minimum airspeed, and turns by
 * banking (turn rate = g·tan(bank) / v). With a cursor present it flies a
 * Lyapunov-style vector field into a loiter orbit around the pointer;
 * otherwise it patrols random waypoints.
 */

const COLORS = {
  ground: "#E8521C",
  speck: "#D2480F",
  cloud: "#F2733C",
  cloudEdge: "#EE6630",
  shadow: "#B63C0B",
  trail: "#FFC4A3",
  trailFade: "#F79466",
  W: "#EEECE6", // airframe
  S: "#B8B4AA", // airframe shade
  D: "#6E6A62", // booms / dark structure
  K: "#1B1B1B", // outline / prop hub
  C: "#2A3442", // sensor window
  R: "#FF2E2E", // port nav light
  N: "#4BE07A", // starboard nav light
  L: "#FFFFFF", // tail strobe
  P: "#2B2B2B", // propeller blade
};
type Px = keyof typeof COLORS;

// ---------- sprite (nose points +x, span along y) ----------
const SW = 25;
const SH = 35;
const CY = 17; // centre row
const PIVOT_X = 12;

const SPRITE: (Px | null)[][] = (() => {
  const g: (Px | null)[][] = Array.from({ length: SH }, () => Array(SW).fill(null));
  const set = (x: number, y: number, c: Px) => {
    if (x >= 0 && x < SW && y >= 0 && y < SH) g[y][x] = c;
  };
  for (const side of [-1, 1]) {
    // Swept wing: leading edge moves aft toward the tip, chord tapers.
    for (let a = 2; a <= 16; a++) {
      const le = 16 - (a - 2) * 0.5;
      const chord = 4 - (a - 2) * 0.17;
      for (let x = Math.ceil(le - chord); x <= Math.floor(le); x++) {
        set(x, CY + side * a, x === Math.floor(le) ? "W" : x <= Math.ceil(le - chord) ? "S" : "W");
      }
    }
    // Wingtip with nav light (port = left = up when nose points right).
    set(8, CY + side * 17, side < 0 ? "R" : "N");
    set(9, CY + side * 17, "S");
    // Tail booms back to the twin fins.
    for (let x = 1; x <= 12; x++) set(x, CY + side * 6, "D");
    // Vertical fins (seen edge-on from above) and outboard tips.
    for (let x = 0; x <= 3; x++) set(x, CY + side * 6, "K");
    set(0, CY + side * 7, "K");
    set(1, CY + side * 7, "D");
  }
  // Horizontal stabiliser joining the fins.
  for (let a = -5; a <= 5; a++) {
    set(1, CY + a, "S");
    set(2, CY + a, "W");
  }
  // Fuselage
  for (let x = 4; x <= 21; x++) {
    const half = x >= 21 ? 0 : x >= 18 || x <= 7 ? 1 : 2;
    for (let a = -half; a <= half; a++) set(x, CY + a, Math.abs(a) === half && half === 2 ? "S" : "W");
  }
  set(22, CY, "K"); // spinner
  set(16, CY, "C"); // sensor window
  set(17, CY, "C");
  set(3, CY, "L"); // tail strobe
  // Propeller blade (animated: drawn on alternating frames)
  for (let a = -4; a <= 4; a++) if (a !== 0) set(23, CY + a, "P");
  return g;
})();

const WINGTIP = { x: 8 - PIVOT_X, y: 17 }; // relative to pivot, ± in y

type Particle = { x: number; y: number; life: number };
type Cloud = { x: number; y: number; w: number; h: number; speed: number };

const wrapAngle = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export default function DroneSim({ hudRef }: { hudRef?: React.RefObject<HTMLSpanElement | null> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let PX = 4;
    let W = 0;
    let H = 0;
    let specks: { x: number; y: number }[] = [];
    let clouds: Cloud[] = [];

    // State: position, heading, airspeed, bank angle.
    const uav = { x: 0, y: 0, h: -0.5, v: 30, bank: 0 };
    const trail: Particle[] = [];
    const target = { x: 0, y: 0 };
    let patrol = { x: 0, y: 0 };
    let pointerAt = -Infinity;
    let started = false;
    let trailTimer = 0;
    let orbitDir = 1;

    const pickPatrol = () => {
      patrol = { x: W * (0.45 + Math.random() * 0.45), y: H * (0.2 + Math.random() * 0.55) };
    };

    const makeCloud = (x?: number): Cloud => ({
      x: x ?? -40,
      y: Math.random() * H,
      w: 18 + Math.floor(Math.random() * 26),
      h: 6 + Math.floor(Math.random() * 6),
      speed: 2 + Math.random() * 2,
    });

    const resize = () => {
      const rect = host.getBoundingClientRect();
      PX = rect.width < 640 ? 3 : 4;
      W = Math.max(60, Math.ceil(rect.width / PX));
      H = Math.max(60, Math.ceil(rect.height / PX));
      canvas.width = W;
      canvas.height = H;
      specks = Array.from({ length: Math.floor((W * H) / 140) }, () => ({
        x: Math.floor(Math.random() * W),
        y: Math.floor(Math.random() * H),
      }));
      clouds = Array.from({ length: Math.max(3, Math.round(W / 70)) }, () => makeCloud(Math.random() * W));
      if (!started) {
        uav.x = W * 0.7;
        uav.y = H * 0.45;
        started = true;
      }
      pickPatrol();
      if (reduced) draw(0, false, 0);
    };

    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      target.x = (e.clientX - rect.left) / PX;
      target.y = (e.clientY - rect.top) / PX;
      pointerAt = performance.now();
    };
    const onLeave = () => {
      pointerAt = -Infinity;
      pickPatrol();
    };

    // ---------- flight model ----------
    const G = 60; // "gravity" in canvas px/s² — sets turn radius
    const MAX_BANK = (50 * Math.PI) / 180;
    const ORBIT_R = 26;

    const step = (dt: number, now: number) => {
      const tracking = now - pointerAt < 2500;
      const goal = tracking ? target : patrol;
      const dx = uav.x - goal.x;
      const dy = uav.y - goal.y;
      const d = Math.hypot(dx, dy);

      let course: number;
      let vCmd: number;
      if (tracking) {
        // Vector-field loiter: far away → head to centre, on the circle → tangent.
        if (d > ORBIT_R * 3) {
          // Pick the orbit direction that needs the least turning when we arrive.
          const cross = Math.cos(uav.h) * -dy - Math.sin(uav.h) * -dx;
          orbitDir = cross >= 0 ? -1 : 1;
        }
        const radial = Math.atan2(dy, dx);
        course = radial + orbitDir * (Math.PI / 2 + Math.atan(1.6 * (d - ORBIT_R) / ORBIT_R));
        vCmd = d > ORBIT_R * 2.5 ? 44 : 26;
      } else {
        if (d < 14) pickPatrol();
        course = Math.atan2(-dy, -dx);
        vCmd = 32;
      }

      // Keep it on screen while patrolling.
      if (!tracking) {
        const m = 24;
        let ax = Math.cos(course);
        let ay = Math.sin(course);
        if (uav.x < m) ax += (m - uav.x) / m;
        if (uav.x > W - m) ax -= (uav.x - (W - m)) / m;
        if (uav.y < m) ay += (m - uav.y) / m;
        if (uav.y > H - m) ay -= (uav.y - (H - m)) / m;
        course = Math.atan2(ay, ax);
      }

      const err = wrapAngle(course - uav.h);
      const bankCmd = clamp(2.2 * err, -MAX_BANK, MAX_BANK);
      uav.bank += (bankCmd - uav.bank) * Math.min(1, 4 * dt); // roll lag
      uav.v += (vCmd - uav.v) * Math.min(1, 0.9 * dt);
      uav.v = clamp(uav.v, 20, 48); // stall / Vne
      uav.h = wrapAngle(uav.h + ((G * Math.tan(uav.bank)) / uav.v) * dt);
      uav.x += Math.cos(uav.h) * uav.v * dt;
      uav.y += Math.sin(uav.h) * uav.v * dt;

      // Wingtip vapour trails
      trailTimer -= dt;
      if (trailTimer <= 0) {
        trailTimer = 0.05;
        const c = Math.cos(uav.h);
        const s = Math.sin(uav.h);
        const span = WINGTIP.y * Math.cos(uav.bank);
        for (const side of [-1, 1]) {
          trail.push({
            x: uav.x + c * WINGTIP.x - s * span * side,
            y: uav.y + s * WINGTIP.x + c * span * side,
            life: 1.3,
          });
        }
      }
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= dt;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }
      for (const cl of clouds) {
        cl.x += cl.speed * dt;
        if (cl.x > W + 10) Object.assign(cl, makeCloud(-cl.w - 10));
      }
      return { tracking };
    };

    // ---------- rendering ----------
    const drawUav = (t: number, ox: number, oy: number, shadow: boolean) => {
      const c = Math.cos(uav.h);
      const s = Math.sin(uav.h);
      const squash = Math.max(0.35, Math.cos(uav.bank)); // banked wings look shorter from above
      const cx = uav.x + ox;
      const cy = uav.y + oy;
      const R = 19;
      const propOn = Math.floor(t * 30) % 2 === 0;
      const strobe = Math.floor(t * 2.5) % 3 === 0;
      const navOn = Math.floor(t * 1.5) % 2 === 0;
      for (let py = Math.floor(cy - R); py <= cy + R; py++) {
        for (let px = Math.floor(cx - R); px <= cx + R; px++) {
          const rx = px + 0.5 - cx;
          const ry = py + 0.5 - cy;
          const sx = Math.floor(rx * c + ry * s + PIVOT_X + 0.5);
          const sy = Math.floor((-rx * s + ry * c) / squash + CY + 0.5);
          if (sx < 0 || sy < 0 || sx >= SW || sy >= SH) continue;
          const ch = SPRITE[sy][sx];
          if (!ch) continue;
          if (ch === "P" && !propOn) continue;
          let color = COLORS[ch];
          if (ch === "L" && !strobe) color = COLORS.S;
          if ((ch === "R" || ch === "N") && !navOn) color = COLORS.S;
          ctx!.fillStyle = shadow ? COLORS.shadow : color;
          ctx!.fillRect(px, py, 1, 1);
        }
      }
    };

    const drawTarget = (t: number) => {
      const x = Math.round(target.x);
      const y = Math.round(target.y);
      const r = 3 + (Math.floor(t * 4) % 2);
      ctx!.fillStyle = COLORS.K;
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        ctx!.fillRect(x + dx * r, y + dy * r, 1, 1);
        ctx!.fillRect(x + dx * (r - 1), y + dy * (r - 1), 1, 1);
      }
      ctx!.fillRect(x, y, 1, 1);
    };

    function draw(t: number, tracking: boolean, _: number) {
      ctx!.fillStyle = COLORS.ground;
      ctx!.fillRect(0, 0, W, H);
      ctx!.fillStyle = COLORS.speck;
      for (const p of specks) ctx!.fillRect(p.x, p.y, 1, 1);

      for (const p of trail) {
        if (p.life < 0.5 && Math.floor(p.life * 20) % 2) continue;
        ctx!.fillStyle = p.life > 0.8 ? COLORS.trail : COLORS.trailFade;
        ctx!.fillRect(Math.round(p.x), Math.round(p.y), 1, 1);
      }

      if (tracking) drawTarget(t);
      drawUav(t, 9, 12, true); // ground shadow far below → sense of altitude

      // Clouds pass between the shadow and the aircraft.
      for (const cl of clouds) {
        const x = Math.round(cl.x);
        const y = Math.round(cl.y);
        ctx!.fillStyle = COLORS.cloudEdge;
        ctx!.fillRect(x + 2, y, cl.w - 4, cl.h);
        ctx!.fillRect(x, y + 2, cl.w, cl.h - 4);
        ctx!.fillStyle = COLORS.cloud;
        ctx!.fillRect(x + 3, y + 1, cl.w - 6, cl.h - 2);
        ctx!.fillRect(x + 1, y + 3, cl.w - 2, cl.h - 6);
      }

      drawUav(t, 0, 0, false);
    }

    // ---------- loop ----------
    let raf = 0;
    let last = performance.now();
    let visible = true;
    let hudTimer = 0;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const n = Math.ceil(dt / 0.01);
      let st = { tracking: false };
      for (let i = 0; i < n; i++) st = step(dt / n, now);
      draw(now / 1000, st.tracking, dt);

      hudTimer -= dt;
      if (hudRef?.current && hudTimer <= 0) {
        hudTimer = 0.15;
        const kn = Math.round(uav.v * 1.6);
        const bank = Math.round((uav.bank * 180) / Math.PI);
        hudRef.current.textContent = `${st.tracking ? "Loiter · cursor" : "Patrol"} · ${kn} kn · bank ${bank > 0 ? "+" : ""}${bank}°`;
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    let io: IntersectionObserver | undefined;
    if (!reduced) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerdown", onMove);
      host.addEventListener("pointerleave", onLeave);
      io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
      io.observe(host);
      raf = requestAnimationFrame(frame);
    } else if (hudRef?.current) {
      hudRef.current.textContent = "Standby";
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io?.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [hudRef]);

  return <canvas ref={canvasRef} className="sky-canvas" aria-hidden="true" />;
}
