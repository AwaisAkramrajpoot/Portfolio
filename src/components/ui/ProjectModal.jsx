import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CloseOutlined,
  ExportOutlined,
  GithubOutlined,
  CheckCircleOutlined,
  LoadingOutlined,
  GlobalOutlined,
} from "@ant-design/icons";
import { externalLinkProps, normalizeUrl } from "../../utils/links";
import TechBadges from "./TechBadges";

const buildMicrolinkUrl = (url) => {
  const params = new URLSearchParams({
    url,
    screenshot: "true",
    meta: "false",
    embed: "screenshot.url",
    "viewport.width": "1440",
    "viewport.height": "900",
    waitUntil: "networkidle2",
  });
  return `https://api.microlink.io/?${params.toString()}`;
};

const ProjectMedia = ({ project, tryIframe, isRepoOnly, liveUrl }) => {
  const [iframeState, setIframeState] = useState(tryIframe ? "loading" : "blocked");
  const [shotLoading, setShotLoading] = useState(true);
  const [shotError, setShotError] = useState(false);

  const screenshotSrc =
    project.previewImage ||
    (liveUrl && !isRepoOnly ? buildMicrolinkUrl(liveUrl) : null);

  useEffect(() => {
    if (!tryIframe || iframeState !== "loading") return;
    const timer = setTimeout(() => {
      setIframeState((prev) => (prev === "loading" ? "blocked" : prev));
    }, 5000);
    return () => clearTimeout(timer);
  }, [tryIframe, iframeState]);

  const showIframe = tryIframe && iframeState !== "blocked";
  const showShot = !showIframe;

  return (
    <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-[#0d1428] border-b border-white/10 overflow-hidden">
      {showIframe && (
        <>
          {iframeState === "loading" && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#0d1428]">
              <LoadingOutlined className="text-2xl text-sky-400 animate-spin" />
              <span className="text-xs text-gray-400">Loading live preview…</span>
            </div>
          )}
          <iframe
            title={`${project.name} live preview`}
            src={project.iframeUrl}
            className={`absolute inset-0 w-full h-full border-0 bg-white transition-opacity duration-500 ${
              iframeState === "ready" ? "opacity-100" : "opacity-0"
            }`}
            loading="lazy"
            referrerPolicy="no-referrer"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            onLoad={() => setIframeState("ready")}
            onError={() => setIframeState("blocked")}
          />
        </>
      )}

      {showShot && (
        <>
          {shotLoading && !shotError && screenshotSrc && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#0d1428]">
              <LoadingOutlined className="text-2xl text-sky-400 animate-spin" />
              <span className="text-xs text-gray-400">Loading preview…</span>
            </div>
          )}
          {screenshotSrc && !shotError ? (
            <img
              src={screenshotSrc}
              alt={`${project.name} project preview`}
              className={`w-full h-full object-cover object-top transition-all duration-500 ${
                shotLoading ? "opacity-0" : "opacity-100 scale-[1.01]"
              }`}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              onLoad={() => setShotLoading(false)}
              onError={() => {
                setShotLoading(false);
                setShotError(true);
              }}
            />
          ) : null}
          {(shotError || !screenshotSrc) && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-sky-500/10 via-[#0d1428] to-blue-600/10 px-6">
              <GlobalOutlined className="text-4xl text-sky-400" />
              <p className="text-lg font-semibold text-white">{project.name}</p>
              <p className="text-sm text-gray-400 text-center max-w-sm">
                {isRepoOnly
                  ? "Open the GitHub repository to explore the codebase."
                  : "Preview unavailable — open the live site to explore the product."}
              </p>
            </div>
          )}
        </>
      )}

      <div className="absolute bottom-3 left-3 z-20 flex flex-wrap gap-2 pointer-events-none">
        {showIframe && iframeState === "ready" && (
          <span className="bg-black/55 backdrop-blur-sm border border-white/10 text-[10px] sm:text-xs text-white px-2.5 py-1 rounded-full">
            Live embed
          </span>
        )}
        {showShot && liveUrl && !isRepoOnly && (
          <span className="bg-black/55 backdrop-blur-sm border border-white/10 text-[10px] sm:text-xs text-white px-2.5 py-1 rounded-full">
            Site preview
          </span>
        )}
      </div>
    </div>
  );
};

