"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/providers/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Calendar, Briefcase, Users } from "lucide-react";

const stats = [
  { icon: Calendar, valueNum: 5, suffix: "+", key: "years" as const },
  { icon: Briefcase, valueNum: 30, suffix: "+", key: "projects" as const },
  { icon: Users, valueNum: 10, suffix: "+", key: "clients" as const },
];

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading title={t.about.title} />

        <div className="max-w-3xl mx-auto mb-16">
          <ScrollReveal>
            <p className="text-base md:text-lg leading-relaxed text-center text-[var(--text-secondary)]">
              {t.about.description}
            </p>
          </ScrollReveal>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.key} delay={i * 0.1}>
              <motion.div
                className="glass glass-hover rounded-2xl p-6 text-center cursor-default"
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 bg-[var(--accent-glow)] text-[var(--accent)]">
                  <stat.icon size={24} />
                </div>
                <motion.div
                  className="text-3xl md:text-4xl font-bold mb-2 text-[var(--text-primary)]"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  <span className="gradient-text">
                    {stat.valueNum}
                    {stat.suffix}
                  </span>
                </motion.div>
                <p className="text-sm font-medium text-[var(--text-secondary)]">
                  {t.about.stats[stat.key]}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
