import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import sipnatechLogo from "@/assets/sipnatech-logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="bg-white p-2 rounded-lg inline-block mb-4">
              <img 
                src={sipnatechLogo} 
                alt="Sipnatech IT Training & Consulting" 
                className="h-10 w-auto"
              />
            </div>
            <p className="text-primary-foreground/90 mb-4">
              Leading software training institute offering expert courses in AI, AWS, Data Science, and more.
            </p>
            <div className="flex gap-3">
              <a 
                href="https://www.facebook.com/sipnatech" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/20 hover:bg-white hover:text-primary rounded-full flex items-center justify-center transition-colors"
                aria-label="Visit our Facebook page"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a 
                href="https://twitter.com/sipnatech" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/20 hover:bg-white hover:text-primary rounded-full flex items-center justify-center transition-colors"
                aria-label="Visit our Twitter profile"
              >
                <Twitter className="w-4 h-4" aria-hidden="true" />
              </a>
              <a 
                href="https://www.linkedin.com/company/sipnatech" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/20 hover:bg-white hover:text-primary rounded-full flex items-center justify-center transition-colors"
                aria-label="Visit our LinkedIn page"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a 
                href="https://www.instagram.com/sipnatech" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/20 hover:bg-white hover:text-primary rounded-full flex items-center justify-center transition-colors"
                aria-label="Visit our Instagram profile"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-primary-foreground">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-primary-foreground/90 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about-us" className="text-primary-foreground/90 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/courses" className="text-primary-foreground/90 hover:text-white transition-colors">Courses</Link></li>
              <li><Link to="/contact" className="text-primary-foreground/90 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Popular Courses */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-primary-foreground">Popular Courses</h3>
            <ul className="space-y-2">
              <li><Link to="/courses/data-science" className="text-primary-foreground/90 hover:text-white transition-colors">Data Science with AI</Link></li>
              <li><Link to="/courses/prompt-engineering" className="text-primary-foreground/90 hover:text-white transition-colors">Prompt Engineering</Link></li>
              <li><Link to="/courses/chatgpt" className="text-primary-foreground/90 hover:text-white transition-colors">ChatGPT</Link></li>
              <li><Link to="/courses/data-analytics" className="text-primary-foreground/90 hover:text-white transition-colors">Master of Data Analytics</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-primary-foreground">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-primary-foreground/90">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>Vijayawada, Andhra Pradesh, India</span>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/90">
                <Phone className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                <a href="tel:+919121114555" className="hover:text-white transition-colors" aria-label="Call us at +91 9121114555">+91 9121114555</a>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/90">
                <MessageCircle className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                <a href="https://wa.me/919121114555" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Contact us on WhatsApp">WhatsApp</a>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/90">
                <Mail className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                <a href="mailto:info@sipnatech.com" className="hover:text-white transition-colors" aria-label="Email us at info@sipnatech.com">info@sipnatech.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/80">
          <p>&copy; {new Date().getFullYear()} Sipnatech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
