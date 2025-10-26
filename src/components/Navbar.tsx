import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Search, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-background border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">S</span>
            </div>
            <span className="text-2xl font-bold text-secondary">SIPNATECH</span>
          </div>

          {/* Desktop Search */}
          <div className="hidden lg:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Search for anything" 
                className="pl-10 bg-muted border-0"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link to="/" className="text-foreground hover:text-primary transition-colors font-medium">
              Home
            </Link>
            <Link to="/about-us" className="text-foreground hover:text-primary transition-colors font-medium">
              About Us
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-foreground hover:text-primary transition-colors font-medium outline-none">
                Courses
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link to="/courses" className="cursor-pointer font-semibold">
                    View All Courses
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/courses/ai-ml" className="cursor-pointer">
                    AI & ML
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/courses/aws" className="cursor-pointer">
                    AWS Solution Architect
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/courses/data-science" className="cursor-pointer">
                    Certified Data Science with AI
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/courses/digital-marketing" className="cursor-pointer">
                    Digital Marketing With AI Tools
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-foreground hover:text-primary transition-colors font-medium outline-none">
                Certifications
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link to="/ibm-certification" className="cursor-pointer">
                    IBM Certification
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/microsoft-certification" className="cursor-pointer">
                    Microsoft Certification
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Link to="/contact" className="text-foreground hover:text-primary transition-colors font-medium">
              Contact
            </Link>
            <Button variant="outline" size="sm" asChild>
              <Link to="/contact">Login/Register</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input 
                  placeholder="Search for anything" 
                  className="pl-10 bg-muted border-0"
                />
              </div>
              <Link to="/" className="text-foreground hover:text-primary transition-colors py-2">
                Home
              </Link>
              <Link to="/about-us" className="text-foreground hover:text-primary transition-colors py-2">
                About Us
              </Link>
              <div className="py-2">
                <div className="text-foreground font-medium mb-2">Courses</div>
                <div className="pl-4 flex flex-col gap-2">
                  <Link to="/courses" className="text-foreground hover:text-primary transition-colors font-semibold">
                    View All Courses
                  </Link>
                  <Link to="/courses/ai-ml" className="text-foreground hover:text-primary transition-colors">
                    AI & ML
                  </Link>
                  <Link to="/courses/aws" className="text-foreground hover:text-primary transition-colors">
                    AWS Solution Architect
                  </Link>
                  <Link to="/courses/data-science" className="text-foreground hover:text-primary transition-colors">
                    Certified Data Science with AI
                  </Link>
                  <Link to="/courses/digital-marketing" className="text-foreground hover:text-primary transition-colors">
                    Digital Marketing With AI Tools
                  </Link>
                </div>
              </div>
              <div className="py-2">
                <div className="text-foreground font-medium mb-2">Certifications</div>
                <div className="pl-4 flex flex-col gap-2">
                  <Link to="/ibm-certification" className="text-foreground hover:text-primary transition-colors">
                    IBM Certification
                  </Link>
                  <Link to="/microsoft-certification" className="text-foreground hover:text-primary transition-colors">
                    Microsoft Certification
                  </Link>
                </div>
              </div>
              <Link to="/contact" className="text-foreground hover:text-primary transition-colors py-2">
                Contact
              </Link>
              <Button variant="outline" className="w-full" asChild>
                <Link to="/contact">Login/Register</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
