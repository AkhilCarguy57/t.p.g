import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const PERT_GROUP_LOGO_URL = "https://cdn.durable.co/branding/28CaZJhNkBiCPA1VlapAvz7AjOLEjnDJSo5CwD2o9jfbbdpksObkieHA7TMATLF3.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  return (
    <footer className="gradient-footer text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/" onClick={handleLinkClick} className="flex items-center transition-smooth hover:opacity-80">
              <img
                src={PERT_GROUP_LOGO_URL}
                alt="The Pert Group Logo"
                className="h-12 md:h-16"
              />
            </Link>
            <p className="text-sm text-primary-foreground/80">
              Transforming businesses through innovative AI solutions and digital excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" onClick={handleLinkClick} className="text-sm text-primary-foreground/80 hover:text-accent transition-smooth">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" onClick={handleLinkClick} className="text-sm text-primary-foreground/80 hover:text-accent transition-smooth">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" onClick={handleLinkClick} className="text-sm text-primary-foreground/80 hover:text-accent transition-smooth">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={handleLinkClick} className="text-sm text-primary-foreground/80 hover:text-accent transition-smooth">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-sm text-primary-foreground/80">AI Integration</li>
              <li className="text-sm text-primary-foreground/80">Digital Transformation</li>
              <li className="text-sm text-primary-foreground/80">Consulting Services</li>
              <li className="text-sm text-primary-foreground/80">Custom Solutions</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 mt-1 text-accent flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">Suwanee, GA</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-4 h-4 mt-1 text-accent flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">+1 (470) 780-5107</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-4 h-4 mt-1 text-accent flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">team@the-pert-group.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center">
          <p className="text-sm text-primary-foreground/60">
            © {currentYear} The Pert Group. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
