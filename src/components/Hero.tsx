import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroBanner from "@/assets/hero-banner.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBanner})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground mb-6 leading-tight">
            Sipnatech is now official Certificate partner with{" "}
            <span className="text-primary">IBM, Microsoft</span>
          </h1>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover-scale" asChild>
            <Link to="/courses">View All Courses</Link>
          </Button>
        </div>
      </div>

      {/* Decorative Shapes */}
      <div className="absolute top-10 right-10 w-20 h-20 border-4 border-primary/30 rounded-full animate-pulse hidden lg:block"></div>
      <div className="absolute bottom-20 right-40 w-16 h-16 border-4 border-primary/20 rounded-full hidden lg:block"></div>
    </section>
  );
};

export default Hero;
