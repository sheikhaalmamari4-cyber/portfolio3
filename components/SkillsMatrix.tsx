"use client";

import { motion } from "framer-motion";
import { skillGroups, softSkills } from "@/lib/data";
import RevealOnScroll from "./RevealOnScroll";

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between text-sm">
        <span className="text-foreground/90">{name}</span>
        <span className="text-gold-300/80">{level}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-forest-800/80">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-moss-400 via-gold-400 to-gold-300"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export default function SkillsMatrix() {
  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <RevealOnScroll>
          <span className="text-xs uppercase tracking-[0.4em] text-gold-300/80">
            Skills Matrix
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">
            An interactive map of my technical toolkit
          </h2>
        </RevealOnScroll>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <RevealOnScroll key={group.title} delay={gi * 0.1}>
              <div className="glass-panel h-full rounded-3xl p-8">
                <h3 className="font-display text-xl font-semibold text-gold-300">
                  {group.title}
                </h3>
                <div className="mt-6 space-y-5">
                  {group.skills.map((skill, si) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      delay={si * 0.06}
                    />
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delay={0.15}>
          <div className="glass-panel mt-8 rounded-3xl p-8">
            <h3 className="font-display text-xl font-semibold text-gold-300">
              Leadership &amp; Soft Skills
            </h3>
            <div className="mt-6 flex flex-wrap gap-3">
              {softSkills.map((skill) => (
                <span
                  key={skill.name}
                  className="rounded-full border border-foreground/15 bg-forest-800/60 px-4 py-2 text-sm text-foreground/85 transition hover:-translate-y-0.5 hover:border-gold-300/60 hover:text-gold-300"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
