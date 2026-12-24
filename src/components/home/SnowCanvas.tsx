"use client";

import { useEffect, useRef, useState } from "react";

/** How long new flakes keep appearing; the last ones then fall off screen. */
const SNOW_MS = 10_000;
/** Sprites are drawn once at this size, then only copied every frame. */
const SPRITE = 72;

type Kind = "glow" | "pearl" | "crystal" | "petal";

interface Flake {
  kind: Kind;
  x: number;
  y: number;
  size: number;
  speed: number;
  sway: number;
  phase: number;
  spin: number;
  opacity: number;
  /** 0 is far away, 1 is close; close flakes react more to the breeze. */
  depth: number;
}

const makeSprite = (paint: (ctx: CanvasRenderingContext2D) => void) => {
  const canvas = document.createElement("canvas");
  canvas.width = SPRITE;
  canvas.height = SPRITE;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.translate(SPRITE / 2, SPRITE / 2);
    paint(ctx);
  }
  return canvas;
};

const createSprites = (): Record<Kind, HTMLCanvasElement> => ({
  // Soft golden light behind the rest
  glow: makeSprite((ctx) => {
    const light = ctx.createRadialGradient(0, 0, 0, 0, 0, 34);
    light.addColorStop(0, "rgba(255, 246, 214, 0.95)");
    light.addColorStop(0.35, "rgba(233, 205, 120, 0.45)");
    light.addColorStop(1, "rgba(233, 205, 120, 0)");
    ctx.fillStyle = light;
    ctx.fillRect(-36, -36, 72, 72);
  }),

  // A pearl, or a drop of serum
  pearl: makeSprite((ctx) => {
    const body = ctx.createRadialGradient(-9, -11, 2, 0, 0, 30);
    body.addColorStop(0, "#ffffff");
    body.addColorStop(0.6, "#ffffff");
    body.addColorStop(0.88, "#f8f1e2");
    body.addColorStop(1, "#d9c48f");
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.arc(0, 0, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
    ctx.beginPath();
    ctx.ellipse(-10, -12, 7, 4.5, -0.7, 0, Math.PI * 2);
    ctx.fill();
  }),

  // Fine six-armed snowflake in the brand gold
  crystal: makeSprite((ctx) => {
    const gold = ctx.createLinearGradient(-30, -30, 30, 30);
    gold.addColorStop(0, "#f3dd8d");
    gold.addColorStop(0.5, "#d8b84a");
    gold.addColorStop(1, "#c39a3c");
    ctx.strokeStyle = gold;
    ctx.lineWidth = 3.4;
    ctx.lineCap = "round";
    for (let arm = 0; arm < 6; arm++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -31);
      ctx.moveTo(-8, -27);
      ctx.lineTo(0, -19);
      ctx.lineTo(8, -27);
      ctx.moveTo(-6, -15);
      ctx.lineTo(0, -9);
      ctx.lineTo(6, -15);
      ctx.stroke();
      ctx.rotate(Math.PI / 3);
    }
  }),

  // Blush rose petal
  petal: makeSprite((ctx) => {
    const blush = ctx.createLinearGradient(0, -30, 0, 30);
    blush.addColorStop(0, "#fbe3de");
    blush.addColorStop(0.6, "#f2bdb8");
    blush.addColorStop(1, "#dd9490");
    ctx.fillStyle = blush;
    ctx.beginPath();
    ctx.moveTo(0, 30);
    ctx.bezierCurveTo(-30, 12, -26, -26, -5, -29);
    ctx.quadraticCurveTo(0, -23, 5, -29);
    ctx.bezierCurveTo(26, -26, 30, 12, 0, 30);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 24);
    ctx.quadraticCurveTo(-5, 0, -2, -18);
    ctx.stroke();
  }),
});

const pickKind = (): Kind => {
  const roll = Math.random();
  if (roll < 0.21) return "glow";
  if (roll < 0.7) return "pearl";
  if (roll < 0.88) return "crystal";
  return "petal";
};

/** Smallest and largest size in pixels, by kind. */
const SIZES: Record<Kind, [number, number]> = {
  glow: [14, 34],
  pearl: [5, 12],
  crystal: [13, 26],
  petal: [14, 24],
};