const ProjectModal = ({ project, isOpen, onClose }) => {
  const closeBtnRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const liveUrl = project?.url ? normalizeUrl(project.url) : null;
  const githubUrl = project?.githubUrl ? normalizeUrl(project.githubUrl) : null;
  const isRepoOnly =
    project?.slug === "sprintflow" ||
    Boolean(githubUrl && !project?.iframeUrl);

  const tryIframe =
    Boolean(project?.iframeUrl) &&
    project?.supportsEmbed !== false &&
    !isRepoOnly;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    closeBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && project ? (
        <div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="presentation"
          onClick={onClose}
        >
          <motion.div
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.22 }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative w-full max-w-4xl max-h-[92vh] sm:max-h-[90vh] overflow-y-auto overscroll-contain bg-gradient-to-br from-[#111827]/95 to-[#0a0f1e] border border-white/10 rounded-t-2xl sm:rounded-2xl shadow-2xl shadow-sky-500/10"
            onClick={(e) => e.stopPropagation()}
            initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 z-20" />

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="absolute top-3 right-3 z-30 flex h-10 w-10 items-center justify-center rounded-xl bg-black/50 border border-white/10 text-gray-300 hover:text-white hover:border-sky-500/40 transition-colors"
              aria-label="Close project details"
            >
              <CloseOutlined />
            </button>

            <ProjectMedia
              key={project.id}
              project={project}
              tryIframe={tryIframe}
              isRepoOnly={isRepoOnly}
              liveUrl={liveUrl}
            />

            <div className="p-5 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {project.category && (
                  <span className="text-[11px] sm:text-xs font-medium uppercase tracking-wider text-sky-400/90 bg-sky-500/10 border border-sky-500/25 px-2.5 py-1 rounded-lg">
                    {project.category}
                  </span>
                )}
                {project.type && (
                  <span className="text-[11px] sm:text-xs text-gray-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg">
                    {project.type}
                  </span>
                )}
              </div>

              <h2
                id="project-modal-title"
                className="text-2xl sm:text-3xl font-bold text-white mb-3 pr-10"
              >
                {project.name}
              </h2>

              <p className="text-gray-300 leading-relaxed text-sm sm:text-base mb-5">
                {project.longDescription || project.description}
              </p>

              {project.role && (
                <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-[11px] uppercase tracking-wider text-gray-500 mb-1.5 font-medium">
                    My contribution
                  </p>
                  <p className="text-sm text-gray-300 leading-relaxed">{project.role}</p>
                </div>
              )}

              {(project.features?.length > 0 || project.highlights?.length > 0) && (
                <div className="mb-6">
                  <p className="text-[11px] uppercase tracking-wider text-gray-500 mb-3 font-medium">
                    Highlights
                  </p>
                  <ul className="space-y-2.5">
                    {(project.features || project.highlights).slice(0, 6).map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-gray-300 leading-relaxed"
                      >
                        <CheckCircleOutlined className="text-green-400 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mb-7">
                <p className="text-[11px] uppercase tracking-wider text-gray-500 mb-3 font-medium">
                  Tech stack
                </p>
                <TechBadges technologies={project.technologies} tech={project.tech} />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                {liveUrl && !isRepoOnly && (
                  <a
                    href={liveUrl}
                    {...externalLinkProps}
                    className="inline-flex items-center justify-center gap-2 flex-1 bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-3 rounded-xl font-medium text-white text-sm hover:shadow-lg hover:shadow-sky-500/30 hover:brightness-110 transition-all"
                  >
                    <ExportOutlined />
                    Open Live Website
                  </a>
                )}
                {githubUrl && (
                  <a
                    href={githubUrl}
                    {...externalLinkProps}
                    className={`inline-flex items-center justify-center gap-2 flex-1 px-5 py-3 rounded-xl font-medium text-sm transition-all ${
                      isRepoOnly
                        ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white hover:shadow-lg hover:shadow-sky-500/30"
                        : "text-white bg-white/5 border border-white/15 hover:border-sky-500/40 hover:bg-white/10"
                    }`}
                  >
                    <GithubOutlined />
                    {isRepoOnly ? "View on GitHub" : "GitHub"}
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
};

export default ProjectModal;
