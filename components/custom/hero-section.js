"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ profile }) {
  const sectionRef = useRef(null);
  const nameRef = useRef(null);
  const taglineRef = useRef(null);
  const boxesRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(1);

  // List of all box labels
  const boxLabels = [
    "Standing Flowers",
    "Rose Flowers",
    "Custom Flowers",
    "Artificial Flowers",
    "Money Flowers",
    "Fresh Flowers",
  ];

  useEffect(() => {
    if (!sectionRef.current || !boxesRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(nameRef.current, {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      gsap.from(taglineRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      gsap.from(boxesRef.current?.children, {
        opacity: 0,
        scale: 0.8,
        y: 30,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleHover = (el, isEnter) => {
    gsap.to(el, {
      scale: isEnter ? 1.05 : 1,
      y: isEnter ? -5 : 0,
      boxShadow: isEnter
        ? "0px 8px 20px rgba(255,255,255,0.2)"
        : "0px 0px 0px rgba(0,0,0,0)",
      duration: 0.1,
      ease: "power3.out",
    });
  };

  // Helper to get box style
  const getBoxClass = (idx) =>
    `w-32 h-32 border-2 flex items-center justify-center cursor-pointer transition-all duration-200 ${
      activeIndex === idx
        ? "border-white bg-white text-pink-400 shadow-lg"
        : "border-white text-white bg-transparent"
    }`;

  return (
    <div
      ref={sectionRef}
      className="bg-background1 bg-cover bg-center h-screen flex items-center justify-center relative"
    >
      {/* Profile Name */}
      <div className="absolute top-0 left-0 m-20">
        <h1 ref={nameRef} className="text-white text-4xl font-normal">
          {profile.name}
        </h1>
      </div>

      {/* Tagline */}
      <div className="absolute left-0 bottom-0 m-20">
        <h1
          ref={taglineRef}
          className="text-white text-xl font-normal w-60 leading-relaxed"
        >
          {profile.tagline}
        </h1>
      </div>

      {/* Grid of Flower Boxes */}
      <div
        ref={boxesRef}
        className="grid grid-rows-3 justify-between gap-2.5 absolute bottom-0 right-0 m-10"
      >
        {/* Row 1: 1 box */}
        <div className="flex justify-end gap-2.5">
          <div
            className={getBoxClass(0)}
            onMouseEnter={(e) => handleHover(e.currentTarget, true)}
            onMouseLeave={(e) => handleHover(e.currentTarget, false)}
            onClick={() => setActiveIndex(0)}
          >
            <p className="font-bold text-lg text-center">
              {boxLabels[0]}
            </p>
          </div>
        </div>

        {/* Row 2: 2 boxes */}
        <div className="flex justify-end gap-2.5">
          {[1, 2].map((idx) => (
            <div
              key={boxLabels[idx]}
              className={getBoxClass(idx)}
              onMouseEnter={(e) => handleHover(e.currentTarget, true)}
              onMouseLeave={(e) => handleHover(e.currentTarget, false)}
              onClick={() => setActiveIndex(idx)}
            >
              <p className="font-bold text-lg text-center">
                {boxLabels[idx]}
              </p>
            </div>
          ))}
        </div>

        {/* Row 3: 3 boxes */}
        <div className="flex justify-end gap-2.5">
          {[3, 4, 5].map((idx) => (
            <div
              key={boxLabels[idx]}
              className={getBoxClass(idx)}
              onMouseEnter={(e) => handleHover(e.currentTarget, true)}
              onMouseLeave={(e) => handleHover(e.currentTarget, false)}
              onClick={() => setActiveIndex(idx)}
            >
              <p className="font-bold text-lg text-center">
                {boxLabels[idx]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
