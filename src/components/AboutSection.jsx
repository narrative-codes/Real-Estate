import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const mainImageRef = useRef(null);
  const smallImageRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    
    // Text animation
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 70%',
        }
      }
    );

    // Main image animation
    gsap.fromTo(
      mainImageRef.current,
      { opacity: 0, scale: 0.95 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 70%',
        }
      }
    );

    // Small image animation
    gsap.fromTo(
      smallImageRef.current,
      { opacity: 0, x: -30, y: 30 },
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 1,
        delay: 0.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 70%',
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto bg-white">
      <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
        
        {/* Images Composition */}
        <div className="relative w-full md:w-1/2 flex justify-center">
          <div ref={mainImageRef} className="relative w-[85%] md:w-[90%] aspect-[4/5] opacity-0 overflow-hidden shadow-2xl rounded-sm">
            <img 
              src="/estate developers.jpg" 
              alt="Estate Developers" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div 
            ref={smallImageRef} 
            className="absolute -bottom-10 -left-6 md:-left-12 w-2/5 aspect-square opacity-0 bg-white p-2 md:p-4 shadow-xl z-10"
          >
            <img 
              src="/trust.png" 
              alt="Trust and Quality" 
              className="w-full h-full object-cover border border-gray-100"
            />
          </div>
        </div>

        {/* Text Content */}
        <div ref={textRef} className="w-full md:w-1/2 opacity-0 pt-12 md:pt-0">
          <h2 className="text-sm tracking-widest text-gold uppercase font-medium mb-4">Our Heritage</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-charcoal leading-tight mb-8">
            Building Legacies, <br /> Securing Trust
          </h3>
          <div className="space-y-6 text-charcoal/70 font-light leading-relaxed text-lg">
            <p>
              With decades of experience in the luxury real estate market, our agency stands as a paragon of architectural excellence and unwavering client commitment.
            </p>
            <p>
              We believe that a property is more than a structure—it is a foundation for future generations. Our dedicated team of developers and consultants curates spaces that embody sophistication and timeless elegance.
            </p>
            <p>
              Allow us to guide you in discovering a residence that not only meets your highest expectations but redefines your standard of living.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
