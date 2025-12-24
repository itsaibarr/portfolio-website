'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CurrentStateSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current,
        {
          opacity: 0,
          y: 40
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Stats animation with counter effect
      statsRef.current.forEach((stat, index) => {
        if (!stat) return;

        gsap.fromTo(stat,
          {
            opacity: 0,
            scale: 0.5,
            rotationY: -90
          },
          {
            opacity: 1,
            scale: 1,
            rotationY: 0,
            duration: 1.2,
            ease: "back.out(1.7)",
            delay: index * 0.2,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

      // Animate the explanation text
      gsap.fromTo(".current-state-text",
        {
          opacity: 0,
          y: 30
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".current-state-text",
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToStatsRef = (el: HTMLDivElement | null) => {
    if (el && !statsRef.current.includes(el)) {
      statsRef.current.push(el);
    }
  };

  return (
    <section ref={sectionRef} className="min-h-screen flex flex-col justify-center py-20">
      <div className="max-w-4xl mx-auto text-center">
        <div ref={titleRef} className="mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mb-8">
            Current state
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 md:gap-12 mb-12 md:mb-16">
          <div ref={addToStatsRef} className="space-y-3 md:space-y-4">
            <div className="text-3xl sm:text-4xl md:text-5xl font-medium">1</div>
            <div className="text-base sm:text-lg md:text-xl font-light">Active branch</div>
          </div>

          <div ref={addToStatsRef} className="space-y-3 md:space-y-4">
            <div className="text-3xl sm:text-4xl md:text-5xl font-medium">1</div>
            <div className="text-base sm:text-lg md:text-xl font-light">Base lesson</div>
          </div>

          <div ref={addToStatsRef} className="space-y-3 md:space-y-4">
            <div className="text-3xl sm:text-4xl md:text-5xl font-medium">0</div>
            <div className="text-base sm:text-lg md:text-xl font-light">Scaling plans</div>
          </div>
        </div>

        <div className="current-state-text space-y-6 text-lg md:text-xl font-light max-w-3xl mx-auto">
          <p>
            This is intentional design, not limitation.
          </p>
          <p>
            Quality requires focus. Depth requires time. Understanding requires experience.
          </p>
          <p>
            Small scale allows for careful observation and genuine iteration.
          </p>
        </div>
      </div>
    </section>
  );
}
