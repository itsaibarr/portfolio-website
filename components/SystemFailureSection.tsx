'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SystemFailureSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current || !textRef.current) return;

    const ctx = gsap.context(() => {
      // Animate the main text appearing
      gsap.fromTo(textRef.current,
        {
          opacity: 0,
          y: 50
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate each line breaking apart
      linesRef.current.forEach((line, index) => {
        if (!line) return;

        gsap.fromTo(line,
          {
            x: 0,
            rotation: 0
          },
          {
            x: index % 2 === 0 ? -100 : 100,
            rotation: index % 2 === 0 ? -5 : 5,
            duration: 1.5,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "center center",
              end: "bottom top",
              scrub: true
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToLinesRef = (el: HTMLDivElement | null) => {
    if (el && !linesRef.current.includes(el)) {
      linesRef.current.push(el);
    }
  };

  return (
    <section ref={sectionRef} className="min-h-screen flex items-center justify-center py-20">
      <div className="max-w-4xl mx-auto text-center">
        <div ref={textRef} className="space-y-8">
          <div ref={addToLinesRef} className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed">
            Traditional computer science education
          </div>
          <div ref={addToLinesRef} className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed">
            treats programming as a skill to master
          </div>
          <div ref={addToLinesRef} className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed">
            rather than a way to understand systems
          </div>
          <div ref={addToLinesRef} className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed">
            and computational thinking
          </div>
        </div>

        <div className="mt-16 text-lg md:text-xl font-light text-gray-600">
          Lectures become isolated facts.<br />
          Projects become assignments.<br />
          Learning becomes a checklist.
        </div>
      </div>
    </section>
  );
}
