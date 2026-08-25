import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import clsx from 'clsx';

gsap.registerPlugin(ScrollTrigger);

const PropertySection = () => {
  const [activeImage, setActiveImage] = useState(0);
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  const images = [
    { src: '/buildings.jpg', alt: 'Luxury Buildings' },
    { src: '/sign property.jpg', alt: 'Property Sign' }
  ];

  useEffect(() => {
    // Auto-rotating showcase
    const interval = setInterval(() => {
      setActiveImage((prev) => (prev === 0 ? 1 : 0));
    }, 4000); // 4 seconds per image

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 75%',
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section id="property" ref={sectionRef} className="py-24 md:py-32 px-6 md:px-12 bg-[#F9F9F9]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-16 lg:gap-24">
        
        {/* Images Crossfade Showcase */}
        <div className="w-full md:w-1/2 relative aspect-[4/3] flex justify-center items-center">
          {images.map((img, index) => (
            <div
              key={index}
              className={clsx(
                'absolute top-0 left-0 w-full h-full transition-all duration-1000 ease-in-out rounded-3xl shadow-xl overflow-hidden',
                activeImage === index 
                  ? 'opacity-100 translate-y-0 scale-100' 
                  : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
              )}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Text Content */}
        <div ref={textRef} className="w-full md:w-1/2 opacity-0">
          <h2 className="text-sm tracking-widest text-gold uppercase font-medium mb-4">Our Strategy</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-charcoal leading-tight mb-8">
            Seamless Transactions, <br /> Exceptional Results
          </h3>
          
          <div className="space-y-6 text-charcoal/70 font-light leading-relaxed text-lg">
            <p>
              <strong className="font-medium text-charcoal">Acquiring Your Dream Property.</strong> Our approach to buying property begins with a profound understanding of your aspirations. We leverage exclusive market insights and an extensive network to present you with tailored options, ensuring that every viewing is a step closer to your ideal residence.
            </p>
            <p>
              <strong className="font-medium text-charcoal">Selling with Prestige.</strong> When it is time to sell, we position your property on a global stage. Through high-end marketing, strategic pricing, and bespoke presentations, we attract qualified buyers who recognize the true value and unique narrative of your estate.
            </p>
            <p>
              <strong className="font-medium text-charcoal">A Foundation of Trust.</strong> Transparency, discretion, and integrity form the core of our operations. We navigate complex negotiations and manage every intricate detail, providing you with a streamlined, stress-free experience that secures the most favorable outcome.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default PropertySection;
