import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current || !sectionRef.current) return;

    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'top 30%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen flex items-center py-32 bg-gray-900"
    >
      <div className="absolute inset-0 w-full h-full">
        <img
          src="https://c.animaapp.com/mi7mhk5tOYge47/img/ai_5.png"
          alt=""
          className="w-full h-full object-cover opacity-20"
          loading="lazy"
        />
      </div>

      <div ref={contentRef} className="relative z-10 container mx-auto px-8 max-w-4xl">
        <h2 className="text-h2 md:text-[3rem] font-mono text-foreground mb-12 text-center">
          About Oliverse-Alpha
        </h2>

        <div className="space-y-8 text-body-lg md:text-body-xl text-gray-200 leading-body">
          <p className="text-foreground">
            Oliverse-Alpha is a unified portfolio that bridges three distinct yet interconnected
            disciplines: Music Technology, AI Engineering, and Drug Discovery Science. Each field
            represents a different facet of creative and technical exploration, yet they all share a
            common foundation of curiosity, experimentation, and innovation.
          </p>

          <p className="text-foreground">
            From crafting immersive soundscapes and developing cutting-edge music production tools,
            to building intelligent systems that learn and adapt, to advancing pharmaceutical
            research through computational methods — this portfolio showcases the breadth and depth
            of interdisciplinary work.
          </p>

          <blockquote className="border-l-4 border-primary pl-8 py-6 my-12 italic text-body-xl md:text-[1.75rem] text-gray-100 neon-border bg-gray-800/30 rounded-r-lg">
            "A constellation of disciplines — connected by curiosity, experimentation, and a drive
            to build technically meaningful work."
          </blockquote>

          <p className="text-foreground">
            Whether you're interested in collaborating on a music tech project, exploring AI
            solutions, or discussing drug discovery innovations, Oliverse-Alpha serves as a central
            hub for all these endeavors. Welcome to the intersection of art, science, and
            technology.
          </p>
        </div>
      </div>
    </section>
  );
}
