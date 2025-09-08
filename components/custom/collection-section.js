"use client";

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';


gsap.registerPlugin(ScrollTrigger);

const CollectionSection = () => {


    useEffect(() => {
    const items = gsap.utils.toArray('.parallax-item');
    items.forEach((item, i) => {
      gsap.to(item, {
        y: (i % 2 === 0 ? -1 : 1) * (80 + i * 40), // staggered movement
        scale: 1.05 + i * 0.03, // subtle scale for depth
        rotation: (i % 2 === 0 ? 1 : -1) * (5 + i * 2), // slight rotation
        ease: "power1.out",
        scrollTrigger: {
          trigger: ".parallax-container",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    });
  }, []);

    return (
        <div class="parallax-container w-full min-h-screen max-h-screen relative bg-pink-50 p-8 md:p-12 lg:p-20 flex flex-col justify-center items-center text-center">
        <div class="flex flex-col gap-2 md:gap-4 lg:gap-6 w-full">
          <p class="text-right text-pink-400 opacity-50 text-4xl sm:text-5xl md:text-7xl lg:text-[180px] font-extralight uppercase">
            Flowers
          </p>
          <p class="text-left text-pink-400 opacity-50 text-4xl sm:text-5xl md:text-7xl lg:text-[180px] font-extralight uppercase">
            that make you
          </p>
          <p class="text-left text-pink-400 opacity-50 text-4xl sm:text-5xl md:text-7xl lg:text-[180px] font-extralight uppercase">
            happy
          </p>
        </div>

        <div class="absolute w-full h-full top-0 left-0">
          <div class="parallax-item absolute left-1/2 top-1/2 transform -translate-x-1/2 bottom-0 w-[15%] md:w-[15%] aspect-[12/16] overflow-hidden rounded-t-full shadow-lg z-20">
            <img
              src="/images/image2.jpg"
              alt="A bouquet of artificial flowers"
              class="w-full h-full object-cover"
            />
            <p class="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-pink-50 font-medium text-xs sm:text-sm bg-pink-400/70 backdrop-blur-sm px-3 py-1 rounded-full">
              Artificial Flowers
            </p>
          </div>

          <div class="parallax-item absolute left-56 top-16 w-[15%] md:w-[15%] aspect-[12/16] overflow-hidden rounded-t-full shadow-lg z-10">
            <img
              src="/images/image3.jpg"
              alt="A beautiful bouquet of sunflowers"
              class="w-full h-full object-cover"
            />
            <p class="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-pink-50 font-medium text-xs sm:text-sm bg-pink-400/70 backdrop-blur-sm px-3 py-1 rounded-full">
              Sunflowers
            </p>
          </div>

          <div class="parallax-item absolute right-32 bottom-32 sm:bottom-40 w-[15%] md:w-[15%] aspect-[12/16] overflow-hidden rounded-t-full shadow-lg z-10">
            <img
              src="/images/image1.jpg"
              alt="A vibrant mix of fresh flowers"
              class="w-full h-full object-cover"
            />
            <p class="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-pink-50 font-medium text-xs sm:text-sm bg-pink-400/70 backdrop-blur-sm px-3 py-1 rounded-full">
              Fresh Flowers
            </p>
          </div>
        </div>
      </div>
    );
}

export default CollectionSection;
