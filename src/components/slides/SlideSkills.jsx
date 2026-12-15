import { motion } from "framer-motion";
import SectionHeader from "../SectionHeader";
import { skills } from "../../data/presentation";

const codeLines = [
  "> npm run build",
  "$ Get-ChildItem -Path ./skills",
  "const semester = await learn(AIS);",
  "SELECT growth FROM student;",
  "<section class=\"semester\">",
  "php artisan serve  # keep going",
];

export default function SlideSkills() {
  return (
    <>
      <div className="slide-motif slide-motif-base" aria-hidden="true" />
      <div className="code-rain" aria-hidden="true">
        {Array.from({ length: 6 })
          .flatMap(() => codeLines)
          .map((l, i) => (
            <div key={i}>{l}</div>
          ))}
      </div>

      <SectionHeader
        eyebrow="Technical Learning"
        title={
          <>
            What I <em>Have Learned</em>
          </>
        }
      />

      <div className="skill-field">
        {skills.map((s, i) => (
          <motion.div
            className="skill-chip"
            key={s}
            initial={{ opacity: 0, y: 26, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.55,
              delay: 0.4 + i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {s}
          </motion.div>
        ))}
      </div>
    </>
  );
}
