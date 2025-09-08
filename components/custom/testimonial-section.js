"use client"
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  { id: 1, text: "Great service!", author: "Alice" },
  { id: 2, text: "Loved the experience.", author: "Bob" },
  { id: 3, text: "Will come back again.", author: "Charlie" },
];

const TestimonialSection = () => {
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !contentRef.current) return;

    // Pin the section while scrolling horizontally
    let ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        x: () => -(contentRef.current.scrollWidth - window.innerWidth), // Scroll to the end of the content
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          end: () => "+=" + (contentRef.current.scrollWidth - window.innerWidth), // Adjust the scroll distance
          onUpdate: (self) => {
            const scrollProgress = self.progress;
            const scroll = scrollProgress * (contentRef.current.scrollWidth - window.innerWidth);
            const children = Array.from(contentRef.current.children);
            children.forEach((child, i) => {
              const elementCenter = i * window.innerWidth + window.innerWidth / 2;
              const distance = Math.abs(scroll - elementCenter);

              gsap.to(child, {
                opacity: distance < window.innerWidth / 2 ? 1 : 0.4,
                scale: distance < window.innerWidth / 2 ? 1 : 0.9,
                duration: 0.4,
                ease: "power2.out",
              });
            });
          }
        },
      });
    }, containerRef);
    
    return () => ctx.revert();

  }, []);

  return (
    <div ref={containerRef} className="w-full h-screen relative hide-scrollbar overflow-hidden">
      <div
        ref={contentRef}
        className="w-full h-full flex items-center will-change-transform"
        style={{ width: `${testimonials.length * 100}vw` }}
      >
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="w-screen h-screen flex flex-col justify-center items-center flex-shrink-0 bg-white rounded-2xl shadow-xl p-8"
          >
            <p className="text-3xl font-semibold text-center">{testimonial.text}</p>
            <p className="text-xl text-gray-500 mt-4">- {testimonial.author}</p>
          </div>
        ))}
      </div>
      <style jsx>{`
        .hide-scrollbar {
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default TestimonialSection;