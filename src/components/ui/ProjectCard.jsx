import { motion, useReducedMotion } from "framer-motion";
import { ArrowRightOutlined, GithubOutlined } from "@ant-design/icons";
import ProjectPreview from "./ProjectPreview";

const ProjectCard = ({ project, onOpen }) => {
  const reduceMotion = useReducedMotion();
  const handleOpen = () => onOpen?.(project);

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleOpen();
    }
  };

  const isRepoOnly =
    project.slug === "sprintflow" ||
    Boolean(project.githubUrl && !project.iframeUrl);
  const previewUrl = isRepoOnly ? null : project.url;

  return (
    <motion.article
      onClick={handleOpen}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      whileHover={
        reduceMotion
          ? undefined
          : { y: -6, borderColor: "rgba(56,189,248,0.35)" }
      }
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="group relative block bg-gradient-to-br from-white/[0.09] to-white/[0.03] backdrop-blur-sm border border-white/10 rounded-2xl p-5 sm:p-8 hover:shadow-2xl hover:shadow-sky-500/10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0f1e]"
      aria-label={`View details for ${project.name}`}
    >
      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-sky-500/5 via-transparent to-blue-600/5" />

      <div className="relative flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-6 mb-5 sm:mb-6">
        <div className="flex-1 min-w-0 order-2 sm:order-1">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {project.category && (
              <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-sky-400/90 bg-sky-500/10 border border-sky-500/25 px-2 py-0.5 rounded-md">
                {project.category}
              </span>
            )}
            {project.tags?.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[10px] sm:text-[11px] text-gray-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-sky-400 transition-colors mb-3">
            {project.name}
          </h3>

          <span className="inline-flex items-center bg-sky-500/15 border border-sky-500/30 text-sky-300 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium mb-4">
            {project.type}
          </span>

          <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
            {project.description}
          </p>
        </div>

        <div className="shrink-0 order-1 sm:order-2 self-end sm:self-start">
          {previewUrl ? (
            <ProjectPreview
              url={previewUrl}
              name={project.name}
              projectId={project.id}
              previewImage={project.previewImage}
            />
          ) : (
            <div className="relative shrink-0 w-full sm:w-44 md:w-52 lg:w-56 h-32 sm:h-36 rounded-xl overflow-hidden border border-white/10 bg-gradient-to-br from-sky-500/10 via-[#0d1428] to-blue-600/10 flex flex-col items-center justify-center gap-2 group-hover:border-sky-500/40 transition-all">
              <GithubOutlined className="text-3xl text-sky-400" />
              <span className="text-xs text-gray-300">GitHub Repository</span>
            </div>
          )}
        </div>
      </div>

      <ul className="relative space-y-2.5 mb-5 sm:mb-6">
        {project.highlights.slice(0, 3).map((highlight, i) => (
          <li
            key={i}
            className="flex items-start gap-2.5 text-sm text-gray-300 leading-relaxed"
          >
            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <div className="relative flex flex-wrap gap-2 mb-5 sm:mb-6">
        {(project.tech || []).slice(0, 8).map((item) => (
          <span
            key={item}
            className="bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs text-gray-300"
          >
            {item}
          </span>
        ))}
        {(project.tech || []).length > 8 && (
          <span className="text-[11px] sm:text-xs text-gray-500 self-center">
            +{project.tech.length - 8} more
          </span>
        )}
      </div>

      {project.metrics && (
        <div className="relative grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-5">
          {Object.entries(project.metrics).map(([key, value]) => (
            <div
              key={key}
              className="bg-white/5 border border-white/10 rounded-lg p-3 sm:p-4 text-center group-hover:border-white/15 transition-colors"
            >
              <div className="text-sm sm:text-base font-bold text-sky-400 mb-1 truncate">
                {value}
              </div>
              <div className="text-[10px] sm:text-xs text-gray-400 capitalize">
                {key}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="relative flex items-center justify-between pt-1">
        <span className="text-xs sm:text-sm text-gray-500">
          {isRepoOnly ? "Repository project" : "Click for details"}
        </span>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 group-hover:gap-2.5 transition-all">
          View project
          <ArrowRightOutlined className="text-xs" />
        </span>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
