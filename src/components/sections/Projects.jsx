import { useState, useCallback, useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import ProjectCard from "../ui/ProjectCard";
import ProjectModal from "../ui/ProjectModal";
import { projects } from "../../data/projects";

const EASE = [0.22, 1, 0.36, 1];

const ProjectReveal = ({ children, index }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.1, margin: "100px 0px" });
  const [visible, setVisible] = useState(Boolean(reduceMotion));

  useEffect(() => {
    if (inView) setVisible(true);
  }, [inView]);

  // Failsafe so cards never stay blank if IntersectionObserver misses
  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = setTimeout(() => setVisible(true), 1800 + index * 120);
    return () => clearTimeout(timer);
  }, [index, reduceMotion]);

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        visible
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 40 }
      }
      transition={{ duration: 0.55, delay: visible ? Math.min(index, 3) * 0.06 : 0, ease: EASE }}
    >
      {children}
    </motion.div>
  );
};

const Projects = () => {
  const [selected, setSelected] = useState(null);

  const openProject = useCallback((project) => {
    setSelected(project);
  }, []);

  const closeProject = useCallback(() => {
    setSelected(null);
  }, []);

  return (
    <section id="projects" className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.06),transparent_60%)]" />

      <div className="relative max-w-6xl mx-auto">
        <SectionHeader
          title="Featured"
          highlight="Projects"
          description="Production SaaS, AI platforms, and full-stack systems I've built and shipped"
        />

        <div className="space-y-8">
          {projects.map((project, index) => (
            <ProjectReveal key={project.id} index={index}>
              <ProjectCard project={project} onOpen={openProject} />
            </ProjectReveal>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selected}
        isOpen={Boolean(selected)}
        onClose={closeProject}
      />
    </section>
  );
};

export default Projects;
