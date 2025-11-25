import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { StarIcon, LucideIcon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface BulletPoint {
  icon: LucideIcon;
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
  enableAnimatedText = false,
}: DisciplineSectionProps & { enableAnimatedText?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current || !sectionRef.current) return;

    // Standard animation for non-animated text mode
    if (!enableAnimatedText) {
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
      return;
    }

    // Animation for animated text mode
    // Animate title and subtitle first
    const headerElements = contentRef.current.querySelectorAll('.animate-header');
    gsap.fromTo(
      headerElements,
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

    // Text cycling animation
    if (textContainerRef.current) {
      const textElements = textContainerRef.current.children;
      const tl = gsap.timeline({
        repeat: -1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          end: 'bottom 20%',
          toggleActions: 'play pause resume pause',
        },
      });

      // Hide all initially
      gsap.set(textElements, { opacity: 0, display: 'none' });

      Array.from(textElements).forEach((el) => {
        tl.to(el, { display: 'block', duration: 0 })
          .to(el, { opacity: 1, duration: 1, ease: 'power2.out' })
          .to(el, { opacity: 0, duration: 1, ease: 'power2.in', delay: 3 })
          .to(el, { display: 'none', duration: 0 });
      });
    }
  }, [enableAnimatedText]);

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
        <div className={`${accentClass} mb-8 ${enableAnimatedText ? 'animate-header' : 'animate-item'}`}>
          <h2 className="text-h2 md:text-[3rem] font-mono text-foreground mb-4">{title}</h2>
          <p className="text-body-lg md:text-body-xl text-gray-200 leading-body max-w-3xl">
            {subtitle}
          </p>
        </div>

        {enableAnimatedText ? (
          <div className="relative h-40 mb-12 flex items-center justify-center">
             <div ref={textContainerRef} className="w-full text-center">
              {bulletPoints.map((point, index) => (
                <p
                  key={index}
                  className="text-2xl md:text-4xl font-light text-foreground leading-relaxed absolute top-0 left-0 w-full"
                >
                  {point.text}
                </p>
              ))}
            </div>
          </div>
        ) : (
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
        )}

        <div className={enableAnimatedText ? 'animate-header' : 'animate-item'}>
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
