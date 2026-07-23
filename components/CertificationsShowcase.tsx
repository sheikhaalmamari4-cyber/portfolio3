import { certifications } from "@/lib/data";
import { Icon } from "./icons";
import RevealOnScroll from "./RevealOnScroll";
import TiltCard from "./TiltCard";

export default function CertificationsShowcase() {
  return (
    <section id="certifications" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <RevealOnScroll>
          <span className="text-xs uppercase tracking-[0.4em] text-gold-300/80">
            Certifications &amp; Awards
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">
            Milestones along the way
          </h2>
        </RevealOnScroll>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, i) => (
            <RevealOnScroll key={cert.title} delay={i * 0.08} y={20}>
              <TiltCard className="group glass-panel h-full rounded-2xl p-6 [transform-style:preserve-3d]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-400/10 text-gold-300 transition group-hover:bg-gold-400/20">
                  <Icon name={cert.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm text-foreground/65">{cert.issuer}</p>
              </TiltCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
