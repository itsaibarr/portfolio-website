"use client";

import BlurText from "./BlurText";

export default function BlurTextSection() {
  const handleAnimationComplete = () => {
    console.log('Animation completed!');
  };

  return (
    <div className="flex items-start justify-center min-h-screen">
      <div className="text-start">
        <BlurText
          text="November, 2023"
          delay={150}
          animateBy="words"
          direction="top"
          onAnimationComplete={handleAnimationComplete}
          className="text-[50px] font-regular mb-4"
        />
        <BlurText
          text="I am interested in Web Design and making money on it. After watching a lot of intensives, courses, youtube videos, I started making my first prototypes."
          delay={150}
          animateBy="words"
          direction="top"
          onAnimationComplete={handleAnimationComplete}
          className="text-[24px] font-regular mb-4 opacity-60"
        />
      </div>
    </div>
  );
}
