import { motion } from "framer-motion";
import { Users, Star } from "lucide-react";
import SectionHeader from "../SectionHeader";
import { growth, leadership, growthQuote } from "../../data/presentation";

export default function SlideGrowth() {
  return (
    <>
      <div className="slide-motif slide-motif-base" aria-hidden="true" />
      <SectionHeader
        eyebrow="Self Development"
        title={
          <>
            My <em>Growth at AIS</em>
          </>
        }
      />

      <motion.blockquote
        className="growth-quote"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.55 }}
      >
        {growthQuote}
      </motion.blockquote>

      <div className="growth-list">
        {growth.map((g, i) => (
          <motion.div
            className="growth-item"
            key={i}
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.75 + i * 0.09 }}
          >
            <span className="dot" />
            <span>{g}</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="leadership-band"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.4 }}
      >
        <div className="leadership-tag">
          <Users size={15} /> {leadership[0]}
        </div>
        <div className="leadership-tag">
          <Star size={15} /> {leadership[1]}
        </div>
      </motion.div>
    </>
  );
}
