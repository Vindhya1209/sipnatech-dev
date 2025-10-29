import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import aboutHero from "@/assets/about-hero.jpg";
import aboutCompany from "@/assets/about-company.jpg";
import kishoreProfile from "@/assets/kishore-profile.png";

const AboutUs = () => {
  const stats = [
    { value: "28,000+", label: "Students Learning" },
    { value: "150+", label: "Active Courses" },
    { value: "$500M+", label: "Earned by Instructors" },
    { value: "97%", label: "Satisfaction Rate" },
  ];

  const testimonials = [
    {
      name: "Sangeetha S",
      role: "Student",
      quote: "Very great experience to be in this Training. The faculty has touch-based the complex topics with simple day to day example to make it PMP look simple and easy to digest. I highly recommend them and strongly stand with their contributions.",
    },
    {
      name: "Rockwell K",
      role: "Student",
      quote: "First-time online training was great. There was not much difference between the classroom training and online as the trainer was very clear in explaining the topics and actively interacted and ensured students understand the topic thoroughly.",
    },
    {
      name: "Sateesh KM",
      role: "Student",
      quote: "Mentor is good in delivering the subject in an understandable way. Only difficulties faced, more concepts covered in the same day, not able to get when to apply which concepts. If 3 or 4 data sets would be solved in five by mentor using different techniques.",
    },
  ];

  return (
    <>
      <SEO 
        title="About Us - Sipnatech | Leading IT Training & Consulting"
        description="Learn about Sipnatech's mission to provide world-class IT training and consulting. Official IBM and Microsoft certification partner with global presence and 28,000+ successful students."
        keywords="about sipnatech, IT training company, certification partner, IBM Microsoft partner, online training institute"
      />
      <div className="min-h-screen">
        <Navbar />
      
      {/* Page Header */}
      <section className="bg-muted py-16 text-center">
        <div className="container mx-auto px-4 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">About Us</h1>
          <p className="text-muted-foreground">
            <Link to="/" className="text-primary hover:underline">Home</Link> » About Us
          </p>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <p className="text-primary font-semibold mb-4 uppercase tracking-wide">SIPNATECH</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Why Choose us?</h2>
              <p className="text-muted-foreground mb-6">
                Want to learn and earn PDUs or CEUs on your schedule — anytime, anywhere? Or, pick up a new skill quickly like, project team leadership or agile? Browse our most popular online courses.
              </p>
              <p className="text-foreground font-semibold mb-8">
                Grow your knowledge and your opportunities with thought leadership, training and tools.
              </p>
              <Link to="/">
                <Button size="lg" className="bg-primary hover:bg-primary/90 hover-scale">
                  Explore Learning
                </Button>
              </Link>
            </div>
            <div className="relative animate-fade-in" style={{ animationDelay: '200ms' }}>
              <img 
                src={aboutHero} 
                alt="About SIPNATECH" 
                className="rounded-lg shadow-[var(--card-shadow-hover)] w-full hover-scale transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in hover-scale" style={{ animationDelay: `${index * 100}ms` }}>
                <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</h3>
                <p className="text-foreground uppercase tracking-wide text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Info Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="animate-fade-in">
              <img 
                src={aboutCompany} 
                alt="SIPNATECH Company" 
                className="rounded-lg shadow-[var(--card-shadow-hover)] w-full mb-8 hover-scale transition-transform duration-300"
              />
            </div>
            <div className="space-y-8 animate-fade-in" style={{ animationDelay: '200ms' }}>
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">The Company and What We Do</h2>
                <p className="text-muted-foreground">
                  With apple address in the USA and presence in the UK, Middle East, Australia, Netherlands and India, we accept set up a close all-around brand acute boundaries and extensive out to acceptance from far and wide. Our amorous and committed aggregation of experts accept auspiciously accomplished over 28,000 acceptance and professionals in circuitous domains which cover Data Science, Project Management, ServiceNow, Digital Marketing to name a few and are committed to adopting your arete levels and accelerating your careers!
                </p>
              </div>
              
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
                <p className="text-muted-foreground">
                  To present a global platform to aspiring students and professionals and supporting their stand on the international spectrum by giving seamless high-quality training. We stop at nothing in delivering the best learning practice possible and aim to provide a higher level of service and support that you can't get elsewhere.
                </p>
              </div>
              
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Our Vision</h2>
                <p className="text-muted-foreground">
                  To be globally admired as a leading organization working towards satisfying the educational needs of working professionals and students with a touch of perfection!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <p className="text-primary font-semibold mb-2 uppercase tracking-wide">Our Team</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Leadership</h2>
          </div>

          <div className="max-w-6xl mx-auto">
            <Card className="shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all animate-fade-in">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-[300px_1fr] gap-8">
                  {/* Profile Image and Basic Info */}
                  <div className="text-center md:text-left">
                    <img 
                      src={kishoreProfile} 
                      alt="G. Kishore - Digital Marketing Manager" 
                      className="rounded-lg w-full shadow-lg mb-4"
                    />
                    <h3 className="text-2xl font-bold text-foreground mb-1">G. Kishore</h3>
                    <p className="text-primary font-semibold mb-4">Digital Marketing Manager</p>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>📞 +91 9849578475</p>
                      <p>📍 Vijayawada, AP</p>
                      <p className="mt-3 text-xs">Languages: Telugu, English, Hindi, Tamil & Malayalam</p>
                    </div>
                  </div>

                  {/* Tabs Content */}
                  <div>
                    <Tabs defaultValue="experience" className="w-full">
                      <TabsList className="grid w-full grid-cols-3 mb-6 h-auto p-1 bg-muted/50">
                        <TabsTrigger 
                          value="experience" 
                          className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-semibold py-3 hover:bg-primary/10 transition-all"
                        >
                          Experience
                        </TabsTrigger>
                        <TabsTrigger 
                          value="qualifications"
                          className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-semibold py-3 hover:bg-primary/10 transition-all"
                        >
                          Qualifications
                        </TabsTrigger>
                        <TabsTrigger 
                          value="projects"
                          className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-semibold py-3 hover:bg-primary/10 transition-all"
                        >
                          Projects
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="experience" className="space-y-4">
                        <div>
                          <h4 className="text-xl font-bold text-foreground mb-3">Professional Summary</h4>
                          <p className="text-muted-foreground mb-6">
                            Results-driven Digital Marketing Manager with 5+ years of experience crafting ROI-focused strategies across SEO, PPC, social media, and content marketing. Proven track record of boosting brand visibility, lead generation, and revenue growth for diverse industries.
                          </p>
                        </div>

                        <div>
                          <h4 className="text-lg font-semibold text-foreground mb-3">SIPNATECH IT Trainings and Solutions</h4>
                          <p className="text-sm text-primary mb-3">Digital Marketing Manager | Since 2018</p>
                          <p className="text-muted-foreground mb-4 text-sm">
                            Leading digital marketing initiatives for SIPNATECH (OPC) Pvt. Ltd., specializing in IT Training and Consulting with core expertise in AWS DevOps, Data Science, Digital Marketing, and Cybersecurity.
                          </p>
                        </div>

                        <div>
                          <h5 className="font-semibold text-foreground mb-2">Core Responsibilities:</h5>
                          <ul className="text-sm text-muted-foreground space-y-1.5 ml-4">
                            <li>• Managed digital marketing strategies to enhance brand visibility and lead generation</li>
                            <li>• Led graphic design and content teams for high-quality deliverables</li>
                            <li>• Developed and executed ad campaigns across Facebook, Instagram, Google, and YouTube</li>
                            <li>• Optimized email marketing, WhatsApp, SMS, and voice call campaigns</li>
                            <li>• Provided strategic guidance on website development and mobile applications</li>
                            <li>• Analyzed marketing data to refine targeting strategies and improve ROI</li>
                            <li>• Managed CRM tools to track customer journeys and improve coordination</li>
                          </ul>
                        </div>
                      </TabsContent>

                      <TabsContent value="qualifications" className="space-y-4">
                        <div>
                          <h4 className="text-xl font-bold text-foreground mb-3">Education</h4>
                          <div className="bg-muted p-4 rounded-lg mb-6">
                            <p className="font-semibold text-foreground">Master of Computer Science</p>
                            <p className="text-sm text-muted-foreground">JRNRVU - Rajasthan, India</p>
                            <p className="text-sm text-primary">2002 - 2004</p>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-lg font-semibold text-foreground mb-3">Core Skills & Expertise</h4>
                          <div className="grid grid-cols-2 gap-2">
                            {[
                              "Social Media Marketing",
                              "Search Engine Optimization",
                              "Google Ads",
                              "YouTube Ads",
                              "Website Management",
                              "WordPress",
                              "Canva",
                              "Online Reputation Management",
                              "Content Marketing",
                              "Email Marketing",
                              "Bulk WhatsApp Marketing",
                              "SMS & Voice Calls Marketing",
                              "Influencer Marketing",
                              "Forum (Quora) Marketing"
                            ].map((skill, index) => (
                              <div key={index} className="bg-muted px-3 py-2 rounded text-sm text-foreground">
                                {skill}
                              </div>
                            ))}
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="projects" className="space-y-4">
                        <h4 className="text-xl font-bold text-foreground mb-4">Key Projects Handled</h4>
                        
                        <div className="space-y-4">
                          <Card className="bg-muted border-none">
                            <CardContent className="p-4">
                              <h5 className="font-semibold text-foreground mb-2">Meditech Multi Speciality Hospitals</h5>
                              <p className="text-sm text-muted-foreground">
                                Managing end-to-end social media marketing campaigns, running targeted Meta Ads, and optimizing Google Business Profile to enhance online visibility and customer engagement.
                              </p>
                            </CardContent>
                          </Card>

                          <Card className="bg-muted border-none">
                            <CardContent className="p-4">
                              <h5 className="font-semibold text-foreground mb-2">AimNxt - EdTech</h5>
                              <p className="text-sm text-muted-foreground">
                                Driving social media marketing initiatives, executing high-performing Meta ad campaigns, and overseeing Google Business Profile management to strengthen brand presence and drive growth.
                              </p>
                            </CardContent>
                          </Card>

                          <Card className="bg-muted border-none">
                            <CardContent className="p-4">
                              <h5 className="font-semibold text-foreground mb-2">Vasundhara Hospitals</h5>
                              <p className="text-sm text-muted-foreground">
                                Managing and optimizing social media platforms to boost brand engagement and online presence.
                              </p>
                            </CardContent>
                          </Card>

                          <Card className="bg-muted border-none">
                            <CardContent className="p-4">
                              <h5 className="font-semibold text-foreground mb-2">Palamuru Neuro Centre</h5>
                              <p className="text-sm text-muted-foreground">
                                Overseeing social media platforms to drive audience growth, engagement, and brand visibility.
                              </p>
                            </CardContent>
                          </Card>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <p className="text-primary font-semibold mb-2 uppercase tracking-wide">Testimonials</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">What People Say About SIPNATECH</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all hover-scale animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-6 italic">"{testimonial.quote}"</p>
                  <div className="border-t border-border pt-4">
                    <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
    </>
  );
};

export default AboutUs;
