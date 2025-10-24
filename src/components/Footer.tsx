import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-xl">P</span>
              </div>
              <span className="font-semibold text-lg">The Pert Group</span>
            </div>
            <p className="text-sm text-primary-foreground/80">
              Transforming businesses through innovative AI solutions and digital excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-primary-foreground/80 hover:text-accent transition-smooth">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-primary-foreground/80 hover:text-accent transition-smooth">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm text-primary-foreground/80 hover:text-accent transition-smooth">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-primary-foreground/80 hover:text-accent transition-smooth">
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
                <span className="text-sm text-primary-foreground/80">Suwannee, GA</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-4 h-4 mt-1 text-accent flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">(555) 123-4567</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-4 h-4 mt-1 text-accent flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">info@thepertgroup.com</span>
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
