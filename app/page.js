"use client"
import AboutSection from '@/components/custom/about-section';
import ContactSection from '@/components/custom/contact-section';
import ProductSection from '@/components/custom/product-section';
import Navbar from '@/components/navbar';
import Image from 'next/image';
import profile from '../data/profile.json';
import products from "../data/products.json";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from '@/components/custom/hero-section';
import CollectionSection from '@/components/custom/collection-section';
import SmoothScrolling from '@/components/smooth-scrolling';
import TestiominalSection from '@/components/custom/testimonial-section';



export default function Home() {

  const menu = [
    {
      name: "Home",
      url: "/"
    },
    {
      name: "About",
      url: "/about"
    },
    {
      name: "Products",
      url: "/products"
    },
    {
      name: "Contact",
      url: "/contact"
    }
  ];

  const box = useRef();

  useEffect(() => {
    gsap.fromTo(box.current,
      { rotation: 0 },
      { rotation: 360, duration: 5, repeat: -1, ease: "linear" }
    );
  }
  , []);

  

  

  return (
    <SmoothScrolling>
      <div className="min-h-screen bg-white dark:bg-black font-playfair">
        <HeroSection profile={profile} />
        
        <CollectionSection />

        <AboutSection />  

        <div className="min-h-screen w-full bg-pink-50 relative p-20">  
          <div className="relative max-w-xl mx-auto bg-pink-400 rounded-3xl p-10 shadow-lg">
            <span className="absolute top-4 left-6 text-pink-200 text-7xl font-serif opacity-50">
              “
            </span>
            <h2 className="text-center text-4xl font-semibold text-pink-50">
              What People Say
            </h2>
            <span className="absolute bottom-4 right-6 text-pink-200 text-7xl font-serif opacity-50">
              ”
            </span>
            {/* Tail */}
            <div className="absolute -bottom-5 left-14 transform w-0 h-0 
                            border-l-[20px] border-r-[20px] border-t-[20px] border-l-transparent 
                            border-r-transparent border-t-pink-400"></div>
          </div>
        </div>
      </div>

      <TestiominalSection />

      {/* <Navbar 
        name={profile.name}
        tagline={profile.tagline}
        menu={menu}
      />
      <AboutSection
        description={profile.description}
      />
      <ProductSection 
        products={products}
      />
      <ContactSection 
        profile={profile}
      
      />

      <div className="text-center py-4 bg-gray-200 dark:bg-gray-900 text-gray-700 dark:text-gray-300">
        <p>Copyright © 2025 Wyrtzen. All rights reserved.</p>
      </div> */}
    </SmoothScrolling>
  );
}
