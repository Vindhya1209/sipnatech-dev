import adobeLogo from "../assets/adobe-1.png";
import appleLogo from "../assets/apple-1.png";
import autodeskLogo from "../assets/autodesk-logo-rgb-black-gray-1.png";
import csbLogo from "../assets/CSB-logo-1.png";
import ecCouncilLogo from "../assets/ec-council-logo-1.png";
import ibmLogo from "../assets/ibm-lg1-1.png";
import ic3Logo from "../assets/ic3-logo-smaller-1.png";
import intuitLogo from "../assets/intuit-logo-2203-1.png";
import itsLogo from "../assets/ITS-Logo-Wide-1.png";
import microsoftLogo from "../assets/microsoft-accrediations.webp";
import pmiLogo from "../assets/pmi_logo-1.png";
import swiftLogo from "../assets/Swift_logo_Apple-1.png";

const Accreditations = () => {
  const accreditations = [
    { name: "Microsoft", logo: microsoftLogo },
    { name: "IBM", logo: ibmLogo },
    { name: "Adobe", logo: adobeLogo},
    { name: "Apple", logo: appleLogo },
    { name: "Autodesk", logo: autodeskLogo },
    { name: "CSB", logo: csbLogo },
    { name: "EC Council", logo: ecCouncilLogo },
    
    { name: "IC3", logo: ic3Logo },
    { name: "Intuit", logo: intuitLogo },
    { name: "ITS", logo: itsLogo },
    { name: "PMI", logo: pmiLogo },
    { name: "Swift", logo: swiftLogo },
  ];

  return (
    <section className="py-8 lg:py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Sipnatech Accreditations
          </h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8 items-center justify-items-center">
          {accreditations.map((accreditation, index) => (
            <div 
              key={index}
              className="bg-card p-6 rounded-lg border hover:shadow-lg transition-all duration-300 animate-fade-in hover-scale w-full flex items-center justify-center"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img 
                src={accreditation.logo} 
                alt={`${accreditation.name} accreditation`}
                className="max-w-full h-16 object-contain hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Accreditations;
