"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-content",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 2.0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top center+=100",
            end: "bottom center-=100",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="flex items-center justify-center min-h-screen">
      <div className="about-content text-center">
        <h2 className="text-[50px] font-regular mb-4">WHO AM I AND WHY ME?</h2>
        <p className="text-[24px] leading-relaxed opacity-60 max-w-[920px]">
          You are welcome on my portfolio website. My name is Aibar. I am passionate about creating start-ups, automation through AI, engineering, web development and design.
        </p>
      </div>
    </div>
  );
}
