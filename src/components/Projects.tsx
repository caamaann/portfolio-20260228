"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/providers/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects, type ProjectCategory } from "@/lib/data";
import { ExternalLink, Lock } from "lucide-react";

type FilterKey = "all" | ProjectCategory;

const filterKeys: FilterKey[] = [
  "all",
  "banking",
  "ecommerce",
  "enterprise",
  "event",
  "legal",
];

export function Projects() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const filterLabels: Record<FilterKey, string> = {
    all: t.projects.filters.all,
    banking: t.projects.filters.banking,
    ecommerce: t.projects.filters.ecommerce,
    enterprise: t.projects.filters.enterprise,
    event: t.projects.filters.event,
    legal: t.projects.filters.legal,
  };

  return (
    <section id="projects" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          title={t.projects.title}
          subtitle={t.projects.subtitle}
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filterKeys.map((key) => (
            <motion.button
              key={key}
              onClick={() => setActiveFilter(key)}
              className="relative px-5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200"
              style={{
                color:
                  activeFilter === key ? "#ffffff" : "var(--text-secondary)",
                background:
                  activeFilter === key ? "transparent" : "var(--bg-card)",
                border: `1px solid ${activeFilter === key ? "transparent" : "var(--border)"}`,
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {activeFilter === key && (
                <motion.div
                  className="absolute inset-0 rounded-xl bg-(--gradient-accent)"
                  layoutId="activeFilter"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{filterLabels[key]}</span>
            </motion.button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="glass rounded-2xl p-6 h-full flex flex-col cursor-default group"
                  whileHover={{
                    borderColor: "var(--border-hover)",
                    boxShadow: "var(--shadow-glow)",
                    y: -4,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-base font-bold text-(--text-primary)">
                      {project.name}
                    </h3>
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg transition-all duration-200 shrink-0 opacity-60 group-hover:opacity-100 text-(--accent)"
                        title={t.projects.visit}
                      >
                        <ExternalLink size={16} />
                      </a>
                    ) : project.isInternal ? (
                      <span
                        className="p-1.5 shrink-0 opacity-40 text-(--text-muted)"
                        title={t.projects.internal}
                      >
                        <Lock size={14} />
                      </span>
                    ) : null}
                  </div>

                  {/* Client */}
                  <p className="text-sm mb-4 text-(--text-secondary)">
                    {project.client}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-(--accent-glow) text-(--accent)"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
