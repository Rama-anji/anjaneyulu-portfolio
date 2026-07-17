import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef } from "react";

/**
 * Tilt3D
 * Wraps children in a perspective container that rotates in 3D toward the
 * cursor. Children placed inside <TiltLayer depth={n}/> pop out (translateZ)
 * and parallax naturally as the card tilts.
 *
 * - Smooth spring motion (framer-motion)
 * - Disabled for touch input and users who prefer reduced motion
 */
export default function Tilt3D({
  children,
  className = "",
  max = 12,
  perspective = 1000,
  glare = true,
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  // Normalized pointer position within the element: -0.5 .. 0.5
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const spring = { stiffness: 150, damping: 18, mass: 0.6 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);

  const rotateY = useTransform(sx, [-0.5, 0.5], [-max, max]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [max, -max]);

  // Glare highlight follows the cursor across the surface
  const glareX = useTransform(sx, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(sy, [-0.5, 0.5], ["0%", "100%"]);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.55), transparent 55%)`
  );

  const handleMove = (e) => {
    if (reduce || e.pointerType === "touch" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ perspective }}
      className={className}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full w-full"
      >
        {children}

        {glare && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[2rem] mix-blend-overlay"
            style={{
              transform: "translateZ(1px)",
              background: glareBackground,
            }}
          />
        )}
      </motion.div>
    </div>
  );
}

/**
 * TiltLayer — gives its children a fixed depth (translateZ) so they float
 * above the card and parallax as it rotates. Use higher depth = closer.
 */
export function TiltLayer({ depth = 0, className = "", style, children }) {
  return (
    <div
      className={className}
      style={{
        transform: `translateZ(${depth}px)`,
        transformStyle: "preserve-3d",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
