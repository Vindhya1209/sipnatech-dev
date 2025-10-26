import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import aboutHero from "@/assets/about-hero.jpg";
import aboutCompany from "@/assets/about-company.jpg";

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
