import { TECH_CATEGORY_LABELS } from "../../data/projects";

const CATEGORY_ORDER = [
  "frontend",
  "backend",
  "database",
  "ai",
  "cloud",
  "payments",
  "other",
];

const CATEGORY_STYLES = {
  frontend: "bg-sky-500/15 border-sky-500/30 text-sky-300",
  backend: "bg-emerald-500/15 border-emerald-500/30 text-emerald-300",
  database: "bg-amber-500/15 border-amber-500/30 text-amber-300",
  ai: "bg-violet-500/15 border-violet-500/30 text-violet-300",
  cloud: "bg-cyan-500/15 border-cyan-500/30 text-cyan-300",
  payments: "bg-rose-500/15 border-rose-500/30 text-rose-300",
  other: "bg-white/10 border-white/15 text-gray-300",
};

/**
 * Renders grouped technology badges. Accepts either:
 * - technologies: { frontend: [], backend: [], ... }
 * - tech: string[] (flat fallback)
 */
const TechBadges = ({ technologies, tech = [], size = "md" }) => {
  const pad = size === "sm" ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs sm:text-sm";

  const groups = CATEGORY_ORDER.filter(
    (key) => technologies?.[key]?.length
  ).map((key) => ({
    key,
    label: TECH_CATEGORY_LABELS[key],
    items: technologies[key],
  }));

  if (groups.length > 0) {
    return (
      <div className="space-y-3">
        {groups.map((group) => (
          <div key={group.key}>
            <p className="text-[10px] sm:text-xs uppercase tracking-wider text-gray-500 mb-1.5 font-medium">
              {group.label}
            </p>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={`${group.key}-${item}`}
                  className={`inline-flex items-center border rounded-lg font-medium ${pad} ${CATEGORY_STYLES[group.key]}`}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {tech.map((item) => (
        <span
          key={item}
          className={`bg-white/5 border border-white/10 rounded-lg text-gray-300 ${pad}`}
        >
          {item}
        </span>
      ))}
    </div>
  );
};

export default TechBadges;
