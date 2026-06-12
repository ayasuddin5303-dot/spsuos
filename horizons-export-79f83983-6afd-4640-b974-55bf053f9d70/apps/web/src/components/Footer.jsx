
import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Brain className="h-6 w-6" />
              <span className="font-bold text-lg">PSS-UOS</span>
            </div>
            <p className="text-sm leading-relaxed opacity-90">
              Psychology Society at University of Sussex. Exploring the mind, building community.
            </p>
          </div>

          <div className="space-y-4">
            <span className="font-semibold text-sm tracking-wide uppercase">Quick Links</span>
            <nav className="flex flex-col gap-2">
              <Link to="/about" className="text-sm opacity-90 hover:opacity-100 hover:underline transition-opacity duration-200">
                About Us
              </Link>
              <Link to="/events" className="text-sm opacity-90 hover:opacity-100 hover:underline transition-opacity duration-200">
                Events
              </Link>
              <Link to="/blog" className="text-sm opacity-90 hover:opacity-100 hover:underline transition-opacity duration-200">
                Blog
              </Link>
              <Link to="/membership" className="text-sm opacity-90 hover:opacity-100 hover:underline transition-opacity duration-200">
                Membership
              </Link>
            </nav>
          </div>

          <div className="space-y-4">
            <span className="font-semibold text-sm tracking-wide uppercase">Contact</span>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm opacity-90">
                <Mail className="h-4 w-4 shrink-0" />
                <span>pss@sussex.ac.uk</span>
              </div>
              <div className="flex items-center gap-2 text-sm opacity-90">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+44 1273 606755</span>
              </div>
              <div className="flex items-center gap-2 text-sm opacity-90">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>Falmer House, University of Sussex</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <span className="font-semibold text-sm tracking-wide uppercase">Follow Us</span>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-secondary-foreground/10 hover:bg-secondary-foreground/20 transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-secondary-foreground/10 hover:bg-secondary-foreground/20 transition-all duration-200"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-secondary-foreground/10 hover:bg-secondary-foreground/20 transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-secondary-foreground/10 hover:bg-secondary-foreground/20 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-secondary-foreground/20">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm opacity-80">
            <p>&copy; {currentYear} PSS-UOS. All rights reserved.</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:opacity-100 hover:underline transition-opacity duration-200">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:opacity-100 hover:underline transition-opacity duration-200">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
