import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";

interface ReasonCardProps {
  text: string;
  index: number;
}

export function ReasonCard({ text, index }: ReasonCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 140, damping: 18 });
  const sy = useSpring(my, { stiffness: 140, damping: 18 });
  const rotateY = useTransform(sx, [-1, 1], [-8, 8]);
  const rotateX = useTransform(sy, [-1, 1], [6, -6]);

  const handleMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.15,
      }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 5 + (index % 3),
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.2,
        }}
      >
        <motion.div
          ref={ref}
          onMouseMove={handleMove}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => {
            setHover(false);
            reset();
          }}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          whileHover={{ y: -6 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className="group relative overflow-hidden rounded-2xl glass-panel p-5 text-left"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(circle at 30% 20%, oklch(0.78 0.16 350 / 0.3), transparent 60%)",
              boxShadow: "inset 0 0 0 1px oklch(0.82 0.16 350 / 0.5)",
            }}
          />
          <p
            className="relative text-sm leading-relaxed text-starlight/90 md:text-[15px]"
            style={{ transform: "translateZ(20px)" }}
          >
            {text}
          </p>

          {hover &&
            Array.from({ length: 6 }).map((_, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20, x: Math.random() * 100 - 50 }}
                animate={{ opacity: [0, 1, 0], y: -50 }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.25 }}
                className="pointer-events-none absolute bottom-2 left-1/2 h-1 w-1 rounded-full"
                style={{
                  background: i % 2 ? "oklch(0.85 0.16 350)" : "oklch(0.9 0.09 55)",
                  boxShadow: "0 0 8px currentColor",
                }}
              />
            ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
