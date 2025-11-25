import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { MailIcon, LinkedinIcon, GithubIcon, GlobeIcon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const contactLinks = [
  {
    icon: GlobeIcon,
    label: 'Website',
    href: 'https://oliverse-alpha.com',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/oliveroliverio',
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    href: 'https://github.com',
  },
  {
    icon: MailIcon,
    label: 'Email',
    href: 'mailto:contact@oliverse-alpha.com',
  },
];

export function ContactSection() {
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
        stagger: 0.1,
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
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen flex items-center py-32 bg-gray-900"
    >
      <div ref={contentRef} className="relative z-10 container mx-auto px-8 max-w-4xl text-center">
        <h2 className="text-h2 md:text-[3rem] font-mono text-foreground mb-8 animate-item">
          Let's Connect
        </h2>
        <p className="text-body-lg md:text-body-xl text-gray-200 leading-body mb-16 animate-item">
          Interested in collaboration or have questions? Reach out through any of these channels.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {contactLinks.map((link, index) => {
            const Icon = link.icon;
            return (
              <a
                key={index}
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="flex flex-col items-center gap-4 p-6 bg-gray-800/50 rounded-lg neon-border hover:bg-gray-800 hover:neon-glow transition-all duration-180 animate-item"
              >
                <Icon className="w-12 h-12 text-primary" strokeWidth={1.5} />
                <span className="text-foreground font-normal">{link.label}</span>
              </a>
            );
          })}
        </div>

        <div className="animate-item">
          <Button
            asChild
            className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal transition-all duration-180 px-8 py-6 text-base"
          >
            <a href="mailto:contact@oliverse-alpha.com">Let's Collaborate</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
