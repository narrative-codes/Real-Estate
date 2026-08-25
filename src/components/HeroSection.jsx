import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const HeroSection = () => {
  const textRef = useRef(null);
  const subTextRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.fromTo(
      textRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', delay: 0.5 }
    ).fromTo(
      subTextRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' },
      "-=0.8"
    );
  }, []);

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden bg-charcoal">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/real istate.mp4" type="video/mp4" />
      </video>

      {/* Dark Gradient Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-4">
        <h1 
          ref={textRef} 
          className="text-5xl md:text-7xl lg:text-8xl text-white font-serif tracking-wide opacity-0"
        >
          Aura Properties
        </h1>
        <p 
          ref={subTextRef} 
          className="mt-6 text-lg md:text-xl text-white/90 font-light tracking-widest uppercase opacity-0"
        >
          Curating Elegance in Real Estate
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
