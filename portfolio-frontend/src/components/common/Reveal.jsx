import { motion, useReducedMotion } from "framer-motion";

// Premium "expo-out" easing — quick start, soft, confident settle.
const EASE = [0.22, 1, 0.36, 1];

/**
 * Scroll-reveal wrapper: fades + rises + softly unblurs when it enters view.
 * Layout-neutral (only animates opacity/transform/filter). Honors
 * prefers-reduced-motion by rendering statically.
 *
 * Backwards compatible: <Reveal delay={0.2}>…</Reveal> still works.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 30,
  x = 0,
  blur = true,
  duration = 0.7,
  once = true,
  className = "",
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y,
        x,
        filter: blur ? "blur(6px)" : "blur(0px)",
      }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
