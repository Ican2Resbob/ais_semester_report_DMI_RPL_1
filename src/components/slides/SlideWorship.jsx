import { motion } from "framer-motion";
import { MoonStar } from "lucide-react";
import SectionHeader from "../SectionHeader";
import Donut from "../Donut";
import { worship, sunnah } from "../../data/presentation";

export default function SlideWorship() {
  return (
    <>
      <div className="slide-motif slide-motif-lines" aria-hidden="true" />
      <SectionHeader
        eyebrow="Consistency in Worship"
        title={
          <>
            My <em>Worship Report</em>
          </>
        }
        sub="Jamaah attendance throughout the semester"
      />

      <div className="worship-grid">
        {worship.map((w, i) => (
          <motion.div
            key={w.name}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35 + i * 0.1 }}
          >
            <Donut value={w.value} label={w.name} delay={0.45 + i * 0.12} />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="sunnah-panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.1 }}
      >
        <MoonStar size={26} color="#C4F8FF" />
        <span className="s-num">{sunnah.averagePerDay}×</span>
        <div className="s-txt">
          <b>{sunnah.label}</b>
          <span>{sunnah.note}</span>
        </div>
      </motion.div>
    </>
  );
}
