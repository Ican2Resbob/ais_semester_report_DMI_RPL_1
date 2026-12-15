import { motion } from "framer-motion";

export default function SectionHeader({ eyebrow, title, sub }) {
  return (
    <>
      <motion.p
        className="eyebrow"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        className="slide-title"
        initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.7, delay: 0.28 }}
      >
        {title}
      </motion.h2>
      <motion.div
        className="title-rule"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.7, delay: 0.5 }}
      />
      {sub && (
        <motion.p
          className="slide-sub"
          style={{ marginTop: "1rem" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {sub}
        </motion.p>
      )}
    </>
  );
}
