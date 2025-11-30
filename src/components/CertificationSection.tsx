import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import certificationImage from "@/assets/certification-full.png";

const CertificationSection = () => {
  return (
    <section className="py-10 lg:py-16 bg-background">
      <div className="container mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
            Get Your Quality Skills Certificate
            <br />
            Through Online Exam
          </h2>

          <p className="text-muted-foreground max-w-3xl mx-auto mb-10">
            Students friendly pricing for the certificate programs helps individuals
            get their skill certificate easier than ever!
          </p>

          {/* CTA Buttons */}
          <div className="flex justify-center gap-4 flex-wrap">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground hover-scale"
              asChild
            >
              <Link to="/ibm-certification">IBM Certification</Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="bg-primary hover:bg-primary/90 text-primary-foreground hover-scale"
              asChild
            >
              <Link to="/microsoft-certification">Microsoft Certification</Link>
            </Button>
          </div>
        </div>

        {/* Image */}
        <div className="mt-16 animate-fade-in">
          <img
            src={certificationImage}
            alt="Sipnatech Certification Programs"
            className="w-full max-w-6xl mx-auto rounded-lg shadow-xl hover-scale transition-transform duration-300"
          />
        </div>

      </div>
    </section>
  );
};

export default CertificationSection;
