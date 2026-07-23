"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ForegroundLeaves from "./ForegroundLeaves";
import ParticleField from "./ParticleField";
import { profile } from "@/lib/data";
import { smoothScrollTo } from "@/lib/lenis";

gsap.registerPlugin(ScrollTrigger);

export default function ForestHero() {
  const wrapperRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const jungleLayerRef = useRef<HTMLDivElement>(null);
  const clearingLayerRef = useRef<HTMLDivElement>(null);
  const leavesNearRef = useRef<HTMLDivElement>(null);
  const leavesFarRef = useRef<HTMLDivElement>(null);
  const particleWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(clearingLayerRef.current, { opacity: 1 });
        gsap.set(jungleLayerRef.current, { opacity: 0 });
        gsap.set(particleWrapRef.current, { opacity: 1 });
        gsap.set(contentRef.current, { opacity: 1, y: 0 });
        gsap.set(scrollHintRef.current, { opacity: 0 });
        return;
      }

      const mm = gsap.matchMedia();

      mm.add(
        { isMobile: "(max-width: 767px)", isDesktop: "(min-width: 768px)" },
        (context) => {
          const conditions = context.conditions as { isMobile: boolean } | undefined;
          const isMobile = Boolean(conditions?.isMobile);

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.9,
              pin: pinRef.current,
              anticipatePin: 1,
            },
          });

          tl.to(jungleLayerRef.current, { scale: isMobile ? 1.3 : 1.6, duration: 0.55 }, 0)
            .to(leavesNearRef.current, { yPercent: -10, duration: 0.6 }, 0)
            .to(leavesFarRef.current, { yPercent: -4, duration: 0.6 }, 0)
            .to(scrollHintRef.current, { opacity: 0, y: 12, duration: 0.12 }, 0)
            .fromTo(
              clearingLayerRef.current,
              { scale: 1.22 },
              { scale: 1, duration: 0.55 },
              0.32
            )
            .to(clearingLayerRef.current, { opacity: 1, duration: 0.32 }, 0.3)
            .to(jungleLayerRef.current, { opacity: 0, duration: 0.32 }, 0.32)
            .to(particleWrapRef.current, { opacity: 1, duration: 0.3 }, 0.45)
            .fromTo(
              contentRef.current,
              { opacity: 0, y: 46 },
              { opacity: 1, y: 0, duration: 0.32 },
              0.64
            );

          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
          };
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const canHover = window.matchMedia("(pointer: fine)").matches;
    if (reduceMotion || !canHover) return;

    const xNear = gsap.quickTo(leavesNearRef.current, "x", {
      duration: 0.8,
      ease: "power3",
    });
    const yNear = gsap.quickTo(leavesNearRef.current, "y", {
      duration: 0.8,
      ease: "power3",
    });
    const xFar = gsap.quickTo(leavesFarRef.current, "x", {
      duration: 1,
      ease: "power3",
    });
    const yFar = gsap.quickTo(leavesFarRef.current, "y", {
      duration: 1,
      ease: "power3",
    });

    const handlePointerMove = (event: PointerEvent) => {
      const relX = event.clientX / window.innerWidth - 0.5;
      const relY = event.clientY / window.innerHeight - 0.5;
      xNear(relX * -26);
      yNear(relY * -18);
      xFar(relX * -12);
      yFar(relY * -8);
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <section
      id="hero"
      ref={wrapperRef}
      className="relative h-[240vh] md:h-[340vh] lg:h-[380vh]"
    >
      <div
        ref={pinRef}
        className="relative h-screen w-full overflow-hidden bg-forest-950"
      >
        <div ref={jungleLayerRef} className="absolute inset-0">
          <Image
            src="/images/bg-jungle-path.jpg"
            alt="A dense, misty jungle path winding into the canopy"
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div ref={clearingLayerRef} className="absolute inset-0 opacity-0">
          <Image
            src="/images/bg-sunlit-clearing.jpg"
            alt="A sunlit forest clearing with light rays breaking through the canopy"
            fill
            loading="eager"
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-forest-950/80" />

        <ParticleField ref={particleWrapRef} className="absolute inset-0 opacity-0" />

        <ForegroundLeaves nearRef={leavesNearRef} farRef={leavesFarRef} />

        <div
          ref={contentRef}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center opacity-0"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-gold-300/90 sm:text-sm">
            Welcome to my digital clearing
          </p>
          <h1 className="text-balance font-display text-5xl font-semibold text-foreground drop-shadow-[0_4px_30px_rgba(0,0,0,0.55)] sm:text-6xl md:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-2xl text-balance text-lg text-foreground/90 sm:text-xl">
            Building Smart Networks, Databases &amp; Interactive Digital Experiences
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => smoothScrollTo("#experience")}
              className="rounded-full bg-gold-400 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-forest-950 shadow-lg shadow-gold-500/20 transition hover:bg-gold-300 hover:-translate-y-0.5"
            >
              Explore Projects
            </button>
            <button
              type="button"
              onClick={() => smoothScrollTo("#contact")}
              className="rounded-full border border-foreground/40 bg-foreground/5 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-foreground backdrop-blur transition hover:border-gold-300 hover:text-gold-300 hover:-translate-y-0.5"
            >
              Contact Me
            </button>
          </div>
        </div>

        <div
          ref={scrollHintRef}
          className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 text-foreground/70"
        >
          <span className="text-[0.65rem] uppercase tracking-[0.35em]">
            Scroll to walk deeper
          </span>
          <svg
            className="h-5 w-5 animate-float-slow"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M12 4v16m0 0l-6-6m6 6l6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}
