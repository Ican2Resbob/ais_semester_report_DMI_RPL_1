import { motion } from "framer-motion";

/**
 * Elegant animated donut chart (SVG).
 * value: 0-100. Sky segment = achieved, sky-faint = remainder.
 */
export default function Donut({ value, label, delay = 0 }) {
  const size = 120;
  const stroke = 9;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const filled = (value / 100) * c;

  return (
    <div className="donut-item">
      <div className="donut-wrap">
        <svg width="100%" height="100%" viewBox={`0 0 ${size} ${size}`}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="rgba(243,233,220,0.14)"
            strokeWidth={stroke}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="#C4F8FF"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={{ strokeDashoffset: c - filled }}
            transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <div className="donut-center">
          <AnimatedPercent value={value} delay={delay} />
        </div>
      </div>
      <div className="donut-label">{label}</div>
    </div>
  );
}

function AnimatedPercent({ value, delay }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: delay + 0.3, duration: 0.5 }}
    >
      {value}%
    </motion.span>
  );
}
