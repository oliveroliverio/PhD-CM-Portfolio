import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { StarIcon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface BulletPoint {
  icon: StarIcon;
  text: string;
}

interface DisciplineSectionProps {
  id: string;
  title: string;
  subtitle: string;
  bulletPoints: BulletPoint[];
  ctaText: string;
  ctaLink: string;
  backgroundImage: string;
  accentClass: string;
}

export function DisciplineSection({
  id,
  title,
  subtitle,
  bulletPoints,
  ctaText,
  ctaLink,
  backgroundImage,
  accentClass,
}: DisciplineSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current || !sectionRef.current) return;

    const elements = contentRef.current.querySelectorAll('.animate-item');

    gsap.fromTo(
      elements,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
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
      id={id}
      ref={sectionRef}
      className="relative min-h-screen flex items-center py-32 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src={backgroundImage}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gray-900/85" />
      </div>

      {/* Content */}
      <div ref={contentRef} className="relative z-10 container mx-auto px-8 max-w-6xl">
        <div className={`${accentClass} mb-8 animate-item`}>
          <h2 className="text-h2 md:text-[3rem] font-mono text-foreground mb-4">{title}</h2>
          <p className="text-body-lg md:text-body-xl text-gray-200 leading-body max-w-3xl">
            {subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {bulletPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-gray-800/50 rounded-lg neon-border animate-item"
              >
                <Icon className="w-8 h-8 text-primary flex-shrink-0" strokeWidth={1.5} />
                <p className="text-foreground text-body leading-body">{point.text}</p>
              </div>
            );
          })}
        </div>

        <div className="animate-item">
          <Button
            asChild
            className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal transition-all duration-180 px-8 py-6 text-base"
          >
            <a href={ctaLink} target="_blank" rel="noopener noreferrer">
              {ctaText}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
