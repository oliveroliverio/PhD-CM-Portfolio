import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { GithubIcon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.3,
      }
    );

    gsap.to(overlayRef.current, {
      scrollTrigger: {
        trigger: '#home',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
      y: 100,
      opacity: 0.5,
    });
  }, []);

  const handleNavClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          ref={videoRef}
          alt="hero sci fi background"
          src="https://c.animaapp.com/mi7mhk5tOYge47/img/ai_1.mp4"
          poster="https://c.animaapp.com/mi7mhk5tOYge47/img/ai_1-poster.png"
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        />
        <div
          ref={overlayRef}
          className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/60 to-gray-900"
        />
      </div>

      {/* Content */}
      <div ref={contentRef} className="relative z-10 container mx-auto px-8 py-32 text-center max-w-5xl">
        <h1 className="text-h1 md:text-[4rem] lg:text-[5rem] font-mono text-white mb-8">
          Oliverse-Alpha
        </h1>
        <p className="text-body-lg md:text-body-xl text-gray-100 mb-6 leading-body">
          A home for my work across Music Technology, AI Engineering, and Drug Discovery Science.
        </p>
        <p className="text-body md:text-body-lg text-gray-200 mb-12 leading-body">
          Three disciplines, one creative and technical universe.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <Button
            onClick={() => handleNavClick('music-tech')}
            className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal transition-all duration-180 px-8 py-6 text-base"
          >
            Explore Music Technology
          </Button>
          <Button
            onClick={() => handleNavClick('development-ai')}
            className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal transition-all duration-180 px-8 py-6 text-base"
          >
            Explore Development & AI
          </Button>
          <Button
            onClick={() => handleNavClick('drug-discovery')}
            className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal transition-all duration-180 px-8 py-6 text-base"
          >
            Explore Drug Discovery Science
          </Button>
        </div>

        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-gray-300 hover:text-primary transition-colors duration-180 text-sm"
        >
          <GithubIcon className="w-5 h-5" />
          <span className="text-gray-300">View full GitHub organization</span>
        </a>
      </div>
    </section>
  );
}
