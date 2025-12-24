'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AlternativeArchitectureSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const conceptsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current,
        {
          opacity: 0,
          scale: 0.8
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

      // Concepts animation - staggered reveal
      gsap.fromTo(conceptsRef.current,
        {
          opacity: 0,
          y: 60,
          rotationX: -15
        },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 1,
          ease: "power2.out",
          stagger: 0.3,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToConceptsRef = (el: HTMLDivElement | null) => {
    if (el && !conceptsRef.current.includes(el)) {
      conceptsRef.current.push(el);
    }
  };

  return (
    <section ref={sectionRef} className="min-h-screen flex flex-col justify-center py-20">
      <div className="max-w-6xl mx-auto">
        <div ref={titleRef} className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mb-8">
            A different model
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 lg:gap-16">
          <div ref={addToConceptsRef} className="text-center space-y-6">
            <div className="text-lg md:text-xl lg:text-2xl font-medium">Learning-through-action</div>
            <div className="text-sm md:text-base lg:text-lg font-light leading-relaxed">
              Students build real systems,<br />
              not solve abstract problems.<br />
              Code becomes a tool for creation,<br />
              not just computation.
            </div>
          </div>

          <div ref={addToConceptsRef} className="text-center space-y-6">
            <div className="text-lg md:text-xl lg:text-2xl font-medium">Projects over lectures</div>
            <div className="text-sm md:text-base lg:text-lg font-light leading-relaxed">
              Knowledge emerges from doing,<br />
              not from explanation.<br />
              Questions drive learning,<br />
              not curriculum.
            </div>
          </div>

          <div ref={addToConceptsRef} className="text-center space-y-6">
            <div className="text-lg md:text-xl lg:text-2xl font-medium">Community over hierarchy</div>
            <div className="text-sm md:text-base lg:text-lg font-light leading-relaxed">
              Peers teach peers.<br />
              Experience replaces authority.<br />
              Shared discovery creates bonds.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
