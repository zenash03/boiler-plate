"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {

    const sectionAbout = useRef();
    const textRef = useRef(null);
    const imgRef = useRef(null);

    useEffect(() => {
    if (!sectionAbout.current || !textRef.current || !imgRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionAbout.current,
        start: "top 80%",
        end: "top 20%",
        toggleActions: "play none none reverse",
      },
    });

    tl.from(textRef.current.children, {
      y: 50,
      opacity: -0.8,
      stagger: 0.2,
      duration: 0.8,
      ease: "power3.out",
    }).from(
      imgRef.current,
      {
        scale: 0.8,
        rotate: -5,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      },
      "-=0.5"
    );

    gsap.to(imgRef.current, {
      y: 15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };

  }, []);

    return (
        <div ref={sectionAbout} className="w-full min-h-[120svh] bg-rose-400 p-20 md:p-12 lg:p-20 flex flex-col justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-20 items-center border py-8 px-10">
                <div ref={textRef} className="flex flex-col space-y-4 text-center md:text-left h-full">
                    <p className="text-rose-100 font-bold text-xl md:text-2xl">
                        Flower
                    </p>
                    <h1 className="text-rose-100 font-bold text-4xl md:text-6xl lg:text-7xl leading-tight py-12">
                        We Have Many Design Options
                    </h1>
                    <p className="text-rose-200 font-medium text-base md:text-lg max-w-lg mx-auto md:mx-0">
                        Discover our stunning collection of floral designs, crafted with passion and creativity. From classic bouquets to modern arrangements, we have the perfect option for every occasion.
                    </p>
                </div>
                <div className="flex justify-center md:justify-end">
                    <img ref={imgRef} src="/images/flower.png" alt="A beautiful flower arrangement" className="w-full max-w-sm md:max-w-md lg:max-w-xl" />
                </div>
            </div>
        </div>
    );
}

export default AboutSection;
