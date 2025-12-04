import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import kipetoLogo from 'figma:asset/a706ba47fdda44f120016fa614ed3f268f28e813.png';

export function Footer() {
  const quickLinks = [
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

  const socialLinks = [
    { icon: Facebook, url: '#', label: 'Facebook' },
    { icon: Twitter, url: '#', label: 'Twitter' },
    { icon: Linkedin, url: '#', label: 'LinkedIn' },
    { icon: Instagram, url: '#', label: 'Instagram' }
  ];

  return (
    <footer id="contact-us" className="bg-deep-green text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="mb-6">
              <img src={kipetoLogo} alt="Kipeto Energy Logo" className="h-12 w-auto brightness-0 invert" />
            </div>
            <p className="text-white/70 mb-4" style={{ fontSize: '0.9375rem' }}>
              Powering Kenya with clean, sustainable wind energy. Leading the renewable energy 
              revolution in East Africa.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/10 hover:bg-kipeto-green rounded-full flex items-center justify-center transition-colors"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-6" style={{ fontSize: '1.125rem' }}>Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.slice(0, 4).map((link) => (
                <li key={link}>
                  <a
                    href={getNavLink(link)}
                    className="text-white/70 hover:text-white transition-colors"
                    style={{ fontSize: '0.9375rem' }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6" style={{ fontSize: '1.125rem' }}>More Links</h4>
            <ul className="space-y-3">
              {quickLinks.slice(4).map((link) => (
                <li key={link}>
                  <a
                    href={getNavLink(link)}
                    className="text-white/70 hover:text-white transition-colors"
                    style={{ fontSize: '0.9375rem' }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-6" style={{ fontSize: '1.125rem' }}>Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-kipeto-green flex-shrink-0 mt-1" />
                <span className="text-white/70" style={{ fontSize: '0.9375rem' }}>
                  Kipeto Wind Farm<br />
                  Great Rift Valley<br />
                  Kenya
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-kipeto-green flex-shrink-0" />
                <a
                  href="mailto:info@kipetoenergy.com"
                  className="text-white/70 hover:text-white transition-colors"
                  style={{ fontSize: '0.9375rem' }}
                >
                  info@kipetoenergy.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-kipeto-green flex-shrink-0" />
                <a
                  href="tel:+254123456789"
                  className="text-white/70 hover:text-white transition-colors"
                  style={{ fontSize: '0.9375rem' }}
                >
                  +254 123 456 789
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60" style={{ fontSize: '0.875rem' }}>
              © {new Date().getFullYear()} Kipeto Energy. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#privacy"
                className="text-white/60 hover:text-white transition-colors"
                style={{ fontSize: '0.875rem' }}
              >
                Privacy Policy
              </a>
              <a
                href="#terms"
                className="text-white/60 hover:text-white transition-colors"
                style={{ fontSize: '0.875rem' }}
              >
                Terms of Service
              </a>
              <a
                href="#sustainability"
                className="text-white/60 hover:text-white transition-colors"
                style={{ fontSize: '0.875rem' }}
              >
                Sustainability Report
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
