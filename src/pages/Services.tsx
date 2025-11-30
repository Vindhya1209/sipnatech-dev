import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Code, Globe, Smartphone, ShoppingCart, Palette } from "lucide-react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
const Services = () => {
  const services = [
    {
      icon: Palette,
      title: "UI/UX Design and Development",
      description: "Web applications are business tactics and policies executed on the Web through the use of User, Business and Data services.",
      details: "Business and Data services. Many companies in the world today demand to do business with each other over protected and private networks. The Web application model, like many software development models, is built upon 3 tiers: User Services, Business Services, and Data Services. This model separates an application into a network of consumers and suppliers of services."
    },
    {
      icon: Globe,
      title: "Web Application Development",
      description: "Comprehensive web application development using modern technologies and frameworks.",
      details: "The web has developed from a static medium into a standard user interface technology for a developing class of interactive information ways. Up to date information and effective user interfaces are the main requirements of each web application.",
      technologies: [
        {
          name: "PHP",
          description: "PHP is an open-source, cross-platform, object-based scripting language for compelling Web applications. The open source combination of Linux, Apache, MySQL, and PHP (LAMP) is gaining interest as a low-cost platform for Web applications."
        },
        {
          name: "JAVA",
          description: "In the Java 2 platform, web components implement the dynamic extension capabilities for a web server. Servlets are Java programming language classes that dynamically process requests and assemble responses."
        },
        {
          name: "ASP.NET",
          description: "ASP.NET is a programming framework utilized to create enterprise-class Web Applications. These administrations are accessible on a global basis leading to efficient data management."
        }
      ]
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Design and develop powerful mobile applications for multiple platforms.",
      details: "Build native and cross-platform mobile applications with cutting-edge technologies.",
      platforms: [
        {
          name: "iOS Apps",
          description: "Develop high-performance iOS applications using Swift and modern development frameworks for iPhone and iPad devices."
        },
        {
          name: "Android",
          description: "Android allows developers to write managed code on Java-based language. The excellent built-in characteristics of the Android SDK provides tremendous flexibility and opportunity to develop diverse smart mobile applications."
        },
        {
          name: "Symbian",
          description: "Symbian OS is an open source operating system for mobile phones fundamentally used on Nokia advanced or data-enabled smartphones."
        }
      ]
    },
    {
      icon: ShoppingCart,
      title: "eCommerce Solutions",
      description: "Complete eCommerce design and development solutions for your online business.",
      details: "Build powerful online stores with secure payment gateways, inventory management, and seamless shopping experiences. Our eCommerce solutions are built on 3 tiers: User Services, Business Services, and Data Services.",
      platforms: [
        {
          name: "Custom eCommerce",
          description: "Tailored eCommerce solutions built specifically for your business needs with scalable architecture and advanced features."
        },
        {
          name: "Big Commerce",
          description: "Leverage enterprise-grade eCommerce platform with advanced features for growing businesses. Includes inventory management, payment processing, and marketing tools."
        }
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Our Services | Web & Mobile Development - Sipnatech</title>
        <meta name="description" content="Expert software development services including UI/UX design, web applications, mobile apps, and eCommerce solutions. Transform your business with cutting-edge technology." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Navbar />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-muted py-16 animate-fade-in">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-scale-in">
                  Our Services
                </h1>
                <p className="text-lg text-muted-foreground animate-fade-in" style={{ animationDelay: "0.1s" }}>
                  Transform your business with our comprehensive software development services. 
                  From web applications to mobile apps, we deliver cutting-edge solutions.
                </p>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="space-y-16">
                {services.map((service, index) => {
                  const IconComponent = service.icon;
                  return (
                    <div 
                      key={index} 
                      className="max-w-6xl mx-auto animate-fade-in hover-scale"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <Card className="overflow-hidden  transition-all duration-300 hover:shadow-2xl border-2 hover:border-primary/20"
                      >
                        <CardHeader className="bg-muted">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 transition-all duration-300 hover:scale-110 hover:bg-primary/20">
                              <IconComponent className="w-6 h-6 text-primary transition-transform duration-300 hover:rotate-12" />
                            </div>
                            <div>
                              <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                              <CardDescription className="text-base">
                                {service.description}
                              </CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="pt-6">
                          <p className="text-muted-foreground mb-6">
                            {service.details}
                          </p>

                          {/* Technologies */}
                          {service.technologies && (
                            <div className="grid md:grid-cols-3 gap-6 animate-fade-in"
                            >
                              {service.technologies.map((tech, techIndex) => (
                                <Card 
                                  key={techIndex} 
                                  className="border-2 transition-all duration-300 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1"
                                >
                                  <CardHeader>
                                    <CardTitle className="text-lg">{tech.name}</CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    <p className="text-sm text-muted-foreground">
                                      {tech.description}
                                    </p>
                                  </CardContent>
                                </Card>
                              ))}
                            </div>
                          )}

                          {/* Platforms */}
                          {service.platforms && (
                            <div className="grid md:grid-cols-2 gap-6 animate-fade-in"
                            >
                              {service.platforms.map((platform, platformIndex) => (
                                <Card 
                                  key={platformIndex} 
                                  className="border-2 transition-all duration-300 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1"
                                >
                                  <CardHeader>
                                    <CardTitle className="text-lg">{platform.name}</CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    <p className="text-sm text-muted-foreground">
                                      {platform.description}
                                    </p>
                                  </CardContent>
                                </Card>
                              ))}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-muted py-16 animate-fade-in">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl font-bold mb-4 animate-scale-in">Ready to Start Your Project?</h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.1s" }}>
                Let's discuss how our services can help transform your business and achieve your goals.
              </p>
              {/* <a 
                href="/contact" 
                className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 h-11 px-8 animate-fade-in shadow-lg hover:shadow-xl"
                style={{ animationDelay: "0.2s" }}
              >
                Contact Us
              </a> */}
              <Link to="/contact" className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 h-11 px-8 animate-fade-in shadow-lg hover:shadow-xl">
                Contact Us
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

export default Services;
