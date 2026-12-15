import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { student, closingSubtitle } from "../../data/presentation";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.16, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 26, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function SlideClosing({ onRestart }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
      }}
    >
      <div className="slide-motif slide-motif-soft" aria-hidden="true" />
      <div className="logo-mark" variants={item} style={{ marginTop: "1rem", marginBottom: "2.5rem" }}>
        <motion.img
          src={student.logo}
          alt="AIS logo"
          style={{ height: "clamp(80px, 11vh, 140px)", width: "auto" }}
        />
      </div>

      <motion.h2 className="slide-title closing-title" variants={item}>
        Thank <em>You</em>
      </motion.h2>

      <motion.p
        className="closing-sub"
        variants={item}
        style={{ marginTop: "1.5rem" }}
      >
        {closingSubtitle}
      </motion.p>

      <motion.p
        className="opening-name"
        variants={item}
        style={{
          position: "relative",
          left: "auto",
          bottom: "auto",
          right: "auto",
          top: "auto",
          textAlign: "center",
          marginTop: "1.5rem",
        }}
      >
        {student.name}
      </motion.p>
      <motion.p
        className="opening-school"
        variants={item}
        style={{
          position: "relative",
          left: "auto",
          bottom: "auto",
          right: "auto",
          top: "auto",
          textAlign: "center",
          marginTop: "0.5rem",
        }}
      >
        {student.school}
      </motion.p>

      <motion.button
        className="restart-btn"
        onClick={onRestart}
        variants={item}
        style={{ marginTop: "3rem" }}
      >
        <RotateCcw size={14} /> Restart Presentation
      </motion.button>
    </motion.div>
  );
}
