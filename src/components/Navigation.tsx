import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import kipetoLogo from 'figma:asset/a706ba47fdda44f120016fa614ed3f268f28e813.png';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    'Home',
    'About Us',
    'Our Story',
    'Our Shareholders',
    'Our Community',
    'Sustainability',
    'Contact Us'
  ];

  const getNavLink = (item: string) => {
    const linkMap: { [key: string]: string } = {
      'Home': '#home',
      'About Us': '#about-us',
      'Our Story': '#our-story-timeline',
      'Our Shareholders': '#our-shareholders',
      'Our Community': '#our-community',
      'Sustainability': '#biodiversity',
      'Contact Us': '#contact-us'
    };
    return linkMap[item] || '#';
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src={kipetoLogo} alt="Kipeto Energy Logo" className="h-12 w-auto" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item}
                href={getNavLink(item)}
                className="text-deep-green hover:text-kipeto-green transition-colors duration-200 relative group"
                style={{ fontSize: '0.9375rem', fontWeight: 500 }}
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-kipeto-green transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-deep-green hover:text-kipeto-green transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-soft-grey">
          <div className="px-6 py-4 space-y-3">
            {navItems.map((item) => (
              <a
                key={item}
                href={getNavLink(item)}
                className="block text-deep-green hover:text-kipeto-green transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
