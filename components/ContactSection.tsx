import { profile } from "@/lib/data";
import { Icon } from "./icons";
import RevealOnScroll from "./RevealOnScroll";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 sm:py-36">
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-gold-400/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-5xl px-6">
        <RevealOnScroll>
          <span className="text-xs uppercase tracking-[0.4em] text-gold-300/80">
            Contact
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">
            Let&apos;s build something smart together
          </h2>
        </RevealOnScroll>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <RevealOnScroll delay={0.05}>
            <div className="glass-panel h-full rounded-3xl p-8">
              <ul className="space-y-6 text-sm">
                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-400/10 text-gold-300">
                    <Icon name="sparkles" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-foreground/60">Email</p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-medium text-foreground transition hover:text-gold-300"
                    >
                      {profile.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-400/10 text-gold-300">
                    <Icon name="network" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-foreground/60">Phone</p>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                      className="font-medium text-foreground transition hover:text-gold-300"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-400/10 text-gold-300">
                    <Icon name="shield" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-foreground/60">Location</p>
                    <p className="font-medium text-foreground">{profile.location}</p>
                  </div>
                </li>
              </ul>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.15}>
            <div className="glass-panel rounded-3xl p-8">
              <ContactForm />
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
