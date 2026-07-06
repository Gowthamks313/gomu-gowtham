import { useEffect, useRef } from "react";

/**
 * Layered animated cosmic background: canvas starfield + nebula + aurora + shooting stars.
 * Never static. Fixed positioned behind everything.
 */
export function GalaxyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.scale(dpr, dpr);

    type Star = {
      x: number;
      y: number;
      z: number;
      r: number;
      tw: number;
      twSpeed: number;
      hue: number;
    };
    const STAR_COUNT = Math.min(600, Math.floor((width * height) / 2400));
    const stars: Star[] = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 0.9 + 0.1,
      r: Math.random() * 1.4 + 0.2,
      tw: Math.random() * Math.PI * 2,
      twSpeed: Math.random() * 0.03 + 0.005,
      hue: Math.random() > 0.85 ? 330 : Math.random() > 0.6 ? 280 : 220,
    }));

    let cameraOffset = 0;
    let raf = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      cameraOffset += 0.05;

      for (const s of stars) {
        s.tw += s.twSpeed;
        const alpha = 0.4 + Math.sin(s.tw) * 0.4 * s.z;
        const parallax = (cameraOffset * s.z * 0.4) % width;
        const x = (s.x + parallax) % width;
        ctx.beginPath();
        ctx.fillStyle = `hsla(${s.hue}, 80%, 85%, ${alpha})`;
        ctx.shadowColor = `hsla(${s.hue}, 90%, 75%, ${alpha})`;
        ctx.shadowBlur = s.r * 4 * s.z;
        ctx.arc(x, s.y, s.r * s.z, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      raf = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.scale(dpr, dpr);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Deep cosmic gradient base */}
      <div className="absolute inset-0" style={{ background: "var(--gradient-cosmic)" }} />

      {/* Nebula clouds */}
      <div
        className="absolute -inset-[20%] animate-aurora opacity-70 mix-blend-screen blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 30% 40%, oklch(0.55 0.25 320 / 0.55), transparent 60%), radial-gradient(ellipse 50% 45% at 75% 65%, oklch(0.5 0.22 260 / 0.5), transparent 65%), radial-gradient(ellipse 40% 30% at 60% 20%, oklch(0.65 0.18 30 / 0.35), transparent 70%)",
        }}
      />

      {/* Aurora ribbon */}
      <div
        className="absolute inset-x-0 top-1/3 h-[40vh] animate-aurora opacity-40 mix-blend-screen blur-2xl"
        style={{ background: "var(--gradient-aurora)", animationDelay: "-6s" }}
      />

      {/* Canvas starfield */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Fog layer */}
      <div
        className="absolute inset-0 opacity-30 mix-blend-soft-light"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 40%, oklch(0.05 0.02 290 / 0.8) 100%)",
        }}
      />

      {/* Shooting stars */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute h-px w-24 opacity-0"
          style={{
            top: `${10 + i * 20}%`,
            left: "-10%",
            background: "linear-gradient(90deg, transparent, oklch(0.98 0.02 320), transparent)",
            filter: "drop-shadow(0 0 6px oklch(0.9 0.1 320))",
            animation: `shooting-star ${6 + i * 2}s ${i * 4 + 3}s linear infinite`,
            // @ts-expect-error css var
            "--angle": "-18deg",
          }}
        />
      ))}
    </div>
  );
}
