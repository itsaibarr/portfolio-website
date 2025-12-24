"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from '@/components/hero';
import AboutSection from '@/components/about-section';
import TimelineSection from '@/components/TimelineSection';
import Navbar from '@/components/navbar';
import BlurText from '@/components/BlurText';

gsap.registerPlugin(ScrollTrigger);

const timelineData = [
  {
    date: "November 2023",
    headline: "Discovering Web Design",
    paragraph: "Intrigued by the blend of creativity and commerce, I immersed myself in web design through intensive courses, tutorials, and countless YouTube videos. My first prototypes emerged as tangible proof of my growing curiosity.",
    accent: "The spark that ignited everything."
  },
  {
    date: "February 2024",
    headline: "Daily Practice Pays Off",
    paragraph: "Committing to consistent daily practice, I pushed through challenges and celebrated my first major breakthrough—a functional website that felt like a personal victory.",
    accent: "Momentum building."
  },
  {
    date: "April 2024",
    headline: "Learning Curve Accelerates",
    paragraph: "As my skills sharpened rapidly, I embraced the steep learning curve with enthusiasm, turning obstacles into opportunities for deeper understanding.",
    accent: "Rapid progress in motion."
  },
  {
    date: "June 2024",
    headline: "Foundations in Freelance",
    paragraph: "Diving into freelancing solidified my HTML and CSS foundations, allowing me to build real projects and earn from my passion.",
    accent: "From learning to earning."
  },
  {
    date: "July 2024",
    headline: "JavaScript and Interactions",
    paragraph: "Mastering JavaScript through daily projects, I brought websites to life with dynamic interactions and user experiences.",
    accent: "Adding life to the web."
  },
  {
    date: "October 2024",
    headline: "Code Quality Matters",
    paragraph: "Discovering GitHub opened my eyes to code quality, collaboration, and the importance of maintainable development practices.",
    accent: "Leveling up my craft."
  },
  {
    date: "January 2025",
    headline: "Structured Development with React",
    paragraph: "Embracing frameworks like React transformed my approach to building structured, scalable applications.",
    accent: "Building with purpose."
  },
  {
    date: "May 2025",
    headline: "Next.js Mastery",
    paragraph: "Next.js became my primary tool, enabling efficient, full-stack development with modern web standards.",
    accent: "Streamlining the process."
  },
  {
    date: "July 2025",
    headline: "Efficiency and Beyond",
    paragraph: "Adopting an efficiency mindset, I expanded into Python, machine learning, and data analysis, broadening my technical horizons.",
    accent: "Thinking bigger."
  }
];

export default function Home() {
  const introRef = useRef<HTMLDivElement>(null);
  const presentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".journey-intro",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: introRef.current,
            start: "top center+=100",
            end: "bottom center-=100",
            toggleActions: "play none none reverse"
          }
        }
      );

      gsap.fromTo(
        ".present-content",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: presentRef.current,
            start: "top center+=100",
            end: "bottom center-=100",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, [introRef, presentRef]);

    return () => ctx.revert();
  }, []);

  return (
    <div className="container">
      <Navbar />
      <Hero />
      <AboutSection />

      {/* Introduction to Path */}
      <div ref={introRef} className="flex items-center justify-center min-h-screen">
        <div className="journey-intro text-start">
          <BlurText
            text="LET'S TAKE A CLOSER LOOK AT MY JOURNEY"
            delay={150}
            animateBy="words"
            direction="top"
            className="text-[50px] font-regular mb-4"
          />
        </div>
      </div>

      {/* Timeline */}
      {timelineData.map((item, index) => (
        <TimelineSection
          key={index}
          date={item.date}
          headline={item.headline}
          paragraph={item.paragraph}
          accent={item.accent}
          index={index}
        />
      ))}

      {/* Present Day Mindset */}
      <div ref={presentRef} className="flex items-center justify-center min-h-screen px-4">
        <div className="present-content text-start max-w-4xl">
          <BlurText
            text="Today: Evolving Continuously"
            delay={150}
            animateBy="words"
            direction="top"
            className="text-[50px] font-semibold mb-6"
          />
          <p className="text-[24px] leading-relaxed opacity-80 max-w-3xl mb-6">
            Today, I focus on building AI-driven products that merge engineering with entrepreneurship, always learning and adapting to new challenges. This journey has shaped not just my skills, but my mindset—always curious, always improving.
          </p>
          <p className="text-[28px] font-semibold opacity-90 italic">
            The evolution continues.
          </p>
        </div>
      </div>
    </div>
  );
}
