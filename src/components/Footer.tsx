import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">S</span>
              </div>
              <span className="text-xl font-bold">SIPNATECH</span>
            </div>
            <p className="text-secondary-foreground/80 mb-4">
              Leading software training institute offering expert courses in AI, AWS, Data Science, and more.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-secondary-foreground/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-secondary-foreground/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-secondary-foreground/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-secondary-foreground/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-secondary-foreground/80 hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="text-secondary-foreground/80 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#courses" className="text-secondary-foreground/80 hover:text-primary transition-colors">Courses</a></li>
              <li><a href="#contact" className="text-secondary-foreground/80 hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Popular Courses */}
          <div>
            <h3 className="text-lg font-bold mb-4">Popular Courses</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-secondary-foreground/80 hover:text-primary transition-colors">AI & Machine Learning</a></li>
              <li><a href="#" className="text-secondary-foreground/80 hover:text-primary transition-colors">AWS Solution Architect</a></li>
              <li><a href="#" className="text-secondary-foreground/80 hover:text-primary transition-colors">Data Science</a></li>
              <li><a href="#" className="text-secondary-foreground/80 hover:text-primary transition-colors">Digital Marketing</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-secondary-foreground/80">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>Vijayawada, Andhra Pradesh, India</span>
              </li>
              <li className="flex items-center gap-2 text-secondary-foreground/80">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span>+91 XXXX XXXXXX</span>
              </li>
              <li className="flex items-center gap-2 text-secondary-foreground/80">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span>info@sipnatech.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 mt-8 pt-8 text-center text-secondary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Sipnatech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
