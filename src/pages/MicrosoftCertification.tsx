import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, BookOpen, Users, TrendingUp } from "lucide-react";
import heroImage from "@/assets/microsoft-certification-hero.jpg";

const MicrosoftCertification = () => {
  const certificationPaths = [
    {
      title: "Azure Fundamentals",
      code: "AZ-900",
      description: "Demonstrate foundational knowledge of cloud services and how those services are provided with Microsoft Azure.",
      level: "Fundamentals",
      icon: <BookOpen className="h-8 w-8" />
    },
    {
      title: "Azure Administrator",
      code: "AZ-104",
      description: "Implement, manage, and monitor an organization's Microsoft Azure environment.",
      level: "Associate",
      icon: <Users className="h-8 w-8" />
    },
    {
      title: "Azure Solutions Architect",
      code: "AZ-305",
      description: "Design and implement solutions that run on Microsoft Azure.",
      level: "Expert",
      icon: <Award className="h-8 w-8" />
    },
    {
      title: "Power Platform Fundamentals",
      code: "PL-900",
      description: "Demonstrate foundational knowledge of Power Platform components.",
      level: "Fundamentals",
      icon: <TrendingUp className="h-8 w-8" />
    },
    {
      title: "Microsoft 365 Fundamentals",
      code: "MS-900",
      description: "Demonstrate foundational knowledge on the considerations and benefits of adopting cloud services.",
      level: "Fundamentals",
      icon: <BookOpen className="h-8 w-8" />
    },
    {
      title: "Data Fundamentals",
      code: "DP-900",
      description: "Demonstrate foundational knowledge of core data concepts and how they are implemented.",
      level: "Fundamentals",
      icon: <Award className="h-8 w-8" />
    }
  ];

  const benefits = [
    {
      title: "Industry Recognition",
      description: "Microsoft certifications are globally recognized and validate your expertise in Microsoft technologies."
    },
    {
      title: "Career Advancement",
      description: "Boost your career prospects and earning potential with industry-leading certifications."
    },
    {
      title: "Hands-on Training",
      description: "Get practical, hands-on experience with real-world scenarios and Azure cloud platform."
    },
    {
      title: "Expert Instructors",
      description: "Learn from Microsoft Certified Trainers with extensive industry experience."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-secondary/80"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Microsoft Certification</h1>
          <nav className="text-sm">
            <span className="text-white/80">Home</span>
            <span className="mx-2">/</span>
            <span>Microsoft Certification</span>
          </nav>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Microsoft Certification Training Programs
            </h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
              Elevate your career with Microsoft certifications. Our comprehensive training programs prepare you for industry-recognized certifications in Azure, Microsoft 365, Power Platform, and more.
            </p>
          </div>
        </div>
      </section>

      {/* Certification Paths */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Popular Certification Paths
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose from our wide range of Microsoft certification training programs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationPaths.map((cert, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      {cert.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">
                          {cert.level}
                        </span>
                        <span className="text-xs font-mono text-muted-foreground">
                          {cert.code}
                        </span>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {cert.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {cert.description}
                  </p>
                  <Button className="w-full" variant="outline">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose Our Microsoft Training?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-secondary text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Microsoft Certified?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Join thousands of professionals who have advanced their careers with Microsoft certifications
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" className="bg-white text-secondary hover:bg-white/90">
              Enroll Now
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default MicrosoftCertification;
