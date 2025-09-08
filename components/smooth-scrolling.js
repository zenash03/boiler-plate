"use client";
import { ReactLenis, useLenis } from 'lenis/react'
import gsap from 'gsap';
import { useEffect, useRef } from 'react';

function SmoothScrolling({ children }) {
    const lenisRef = useRef();

    useEffect(() => {
        function update(time) {
            lenisRef.current?.lenis?.raf(time * 1000)
        }
  
        gsap.ticker.add(update)
  
        return () => gsap.ticker.remove(update)
    }, [])

    const lenis = useLenis((lenis) => {
        // called every scroll
        console.log(lenis)
    })
  
    return (
        <ReactLenis  root options={{ lerp: 0.1, duration: 1.2, smoothTouch: true }}>
            {children}
        </ReactLenis>
    );
}

export default SmoothScrolling;