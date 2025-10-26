import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import certificationImage from "@/assets/certification-section.png";

const CertificationSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold mb-4 uppercase tracking-wide">
            Affordable Certification
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Get Your Quality Skills Certificate<br />Through Online Exam
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto mb-8">
            Students friendly pricing for the certificate programs helps individuals to get their skill
            certificate easier than ever!
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
            <Link to="/courses">Get Started Now</Link>
          </Button>
        </div>
        
        <div className="mt-16">
          <img 
            src={certificationImage} 
            alt="Sipnatech Certification Programs - Internship Certificate and Microsoft Certified Educator"
            className="w-full max-w-6xl mx-auto rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default CertificationSection;
