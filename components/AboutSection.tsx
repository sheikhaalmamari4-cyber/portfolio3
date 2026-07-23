import Image from "next/image";
import { aboutBadges, profile } from "@/lib/data";
import { Icon } from "./icons";
import RevealOnScroll from "./RevealOnScroll";

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden py-28 sm:py-36">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/bg-sunlit-clearing.jpg"
          alt=""
          fill
          className="object-cover opacity-[0.12] blur-sm"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-forest-950/85" />
      </div>

      <div className="mx-auto max-w-4xl px-6">
        <RevealOnScroll>
          <span className="text-xs uppercase tracking-[0.4em] text-gold-300/80">
            About Me
          </span>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <div className="glass-panel mt-6 rounded-3xl p-8 sm:p-12">
            <h2 className="font-display text-3xl font-semibold text-balance sm:text-4xl">
              {profile.title}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-foreground/85 sm:text-lg">
              {profile.summary}
            </p>

            <dl className="mt-8 grid grid-cols-1 gap-4 text-sm text-foreground/75 sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <dt className="sr-only">Education</dt>
                <dd>
                  <span className="block font-medium text-foreground">
                    {profile.education.degree}
                  </span>
                  <span className="text-foreground/60">
                    {profile.education.institution}
                  </span>
                </dd>
              </div>
              <div className="flex items-center gap-3">
                <dt className="sr-only">Location</dt>
                <dd>
                  <span className="block font-medium text-foreground">
                    Based in
                  </span>
                  <span className="text-foreground/60">{profile.location}</span>
                </dd>
              </div>
            </dl>

            <div className="mt-10 flex flex-wrap gap-3">
              {aboutBadges.map((badge, i) => (
                <RevealOnScroll key={badge.label} delay={0.15 + i * 0.08} y={14}>
                  <span className="glow-border inline-flex items-center gap-2 rounded-full bg-forest-800/70 px-4 py-2 text-sm text-foreground/90">
                    <Icon name={badge.icon} className="h-4 w-4 text-gold-300" />
                    {badge.label}
                  </span>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
