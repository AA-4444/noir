import { motion } from "framer-motion";
import { useEffect, useMemo, useRef } from "react";

import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import grid7 from "@/assets/grid-7.jpg";
import grid8 from "@/assets/grid-8.jpg";

type Photo = {
  id: number;
  src: string;
  w: number;
  h: number;
  x: number;
  y: number;
  invert: boolean;
  phase: number;
};

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(n: number, a: number, b: number) {
  return Math.max(a, Math.min(b, n));
}

function wrap(n: number, size: number) {
  const m = n % size;
  return m < 0 ? m + size : m;
}

function overlaps(
  a: { x: number; y: number; w: number; h: number },
  b: { x: number; y: number; w: number; h: number },
  pad: number
) {
  return !(
    a.x + a.w + pad < b.x ||
    a.x > b.x + b.w + pad ||
    a.y + a.h + pad < b.y ||
    a.y > b.y + b.h + pad
  );
}

const ScanCard = ({
  src,
  w,
  h,
  invert,
  phase,
}: {
  src: string;
  w: number;
  h: number;
  invert: boolean;
  phase: number;
}) => {
  const duration = invert ? 3.6 : 3.0;

  return (
    <div
      className="relative overflow-hidden shadow-2xl bg-white p-1"
      style={{
        width: w,
        height: h,
        backfaceVisibility: "hidden",
        transform: "translateZ(0)",
      }}
    >
      <img
        src={src}
        draggable={false}
        alt=""
        className="absolute inset-1 w-[calc(100%-0.5rem)] h-[calc(100%-0.5rem)] object-cover select-none pointer-events-none"
        style={{
          filter: invert
            ? "grayscale(1) invert(1) contrast(1.15)"
            : "grayscale(1) contrast(1.08)",
        }}
      />

      <motion.div
        className="absolute inset-1 overflow-hidden pointer-events-none"
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={{ clipPath: ["inset(0 0 100% 0)", "inset(0 0 0% 0)"] }}
        transition={{
          duration,
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear",
          delay: phase,
        }}
        style={{
          willChange: "clip-path",
          transform: "translateZ(0)",
        }}
      >
        <img
          src={src}
          draggable={false}
          alt=""
          className="w-full h-full object-cover select-none"
          style={{ filter: "none" }}
        />
      </motion.div>

      <div
        className="absolute inset-1 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.18), rgba(0,0,0,0.00) 40%, rgba(0,0,0,0.10))",
          mixBlendMode: "multiply",
        }}
      />
    </div>
  );
};

