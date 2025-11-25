import { useEffect, useState } from 'react';
import { MenuIcon, XIcon } from 'lucide-react';
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from '@/components/ui/navigation-menu';
import { Button } from '@/components/ui/button';
import { useNavigationStore } from '@/stores/navigationStore';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'music-tech', label: 'Music Tech' },
  { id: 'development-ai', label: 'Development & AI' },
  { id: 'drug-discovery', label: 'Drug Discovery' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function HeaderNav() {
  const [isOpen, setIsOpen] = useState(false);
  const { activeSection, setActiveSection } = useNavigationStore();

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setActiveSection]);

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
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800">
      <nav className="container mx-auto px-8 py-4">
        <div className="flex items-center justify-between min-h-[64px]">
          <button
            onClick={() => handleNavClick('home')}
            className="text-h3 font-mono text-foreground hover:text-primary transition-colors duration-180"
          >
            Oliverse-Alpha
          </button>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:block">
            <NavigationMenuList className="flex gap-2">
              {navItems.map((item) => (
                <NavigationMenuItem key={item.id}>
                  <NavigationMenuLink asChild>
                    <button
                      onClick={() => handleNavClick(item.id)}
                      className={`px-4 py-3 text-foreground font-normal transition-all duration-180 hover:text-primary cursor-pointer ${
                        activeSection === item.id
                          ? 'text-primary border-b-2 border-primary'
                          : ''
                      }`}
                    >
                      {item.label}
                    </button>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Mobile MenuIcon Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden bg-transparent text-foreground hover:bg-gray-800 hover:text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <XIcon className="w-8 h-8" /> : <MenuIcon className="w-8 h-8" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <NavigationMenu className="lg:hidden mt-4 bg-gray-800 rounded-lg p-4">
            <NavigationMenuList className="flex flex-col gap-2">
              {navItems.map((item) => (
                <NavigationMenuItem key={item.id}>
                  <NavigationMenuLink asChild>
                    <button
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full text-left px-4 py-3 text-foreground font-normal transition-all duration-180 hover:text-primary hover:bg-gray-700 rounded cursor-pointer ${
                        activeSection === item.id ? 'text-primary bg-gray-700' : ''
                      }`}
                    >
                      {item.label}
                    </button>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        )}
      </nav>
    </header>
  );
}
