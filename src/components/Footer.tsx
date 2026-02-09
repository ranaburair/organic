import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <img src={logo} alt="Organic Fresh Logo" className="h-12 w-auto brightness-200" />
            <p className="text-background/70 text-sm leading-relaxed">
              Premium imported meat supplier in the UAE. Trusted by restaurants, hotels, and food businesses across Dubai and beyond.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { to: "/about", label: "About Us" },
                { to: "/products", label: "Our Products" },
                { to: "/quality", label: "Quality & Sourcing" },
                { to: "/why-us", label: "Why Choose Us" },
                { to: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-background/70 hover:text-background text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Products</h4>
            <ul className="space-y-2">
              {["Beef", "Lamb & Mutton", "Goat Meat", "Veal", "Frozen Meat Cuts"].map((item) => (
                <li key={item}>
                  <Link to="/products" className="text-background/70 hover:text-background text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-background/70">
                <MapPin size={18} className="shrink-0 mt-0.5" />
                <span>Dubai, United Arab Emirates</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-background/70">
                <Phone size={18} className="shrink-0" />
                <span>+971 4 XXX XXXX</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-background/70">
                <Mail size={18} className="shrink-0" />
                <span>info@organicfresh.ae</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-10 pt-6 text-center">
          <p className="text-background/50 text-sm">
            © {new Date().getFullYear()} Organic Fresh. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
