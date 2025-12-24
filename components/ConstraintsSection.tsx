'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ConstraintsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const constraintsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current,
        {
          opacity: 0,
          x: -60
        },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Constraints animation - reveal with slide effect
      constraintsRef.current.forEach((constraint, index) => {
        if (!constraint) return;

        gsap.fromTo(constraint,
          {
            opacity: 0,
            x: index % 2 === 0 ? -100 : 100,
            rotationY: index % 2 === 0 ? -45 : 45
          },
          {
            opacity: 1,
            x: 0,
            rotationY: 0,
            duration: 1.2,
            ease: "power2.out",
            delay: index * 0.15,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

      // Animate the conclusion text
      gsap.fromTo(".constraints-text",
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
            trigger: ".constraints-text",
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToConstraintsRef = (el: HTMLDivElement | null) => {
    if (el && !constraintsRef.current.includes(el)) {
      constraintsRef.current.push(el);
    }
  };

  return (
    <section ref={sectionRef} className="min-h-screen flex flex-col justify-center py-20">
      <div className="max-w-6xl mx-auto">
        <div ref={titleRef} className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mb-8">
            Constraints & risks
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12 mb-12 md:mb-16">
          <div ref={addToConstraintsRef} className="space-y-3 md:space-y-4">
            <div className="text-lg md:text-xl lg:text-2xl font-medium">Low media presence</div>
            <div className="text-sm md:text-base lg:text-lg font-light leading-relaxed">
              No social media accounts.<br />
              No marketing campaigns.<br />
              No public announcements.
            </div>
          </div>

          <div ref={addToConstraintsRef} className="space-y-3 md:space-y-4">
            <div className="text-lg md:text-xl lg:text-2xl font-medium">No legal structure</div>
            <div className="text-sm md:text-base lg:text-lg font-light leading-relaxed">
              No registered organization.<br />
              No formal bylaws.<br />
              No legal protections.
            </div>
          </div>

          <div ref={addToConstraintsRef} className="space-y-3 md:space-y-4">
            <div className="text-lg md:text-xl lg:text-2xl font-medium">Single location dependency</div>
            <div className="text-sm md:text-base lg:text-lg font-light leading-relaxed">
              Tied to one school.<br />
              Dependent on local conditions.<br />
              Vulnerable to institutional changes.
            </div>
          </div>
        </div>

        <div className="constraints-text text-center space-y-6 text-lg md:text-xl font-light max-w-4xl mx-auto">
          <p>
            These constraints are not weaknesses to overcome.
          </p>
          <p>
            They are deliberate boundaries that enable focus, authenticity, and genuine growth.
          </p>
          <p>
            Risk is part of the design. Uncertainty drives adaptation.
          </p>
        </div>
      </div>
    </section>
  );
}
