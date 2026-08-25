import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import DepthCarousel from './DepthCarousel';

gsap.registerPlugin(ScrollTrigger);

const ProjectsSection = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);

  const projectItems = [
    { image: '/project 1.jpg', alt: 'Project 1' },
    { image: '/project 2.jpg', alt: 'Project 2' },
    { image: '/project 3.jpg', alt: 'Project 3' },
    { image: '/project 4.jpg', alt: 'Project 4' }
  ];

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-24 md:py-32 px-6 md:px-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        <div ref={headerRef} className="text-center mb-16 opacity-0">
          <h2 className="text-sm tracking-widest text-gold uppercase font-medium mb-4">Our Portfolio</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-charcoal leading-tight">
            Featured Developments
          </h3>
        </div>

        <div className="w-full relative" style={{ height: '500px' }}>
          <DepthCarousel
            items={projectItems}
            depth={220}
            spread={90}
            tilt={22}
            tiltDirection="right"
            perspective={1400}
            visibleCards={4}
            falloff={0.2}
            blur={6}
            autoplay={false}
            loop={true}
            cardWidth={300}
            cardHeight={380}
            radius={18}
            tint="#05060a"
            duration={700}
            ease="power3.out"
            autoplayDelay={3200}
            showControls={true}
            showIndicators={true}
          />
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;