export default function SnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const sprites = createSprites();
    let width = 0;
    let height = 0;
    let ratio = 1;
    const resize = () => {
      // Enough for soft shapes, and far fewer pixels than a 3x phone screen.
      ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
    };
    resize();
    window.addEventListener("resize", resize);

    // Moving the mouse sideways stirs a light breeze.
    let breeze = 0;
    let pointerX: number | null = null;
    const stir = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (pointerX !== null) {
        breeze += (event.clientX - pointerX) * 0.12;
        breeze = Math.max(-60, Math.min(60, breeze));
      }
      pointerX = event.clientX;
    };
    window.addEventListener("pointermove", stir, { passive: true });

    const createFlake = (y: number): Flake => {
      const kind = pickKind();
      const depth = Math.random();
      const [small, large] = SIZES[kind];
      return {
        kind,
        x: Math.random() * width,
        y,
        size: small + (large - small) * depth,
        speed: 65 + depth * 55 + (kind === "pearl" ? 15 : 0),
        sway: 10 + Math.random() * 22 + (kind === "petal" ? 16 : 0),
        phase: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 1.4,
        opacity: 0.7 + depth * 0.3,
        depth,
      };
    };

    // About 32 on a phone, 92 on a wide screen.
    let limit = Math.max(32, Math.min(92, Math.round(width / 15)));
    let flakes = Array.from({ length: limit }, () =>
      createFlake(-40 - Math.random() * height),
    );

    let frame = 0;
    let elapsed = 0;
    let slowFrames = 0;
    let last = performance.now();

    const draw = (now: number) => {
      const raw = now - last;
      last = now;
      // Capped, so returning to a background tab does not make flakes jump.
      const delta = Math.min(raw, 50);
      elapsed += delta;

      // A device that cannot keep up gets fewer flakes from now on.
      if (raw > 34 && raw < 500 && ++slowFrames > 20) {
        limit = Math.max(10, Math.round(limit / 2));
        slowFrames = 0;
      }

      breeze *= Math.pow(0.12, delta / 1000);
      const seconds = elapsed / 1000;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const falling: Flake[] = [];
      for (const flake of flakes) {
        flake.y += (flake.speed * delta) / 1000;
        flake.x += (breeze * (0.4 + flake.depth) * delta) / 1000;

        if (flake.y - flake.size > height) {
          if (elapsed < SNOW_MS && falling.length < limit) {
            falling.push(createFlake(-40));
          }
          continue;
        }
        // Not on screen yet when the snow stops: drop it.
        if (elapsed >= SNOW_MS && flake.y + flake.size < 0) continue;
        falling.push(flake);
        if (flake.y + flake.size < 0) continue;

        const x = flake.x + Math.sin(seconds * 0.8 + flake.phase) * flake.sway;
        const angle = flake.phase + seconds * flake.spin;
        const scale = (flake.size / SPRITE) * ratio;
        // Petals turn over as they fall; pearls and glows have no rotation.
        const turn =
          flake.kind === "petal"
            ? 0.35 + 0.65 * Math.abs(Math.cos(seconds * 1.3 + flake.phase))
            : 1;
        const rotates = flake.kind === "petal" || flake.kind === "crystal";
        const cos = rotates ? Math.cos(angle) : 1;
        const sin = rotates ? Math.sin(angle) : 0;

        // Crystals glint now and then.
        ctx.globalAlpha =
          flake.kind === "crystal"
            ? flake.opacity * (0.82 + 0.18 * Math.sin(seconds * 3 + flake.phase))
            : flake.opacity;
        ctx.setTransform(
          cos * scale * turn,
          sin * scale * turn,
          -sin * scale,
          cos * scale,
          x * ratio,
          flake.y * ratio,
        );
        ctx.drawImage(sprites[flake.kind], -SPRITE / 2, -SPRITE / 2);
      }
      flakes = falling;

      if (flakes.length) frame = requestAnimationFrame(draw);
      else setFinished(true);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", stir);
    };
  }, []);

  if (finished) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
