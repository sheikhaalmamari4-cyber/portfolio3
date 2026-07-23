import { experience } from "@/lib/data";
import RevealOnScroll from "./RevealOnScroll";

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-5xl px-6">
        <RevealOnScroll>
          <span className="text-xs uppercase tracking-[0.4em] text-gold-300/80">
            Experience &amp; Projects
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">
            A path shaped by hands-on learning
          </h2>
        </RevealOnScroll>

        <div className="relative mt-16">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-gold-400/60 via-foreground/15 to-transparent md:left-1/2" />

          <ol className="space-y-14">
            {experience.map((item, i) => {
              const onLeft = i % 2 === 0;
              return (
                <li
                  key={item.role}
                  className={`relative md:flex md:items-start md:gap-8 ${
                    onLeft ? "" : "md:flex-row-reverse"
                  }`}
                >
                  <span className="absolute left-4 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-gold-400 shadow-[0_0_0_5px_rgba(242,193,78,0.15)] md:left-1/2" />

                  <div
                    className={`w-full pl-12 md:w-1/2 md:pl-0 ${
                      onLeft ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"
                    }`}
                  >
                    <RevealOnScroll y={onLeft ? -18 : 18}>
                      <div className="glass-panel rounded-2xl p-6 sm:p-7">
                        <h3 className="font-display text-xl font-semibold text-foreground">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-gold-300">
                          {item.org}
                        </p>
                        <ul
                          className={`mt-4 space-y-2 text-sm text-foreground/80 ${
                            onLeft ? "md:list-inside" : ""
                          }`}
                        >
                          {item.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    </RevealOnScroll>
                  </div>

                  <div className="hidden md:block md:w-1/2" />
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
