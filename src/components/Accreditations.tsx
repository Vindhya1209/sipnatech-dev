const Accreditations = () => {
  const accreditations = [
    { name: "Adobe", logo: "https://sipnatech.com/wp-content/uploads/2024/09/adobe-1.png" },
    { name: "Apple", logo: "https://sipnatech.com/wp-content/uploads/2024/09/apple-1.png" },
    { name: "Autodesk", logo: "https://sipnatech.com/wp-content/uploads/2024/09/autodesk-logo-rgb-black-gray-1.png" },
    { name: "CSB", logo: "https://sipnatech.com/wp-content/uploads/2024/09/CSB-logo-1.png" },
    { name: "EC Council", logo: "https://sipnatech.com/wp-content/uploads/2024/09/ec-council-logo-1.png" },
    { name: "IBM", logo: "https://sipnatech.com/wp-content/uploads/2024/09/ibm-lg1-1.png" },
    { name: "IC3", logo: "https://sipnatech.com/wp-content/uploads/2024/09/ic3-logo-smaller-1.png" },
    { name: "Intuit", logo: "https://sipnatech.com/wp-content/uploads/2024/09/intuit-logo-2203-1.png" },
    { name: "ITS", logo: "https://sipnatech.com/wp-content/uploads/2024/09/ITS-Logo-Wide-1.png" },
    { name: "Microsoft", logo: "https://sipnatech.com/wp-content/uploads/2024/09/microsoft-logo-1.png" },
    { name: "PMI", logo: "https://sipnatech.com/wp-content/uploads/2024/09/pmi_logo-1.png" },
    { name: "Swift", logo: "https://sipnatech.com/wp-content/uploads/2024/09/Swift_logo_Apple-1.png" },
  ];

  return (
    <section className="py-16 lg:py-24 bg-muted">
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
                className="max-w-full h-16 object-contain grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Accreditations;
