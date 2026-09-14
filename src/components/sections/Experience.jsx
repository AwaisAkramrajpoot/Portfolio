import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import ExperienceButton from "../ui/ExperienceButton";
import ExperienceDetail from "../ui/ExperienceDetail";
import MotionReveal from "../ui/MotionReveal";
import { fadeUp, staggerContainer } from "../../utils/motionVariants";
import { experiences } from "../../data/experiences";

const Experience = () => {
  const [selectedExperience, setSelectedExperience] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title="Professional"
          highlight="Journey"
          description="Click on each role to explore my career progression and achievements"
        />

        <div className="grid lg:grid-cols-12 gap-8">
          <MotionReveal
            variants={staggerContainer}
            className="lg:col-span-4 space-y-4"
          >
            {experiences.map((exp, idx) => (
              <motion.div key={exp.id} variants={fadeUp}>
                <ExperienceButton
                  experience={exp}
                  isActive={selectedExperience === idx}
                  onClick={() => setSelectedExperience(idx)}
                />
              </motion.div>
            ))}
          </MotionReveal>

          <MotionReveal variants={fadeUp} className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedExperience}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <ExperienceDetail experience={experiences[selectedExperience]} />
              </motion.div>
            </AnimatePresence>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};

export default Experience;