const About = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const offset = useRef({ x: 0, y: 0 });
  const vel = useRef({ x: 0, y: 0 });
  const isDown = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);

  const sources = useMemo(
    () => [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6, grid7, grid8],
    []
  );

  const { tileW, tileH, photos } = useMemo(() => {
    const rng = mulberry32(1337);

    const TILE_W = 4200;
    const TILE_H = 2600;

    const PAD = 36;
    const EDGE = 90;
    const MAX_TRIES = 2200;

    const TARGET_COVERAGE = 0.55; 
    const MAX_ITEMS = 70; 

    const makeItem = (id: number, sizeTier: "L" | "M" | "S") => {
      const src = sources[id % sources.length];

      let w: number;
      if (sizeTier === "L") w = Math.round(320 + rng() * 300); // 320–620
      else if (sizeTier === "M") w = Math.round(210 + rng() * 220); // 210–430
      else w = Math.round(140 + rng() * 140); // 140–280

      const ratio = 1.15 + rng() * 0.85;
      const h = Math.round(w * ratio);

      const invert = rng() < 0.35;
      const phase = (id % 11) * 0.16 + (invert ? 0.22 : 0);

      return { id, src, w, h, invert, phase };
    };

    const placed: Photo[] = [];
    let usedArea = 0;

    const place = (item: ReturnType<typeof makeItem>) => {
      for (let tries = 0; tries < MAX_TRIES; tries++) {
        const x = EDGE + Math.round(rng() * (TILE_W - EDGE * 2 - item.w));
        const y = EDGE + Math.round(rng() * (TILE_H - EDGE * 2 - item.h));

        const box = { x, y, w: item.w, h: item.h };
        const hit = placed.some((p) => overlaps(box, p, PAD));

        if (!hit) {
          placed.push({ ...item, x, y });
          usedArea += item.w * item.h;
          return true;
        }
      }
      return false;
    };

    let id = 1;

    const initialLarge = 10;
    for (let i = 0; i < initialLarge; i++) {
      place(makeItem(id++, "L"));
      if (id > MAX_ITEMS) break;
    }

    const tileArea = TILE_W * TILE_H;

    while (id <= MAX_ITEMS && usedArea / tileArea < TARGET_COVERAGE) {
      const r = rng();
      const tier: "L" | "M" | "S" = r < 0.18 ? "L" : r < 0.72 ? "M" : "S";
      const ok = place(makeItem(id++, tier));

      if (!ok) {
        const okSmall = place(makeItem(id++, "S"));
        if (!okSmall) break;
      }
    }

    return { tileW: TILE_W, tileH: TILE_H, photos: placed };
  }, [sources]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      vel.current.x += e.deltaX * 0.55;
      vel.current.y += e.deltaY * 0.55;
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel as any);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const onPointerDown = (e: PointerEvent) => {
      isDown.current = true;
      last.current = { x: e.clientX, y: e.clientY };
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDown.current) {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const nx = (e.clientX - cx) / (r.width / 2);
        const ny = (e.clientY - cy) / (r.height / 2);
        vel.current.x += clamp(nx, -1, 1) * 0.9;
        vel.current.y += clamp(ny, -1, 1) * 0.9;
        return;
      }

      const dx = e.clientX - last.current.x;
      const dy = e.clientY - last.current.y;
      last.current = { x: e.clientX, y: e.clientY };
      vel.current.x -= dx * 1.15;
      vel.current.y -= dy * 1.15;
    };

    const onPointerUp = () => {
      isDown.current = false;
    };

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  useEffect(() => {
    const tick = () => {
      offset.current.x = wrap(offset.current.x + vel.current.x, tileW);
      offset.current.y = wrap(offset.current.y + vel.current.y, tileH);

      vel.current.x *= 0.88;
      vel.current.y *= 0.88;

      const canvas = wrapRef.current?.querySelector<HTMLDivElement>("[data-canvas]");
      if (canvas) {
        canvas.style.transform = `translate3d(${-offset.current.x}px, ${-offset.current.y}px, 0)`;
      }

      raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [tileW, tileH]);

  const tiles = useMemo(() => {
    const arr: Array<{ tx: number; ty: number }> = [];
    for (let ty = -1; ty <= 1; ty++) for (let tx = -1; tx <= 1; tx++) arr.push({ tx, ty });
    return arr;
  }, []);

  return (
    <section
      id="about"
      className="relative min-h-screen w-full overflow-hidden bg-[#E8E4DC] font-inter pt-[var(--header-h)]"
    >
      <div className="absolute top-0 left-0 right-0 z-10 pointer-events-none">
        <div className="mx-auto max-w-7xl px-6 md:px-12 pt-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-blue-500 mb-4 block">
              Selected Works
            </span>
            <h3 className="text-3xl md:text-4xl lg:text-5xl text-neutral-900 font-light">
              Gallery
            </h3>
            <p className="text-blue-500 mt-3 text-sm">Scroll / drag / move</p>
          </motion.div>
        </div>
      </div>

      <div
        ref={wrapRef}
        className="relative h-[100vh] w-full cursor-grab active:cursor-grabbing overflow-hidden"
        style={{ touchAction: "none" }}
      >
        <div
          data-canvas
          className="absolute left-0 top-0 will-change-transform"
          style={{ width: tileW * 3, height: tileH * 3 }}
        >
          {tiles.map(({ tx, ty }) => (
            <div
              key={`${tx}:${ty}`}
              className="absolute left-0 top-0"
              style={{ transform: `translate3d(${(tx + 1) * tileW}px, ${(ty + 1) * tileH}px, 0)` }}
            >
              {photos.map((p) => (
                <motion.div
                  key={`${tx}:${ty}:${p.id}`}
                  className="absolute"
                  style={{
                    left: p.x,
                    top: p.y,
                    willChange: "transform",
                    transform: "translateZ(0)",
                  }}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, ease: [0.25, 0.4, 0.25, 1] }}
                  whileHover={{ scale: 1.04, zIndex: 30 }}
                >
                  <ScanCard src={p.src} w={p.w} h={p.h} invert={p.invert} phase={p.phase} />
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;