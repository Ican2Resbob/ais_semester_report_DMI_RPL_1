import { motion } from "framer-motion";
import SectionHeader from "../SectionHeader";
import { grades } from "../../data/presentation";

export default function SlideGrades() {
  return (
    <>
      <div className="slide-motif slide-motif-base" aria-hidden="true" />
      <SectionHeader
        eyebrow="Academic Progress"
        title={
          <>
            My <em>Academic Report</em>
          </>
        }
      />
      <div className="grade-grid">
        {grades.map((g, i) => (
          <motion.div
            className="grade-card"
            key={i}
            initial={{ opacity: 0, y: 30, rotate: i % 2 ? 1.2 : -1.2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.45 + i * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="g-index">{String(i + 1).padStart(2, "0")}</span>
            <div className="g-subject">{g.subject}</div>
            <div className="g-grade">{g.grade}</div>
            <div className="g-insight">{g.insight}</div>
          </motion.div>
        ))}
      </div>
    </>
  );
}
