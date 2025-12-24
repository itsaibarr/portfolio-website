'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PhilosophySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const beforeTextRef = useRef<HTMLSpanElement>(null);
  const afterTextRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !textContainerRef.current || !beforeTextRef.current || !afterTextRef.current) return;

    const ctx = gsap.context(() => {
      // Initial setup - show "before" state
      gsap.set(afterTextRef.current, { opacity: 0 });

      // Create a timeline for text transformation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          end: "bottom center",
          scrub: true,
          pin: true
        }
      });

      // Transform from "before" to "after" thinking
      tl.to(beforeTextRef.current, {
        opacity: 0,
        y: -30,
        duration: 1,
        ease: "power2.inOut"
      })
      .to(afterTextRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.inOut"
      }, "<");

      // Additional fade in of explanation
      gsap.fromTo(".explanation-text",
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
            trigger: ".explanation-text",
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="min-h-screen flex items-center justify-center py-20">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mb-12">
            Philosophy over curriculum
          </h2>
        </div>

        <div ref={textContainerRef} className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed mb-16">
          <div className="relative inline-block">
            <span ref={beforeTextRef} className="absolute inset-0">
              Students learn syntax and algorithms.
            </span>
            <span ref={afterTextRef} className="opacity-0">
              Students learn to think computationally.
            </span>
          </div>
        </div>

        <div className="explanation-text space-y-6 text-lg md:text-xl font-light max-w-3xl mx-auto">
          <p>
            After CSC, students don't just write code.
          </p>
          <p>
            They understand why systems fail, how complexity emerges, and how to design for change.
          </p>
          <p>
            Programming becomes a lens for understanding the world, not just a technical skill.
          </p>
        </div>
      </div>
    </section>
  );
}
