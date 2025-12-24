"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BlurText from './BlurText';

gsap.registerPlugin(ScrollTrigger);

interface TimelineSectionProps {
  date: string;
  headline: string;
  paragraph: string;
  accent?: string;
  index: number;
}

export default function TimelineSection({
  date,
  headline,
  paragraph,
  accent,
  index
}: TimelineSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center+=100",
          end: "bottom center-=100",
          toggleActions: "play none none reverse"
        }
      });

      tl.fromTo(
        ".timeline-date",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      )
      .fromTo(
        ".timeline-headline",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        "-=0.4"
      )
      .fromTo(
        ".timeline-paragraph",
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: "power2.out" },
        "-=0.4"
      );

      if (accent) {
        tl.fromTo(
          ".timeline-accent",
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" },
          "-=0.4"
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="flex items-center justify-center min-h-screen px-4">
      <div className="text-start max-w-4xl">
        <div className="timeline-date mb-4">
          <BlurText
            text={date}
            delay={100}
            animateBy="words"
            direction="top"
            className="text-[40px] font-regular opacity-60"
          />
        </div>
        <div className="timeline-headline mb-6">
          <BlurText
            text={headline}
            delay={150}
            animateBy="words"
            direction="top"
            className="text-[50px] font-semibold mb-4"
          />
        </div>
        <div className="timeline-paragraph mb-6">
          <p className="text-[24px] leading-relaxed opacity-80 max-w-3xl">
            {paragraph}
          </p>
        </div>
        {accent && (
          <div className="timeline-accent">
            <p className="text-[28px] font-semibold opacity-90 italic">
              {accent}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
