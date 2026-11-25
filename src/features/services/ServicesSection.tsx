"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { servicesData } from "@/data/services.data";
import { gsap, registerGsapPlugins } from "@/lib/gsap-config";
import { MOTION_DURATION } from "@/lib/motion-presets";

/**
 * Rising high-contrast Light-Mode Sheet for Services (01-05),
 * honoring crisp editorial hairlines, tabular numerals, and zero cursor-tracking clutter.
 */
export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-service-row]", {
          y: 26,
          autoAlpha: 0,
          duration: MOTION_DURATION.reveal,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "[data-services-list]",
            start: "top 82%",
            once: true,
          },
        });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="sheet-light relative z-10 pb-28 pt-20 md:pb-36 md:pt-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-14">
        <div className="flex flex-col items-center text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dark-muted">
            02 — CAPABILITIES
          </span>
          <h2
            id="services-heading"
            className="mt-4 font-display text-[clamp(2.1rem,7.6vw,6.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-ink-dark"
          >
            SERVICES
          </h2>
        </div>

        <ol
          data-services-list
          className="mt-14 border-t border-ink-dark/15 md:mt-20"
        >
          {servicesData.map((service) => (
            <li
              key={service.slug}
              data-service-row
              className="group border-b border-ink-dark/15 py-8 transition-colors duration-300 hover:bg-black/[0.02] md:py-12"
            >
              <div className="grid items-start gap-5 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <span className="font-display text-4xl font-extrabold tabular-nums tracking-tight text-ink-dark transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 md:inline-block md:text-6xl">
                    {service.index}
                  </span>
                </div>

                <div className="md:col-span-8">
                  <div className="transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5">
                    <h3 className="font-display text-xl font-bold uppercase tracking-tight text-ink-dark md:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-[58ch] text-base leading-[1.6] text-ink-dark-muted md:text-lg">
                      {service.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-ink-dark/15 bg-white px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-dark/80"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
