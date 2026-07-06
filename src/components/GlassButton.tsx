import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, type ButtonHTMLAttributes, type ReactNode } from "react";

interface GlassButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  children: ReactNode;
  size?: "md" | "lg";
  variant?: "rose" | "ghost";
}

/**
 * Premium glassmorphism button with magnetic hover, glow, ripple, and press animation.
 */
export function GlassButton({
  children,
  size = "md",
  variant = "rose",
  className = "",
  onClick,
  ...rest
}: GlassButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 200, damping: 20 });
  const y = useSpring(my, { stiffness: 200, damping: 20 });
  const rx = useTransform(y, [-20, 20], [8, -8]);
  const ry = useTransform(x, [-20, 20], [-8, 8]);

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 30);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 30);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = ref.current;
    if (btn) {
      const r = btn.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "pointer-events-none absolute rounded-full";
      const size = Math.max(r.width, r.height) * 1.2;
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - r.left - size / 2}px`;
      ripple.style.top = `${e.clientY - r.top - size / 2}px`;
      ripple.style.background = "radial-gradient(circle, oklch(1 0 0 / 0.6), transparent 60%)";
      ripple.style.transform = "scale(0)";
      ripple.style.transition = "transform 700ms ease-out, opacity 700ms ease-out";
      btn.appendChild(ripple);
      requestAnimationFrame(() => {
        ripple.style.transform = "scale(1)";
        ripple.style.opacity = "0";
      });
      setTimeout(() => ripple.remove(), 750);
    }
    onClick?.(e);
  };

  const sizes = size === "lg" ? "px-10 py-5 text-lg" : "px-7 py-3.5 text-sm";
  const variants = variant === "rose" ? "text-starlight" : "text-starlight/85";

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={handleClick}
      style={{ x, y, rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      whileTap={{ scale: 0.96 }}
      whileHover={{ scale: 1.04 }}
      transition={{ type: "spring", stiffness: 250, damping: 18 }}
      className={`group relative isolate overflow-hidden rounded-full font-medium tracking-wide ${sizes} ${variants} ${className}`}
      {...(rest as React.ComponentPropsWithoutRef<typeof motion.button>)}
    >
      {/* Glass background */}
      <span className="absolute inset-0 rounded-full glass-panel" />
      {/* Rose gradient overlay */}
      {variant === "rose" && (
        <span
          className="absolute inset-0 rounded-full opacity-80 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: "var(--gradient-rose)", mixBlendMode: "overlay" }}
        />
      )}
      {/* Inner glow ring */}
      <span
        className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ boxShadow: "var(--glow-rose)" }}
      />
      {/* Shimmer */}
      <span
        className="absolute inset-y-0 -inset-x-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(110deg, transparent 40%, oklch(1 0 0 / 0.3) 50%, transparent 60%)",
          animation: "shimmer 2.4s linear infinite",
          backgroundSize: "200% 100%",
        }}
      />
      <span className="relative z-10 flex items-center justify-center gap-2 whitespace-nowrap">
        {children}
      </span>
    </motion.button>
  );
}
