import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

export default function SectionHeader({ title, highlight, subtitle }) {
  const reduce = useReducedMotion();

  const anim = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.6 },
          transition: { duration: 0.6, delay, ease: EASE },
        };

  return (
    <div className="mb-10 sm:mb-12 max-w-2xl text-center mx-auto px-1">
      <motion.h2 {...anim(0)} className="text-3xl sm:text-4xl font-bold">
        {title} <span className="text-brand-400">{highlight}</span>
      </motion.h2>
      {subtitle && (
        <motion.p
          {...anim(0.1)}
          className="mt-3 text-sm sm:text-base text-center max-w-2xl mx-auto text-slate-600"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
