import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import gaianLogo from "@/assets/workshop-gaian.png";
import talentLogo from "@/assets/workshop-talent.png";
import mietLogo from "@/assets/workshop-miet.png";
import prabhasLogo from "@/assets/workshop-prabhas.png";
import { Link } from "react-router-dom";
const Workshop = () => {
  const partners = [
    {
      name: "Gaian Solutions",
      logo: gaianLogo,
      description: "Leading technology solutions partner"
    },
    {
      name: "Talent Corner",
      logo: talentLogo,
      description: "Professional talent development"
    },
    {
      name: "MIET - Mandava Institute of Engineering & Technology",
      logo: mietLogo,
      description: "Premier engineering education institute"
    },
    {
      name: "Prabhas College of Science",
      logo: prabhasLogo,
      description: "Excellence in science education since 2002"
    }
  ];

  return (
    <>
      <SEO 
        title="Workshop Partners - Sipnatech"
        description="Our workshop and training partners including leading educational institutions and technology companies"
        keywords="workshop partners, training partners, educational institutions, technology partners"
      />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-secondary via-secondary/95 to-secondary/90 text-secondary-foreground py-16 lg:py-24">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center animate-fade-in">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                  Workshop Partners
                </h1>
                <p className="text-xl text-secondary-foreground/90 mb-8">
                  Collaborating with leading institutions and organizations to deliver exceptional training experiences
                </p>
              </div>
            </div>
          </section>

          {/* Partners Grid */}
          <section className="py-16 lg:py-24 bg-background">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
                {partners.map((partner, index) => (
                  <div 
                    key={index}
                    className="bg-card border border-border rounded-lg p-8 hover:shadow-xl transition-all duration-300 animate-fade-in flex flex-col items-center text-center group"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className="w-full h-48 flex items-center justify-center mb-6 bg-white rounded-lg p-6">
                      <img 
                        src={partner.logo} 
                        alt={partner.name}
                        className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">
                      {partner.name}
                    </h3>
                    <p className="text-muted-foreground">
                      {partner.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-16 bg-muted">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Interested in Partnering with Us?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join our network of esteemed partners and collaborate to provide world-class training and workshops
              </p>
              {/* <a 
                href="/contact" 
                className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Get in Touch
              </a> */}
              <Link to="/contact" className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
              Get in Touch
            </Link>
            </div>
          </section>
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
};

export default Workshop;
