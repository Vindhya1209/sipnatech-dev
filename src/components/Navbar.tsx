import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Search, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import sipnatechLogo from "@/assets/sipnatech-logo.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  return (
    <nav className="bg-background border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src={sipnatechLogo}
              alt="Sipnatech IT Training & Consulting"
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Search */}
          <div className="hidden xl:flex items-center flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Search for courses, services..." 
                className="pl-10 bg-muted border-0"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </div>

          {/* Search Bar Responsive */}
          {/* <div className="flex flex-1 mx-0 lg:max-w-md lg:mx-8">
            <form onSubmit={handleSearch} className="relative w-full hidden lg:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search for courses, services..."
                className="pl-10 bg-muted border-0"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </div> */}


          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link to="/" className="text-foreground hover:text-primary transition-colors font-medium">
              Home
            </Link>
            <Link to="/about-us" className="text-foreground hover:text-primary transition-colors font-medium">
              About Us
            </Link>
            <Link to="/courses" className="text-foreground hover:text-primary transition-colors font-medium">
              Courses
            </Link>
            <Link to="/projects" className="text-foreground hover:text-primary transition-colors font-medium">
              Projects
            </Link>
            <Link to="/workshop" className="text-foreground hover:text-primary transition-colors font-medium">
              Workshop
            </Link>
            <Link to="/services" className="text-foreground hover:text-primary transition-colors font-medium">
              Services
            </Link>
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
            {/* <Button variant="outline" size="sm" asChild>
              <Link to="/contact">Login/Register</Link>
            </Button> */}
            <Link to="/crt" className="text-foreground hover:text-primary transition-colors font-medium">
              CRT Program
            </Link>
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
          <div className="xl:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search for courses, services..."
                  className="pl-10 bg-muted border-0"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </form>
              <Link to="/" className="text-foreground hover:text-primary transition-colors py-2">
                Home
              </Link>
              <Link to="/about-us" className="text-foreground hover:text-primary transition-colors py-2">
                About Us
              </Link>
              <Link to="/courses" className="text-foreground hover:text-primary transition-colors py-2">
                Courses
              </Link>
              <Link to="/projects" className="text-foreground hover:text-primary transition-colors py-2">
                Projects
              </Link>
              <Link to="/workshop" className="text-foreground hover:text-primary transition-colors py-2">
                Workshop
              </Link>
              <Link to="/services" className="text-foreground hover:text-primary transition-colors py-2">
                Services
              </Link>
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
              {/* <Button variant="outline" className="w-full" asChild>
                <Link to="/contact">Login/Register</Link>
              </Button> */}
              <Link to="/crt" className="text-foreground hover:text-primary transition-colors font-medium">
                CRT Program
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
