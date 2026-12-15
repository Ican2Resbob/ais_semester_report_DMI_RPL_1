import { motion } from "framer-motion";
import { experience, student } from "../../data/presentation";

export default function SlideExperience() {
  return (
    <>
      <div className="slide-motif slide-motif-lines" aria-hidden="true" />
      <motion.p
        className="eyebrow"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        My AIS Experience
      </motion.p>
      <motion.h2
        className="slide-title"
        initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.7, delay: 0.28 }}
      >
        Beyond the <em>Classroom</em>
      </motion.h2>

      <div className="exp-layout">
        <motion.div
          className="experience-photo"
          initial={{ opacity: 0, x: -40, filter: "blur(8px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={student.childhoodPortrait}
            alt={`${student.name} as a child holding two cats`}
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </motion.div>

        <div className="exp-lines">
          {experience.map((line, i) => (
            <motion.p
              className="exp-line"
              key={i}
              initial={{ opacity: 0, x: 34 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.6 + i * 0.13,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {line}
            </motion.p>
          ))}
        </div>
      </div>
    </>
  );
}
