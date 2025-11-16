import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, Facebook, Instagram, Linkedin } from "lucide-react";
import { useState } from "react";
const PERT_GROUP_LOGO_URL = "https://cdn.durable.co/branding/28CaZJhNkBiCPA1VlapAvz7AjOLEjnDJSo5CwD2o9jfbbdpksObkieHA7TMATLF3.png";

const Navigation = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  const socialLinks = [
    { 
      name: "Facebook", 
      href: "https://www.facebook.com/profile.php?id=61576282097663#", 
      icon: Facebook,
      color: "hover:text-blue-600"
    },
    { 
      name: "Instagram", 
      href: "https://instagram.com/the.pert.group", 
      icon: Instagram,
      color: "hover:text-pink-600"
    },
    { 
      name: "LinkedIn", 
      href: "https://linkedin.com/company/the-pert-group-llc", 
      icon: Linkedin,
      color: "hover:text-blue-700"
    },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLinkClick = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass backdrop-blur-md border-b border-border/50 shadow-elegant">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center transition-smooth hover:opacity-80" onClick={handleLinkClick}>
            <img
              src={PERT_GROUP_LOGO_URL}
              alt="The Pert Group Logo"
              className="h-12 md:h-16"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={handleLinkClick}
                className={`text-sm font-medium transition-smooth relative ${
                  isActive(link.path)
                    ? "text-accent"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <span className="absolute -bottom-[21px] left-0 right-0 h-0.5 bg-accent" />
                )}
              </Link>
            ))}
            
            {/* Social Media Links */}
            <div className="flex items-center space-x-3 ml-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2 rounded-full bg-muted/50 hover:bg-muted transition-all duration-200 ${social.color} hover-lift shadow-glow-soft hover:shadow-shimmer`}
                    aria-label={`Follow us on ${social.name}`}
                  >
                    <IconComponent className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
            
            <Button asChild variant="default" size="sm" className="shadow-gold gradient-gold-shine glossy shimmer hover-lift relative overflow-hidden">
              <Link to="/contact" onClick={handleLinkClick} className="relative z-10">Get Started</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-2 animate-fade-in">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-2 text-sm font-medium transition-smooth ${
                  isActive(link.path)
                    ? "text-accent bg-accent/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
                onClick={handleLinkClick}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Mobile Social Media Links */}
            <div className="px-4 py-3 border-t border-border">
              <p className="text-xs text-muted-foreground mb-3 uppercase tracking-wide">Follow Us</p>
              <div className="flex items-center space-x-4">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3 rounded-full bg-muted/50 hover:bg-muted transition-all duration-200 ${social.color}`}
                      aria-label={`Follow us on ${social.name}`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
            
            <div className="px-4 pt-2">
              <Button asChild variant="default" size="sm" className="w-full shadow-gold gradient-gold-shine glossy shimmer hover-lift relative overflow-hidden">
                <Link to="/contact" onClick={handleLinkClick} className="relative z-10">Get Started</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
