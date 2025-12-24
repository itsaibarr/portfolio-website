'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function GrowthLogicSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const phasesRef = useRef<HTMLDivElement[]>([]);
  const arrowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current,
        {
          opacity: 0,
          scale: 0.9
        },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate phases sequentially
      phasesRef.current.forEach((phase, index) => {
        if (!phase) return;

        gsap.fromTo(phase,
          {
            opacity: 0,
            y: 80,
            scale: 0.8
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "power2.out",
            delay: index * 0.3,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 60%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

      // Animate the arrow connecting the phases
      if (arrowRef.current) {
        gsap.fromTo(arrowRef.current,
          {
            scaleX: 0,
            opacity: 0
          },
          {
            scaleX: 1,
            opacity: 1,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 50%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }

      // Animate the final statement
      gsap.fromTo(".growth-text",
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
            trigger: ".growth-text",
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToPhasesRef = (el: HTMLDivElement | null) => {
    if (el && !phasesRef.current.includes(el)) {
      phasesRef.current.push(el);
    }
  };

  return (
    <section ref={sectionRef} className="min-h-screen flex flex-col justify-center py-20">
      <div className="max-w-6xl mx-auto">
        <div ref={titleRef} className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mb-8">
            Growth logic
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between mb-16 relative">
          {/* Stability Phase */}
          <div ref={addToPhasesRef} className="flex-1 text-center space-y-6 mb-8 md:mb-0">
            <div className="text-2xl md:text-3xl font-medium">Stability</div>
            <div className="text-base md:text-lg font-light max-w-xs mx-auto">
              Establish reliable processes.<br />
              Build consistent results.<br />
              Create foundation.
            </div>
          </div>

          {/* Arrow */}
          <div className="hidden md:flex items-center justify-center mx-4 md:mx-8">
            <div className="w-12 md:w-16 h-0.5 bg-black"></div>
            <div className="w-0 h-0 border-l-3 md:border-l-4 border-l-black border-y-2 border-y-transparent"></div>
          </div>

          {/* Results Phase */}
          <div ref={addToPhasesRef} className="flex-1 text-center space-y-6 mb-8 md:mb-0">
            <div className="text-2xl md:text-3xl font-medium">Results</div>
            <div className="text-base md:text-lg font-light max-w-xs mx-auto">
              Demonstrate value.<br />
              Validate approach.<br />
              Prove effectiveness.
            </div>
          </div>

          {/* Arrow */}
          <div className="hidden md:flex items-center justify-center mx-4 md:mx-8">
            <div className="w-12 md:w-16 h-0.5 bg-black"></div>
            <div className="w-0 h-0 border-l-3 md:border-l-4 border-l-black border-y-2 border-y-transparent"></div>
          </div>

          {/* Scaling Phase */}
          <div ref={addToPhasesRef} className="flex-1 text-center space-y-6">
            <div className="text-2xl md:text-3xl font-medium">Scaling</div>
            <div className="text-base md:text-lg font-light max-w-xs mx-auto">
              Expand thoughtfully.<br />
              Maintain quality.<br />
              Grow sustainably.
            </div>
          </div>
        </div>

        <div className="growth-text text-center space-y-6 text-lg md:text-xl font-light max-w-4xl mx-auto">
          <p>
            No artificial timelines. No forced growth. No external pressures.
          </p>
          <p>
            Each phase must complete naturally before the next begins.
          </p>
          <p>
            Growth follows understanding, not the reverse.
          </p>
        </div>
      </div>
    </section>
  );
}
