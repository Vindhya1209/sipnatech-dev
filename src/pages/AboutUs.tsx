import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import aboutHero from "@/assets/about-hero.jpg";
import aboutCompany from "@/assets/about-company.jpg";
import ceoImage from "@/assets/chairman_cropped.png";
import ChairmanDesk from "@/components/ChairmanDesk";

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
      quote:
        "Very great experience to be in this Training. The faculty has touch-based the complex topics with simple day to day example to make it PMP look simple and easy to digest. I highly recommend them and strongly stand with their contributions.",
    },
    {
      name: "Rockwell K",
      role: "Student",
      quote:
        "First-time online training was great. There was not much difference between the classroom training and online as the trainer was very clear in explaining the topics and actively interacted and ensured students understand the topic thoroughly.",
    },
    {
      name: "Sateesh KM",
      role: "Student",
      quote:
        "Mentor is good in delivering the subject in an understandable way. Only difficulties faced, more concepts covered in the same day, not able to get when to apply which concepts. If 3 or 4 data sets would be solved in five by mentor using different techniques.",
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
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              About Us
            </h1>
            <p className="text-muted-foreground">
              <Link to="/" className="text-primary hover:underline">
                Home
              </Link>{" "}
              » About Us
            </p>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <p className="text-primary font-semibold mb-4 uppercase tracking-wide">
                  SIPNATECH
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Why Choose us?
                </h2>
                <p className="text-muted-foreground mb-6">
                  Want to learn and earn PDUs or CEUs on your schedule —
                  anytime, anywhere? Or, pick up a new skill quickly like project
                  team leadership or agile? Browse our most popular online
                  courses.
                </p>
                <p className="text-foreground font-semibold mb-8">
                  Grow your knowledge and your opportunities with thought
                  leadership, training and tools.
                </p>
                <Link to="/">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 hover-scale"
                  >
                    Explore Learning
                  </Button>
                </Link>
              </div>
              <div
                className="relative animate-fade-in flex justify-center"
                style={{ animationDelay: "200ms" }}
              >
                <img
                  src={aboutHero}
                  alt="About SIPNATECH"
                  className="rounded-lg shadow-[var(--card-shadow-hover)] w-full md:w-5/6 hover-scale transition-transform duration-300"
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
                <div
                  key={index}
                  className="text-center animate-fade-in hover-scale"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">
                    {stat.value}
                  </h3>
                  <p className="text-foreground uppercase tracking-wide text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Company Info Section (adjusted layout) */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="bg-card rounded-2xl shadow-[var(--card-shadow-hover)] overflow-hidden grid md:grid-cols-2">
              {/* Image */}
              <div className="relative h-80 md:h-auto">
                <img
                  src={aboutCompany}
                  alt="About Sipnatech"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-foreground mb-4">The Company and What We Do</h2>
                <p className="text-muted-foreground mb-6">
                  Sipnatech is a globally recognized IT Training & Consulting company headquartered in Vijayawada, India, with presence across the USA, UK, Middle East, Australia, and the Netherlands. We’ve trained over 28,000 learners worldwide in cutting-edge technologies such as Data Science, AWS, DevOps, Digital Marketing, and Cybersecurity. Our mission is to empower individuals and organizations through expert-led learning experiences and career-driven skill development.
                </p>
                <h3 className="text-2xl font-semibold text-foreground mb-2">Our Mission</h3>
                <p className="text-muted-foreground mb-6">
                  To provide a global learning platform for students and professionals that enhances their skill sets through high-quality, practical, and industry-oriented training.
                </p>
                <h3 className="text-2xl font-semibold text-foreground mb-2">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be a globally admired organization known for transforming education and skill development with innovation, quality, and integrity.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Chairman’s Desk - Stacked Layout */}
{/* <section className="py-6 md:py-6 bg-gradient-to-b from-muted/50 via-background to-muted/40">
  <div className="container mx-auto px-4">
    <div className="max-w-4xl mx-auto bg-card rounded-2xl shadow-[var(--card-shadow-hover)] overflow-hidden p-8 md:p-12 animate-fade-in text-center">
      
      
      <div className="flex justify-center mb-8">
        <img
          src={ceoImage}
          alt="Mr. G. Kishore - Chairman, Sipnatech"
          className="rounded-xl shadow-lg w-64 md:w-72 hover:scale-105 transition-transform duration-500"
        />
      </div>

      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
        From the Chairman’s Desk
      </h2>
      <h3 className="text-2xl font-semibold text-primary mb-2">
        Mr. G. Kishore
      </h3>
      <p className="text-muted-foreground italic mb-6">
        Chairman – Sipnatech | Former Technical Consultant at IBM, Capgemini, and Ernst & Young
      </p>

      <p className="text-muted-foreground text-left mb-8">
        With an illustrious career spanning <strong>18+ years</strong> across global enterprises,
        Mr. Kishore has consistently bridged the gap between technology and transformation.
        His leadership journey from enterprise IT systems at <strong>IBM</strong> and <strong>Capgemini</strong> 
        to digital growth leadership at <strong>Ernst & Young</strong>, <strong>ExcelR / 360DigiTMG</strong>, 
        and now <strong>Sipnatech</strong>, reflects a rare combination of innovation, strategy, and mentorship.
      </p>

      
      <div className="text-left">
        <h4 className="font-semibold text-foreground mb-3 text-center md:text-left">
          Career Journey:
        </h4>
        <ul className="relative border-l-2 border-primary/40 ml-6 space-y-4">
          {[
            { company: "IBM India Pvt Ltd", role: "Senior Technical Support Executive", years: "2011–2012" },
            { company: "Ernst & Young", role: "Technical Support Engineer", years: "2012–2015" },
            { company: "Capgemini India", role: "Lotus Domino Administrator", years: "2009–2011" },
            { company: "Vyapthi Technologies", role: "Network Administrator", years: "2005–2009" },
            { company: "ExcelR / 360DigiTMG", role: "Business Partner", years: "2018–2021" },
            { company: "Sipnatech IT Trainings & Solutions", role: "Founder & Chairman", years: "2018–Present" },
          ].map((exp, i) => (
            <li key={i} className="ml-6 relative group">
              <div className="absolute -left-3 top-1.5 w-3 h-3 bg-primary rounded-full group-hover:scale-125 transition-transform"></div>
              <p className="text-foreground font-semibold">{exp.company}</p>
              <p className="text-sm text-muted-foreground">{exp.role} <span className="text-xs">({exp.years})</span></p>
            </li>
          ))}
        </ul>
      </div>

      <blockquote className="border-l-4 border-primary pl-4 text-muted-foreground italic mt-8 text-left">
        “True leadership lies in inspiring people to discover their full potential through
        innovation, mentorship, and integrity. At Sipnatech, we aim to shape future-ready
        professionals who redefine success in technology.”
      </blockquote>
    </div>
  </div>
</section> */}
<ChairmanDesk/>


        {/* Testimonials Section */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 animate-fade-in">
              <p className="text-primary font-semibold mb-2 uppercase tracking-wide">
                Testimonials
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                What People Say About SIPNATECH
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card
                  key={index}
                  className="shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all hover-scale animate-fade-in"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <CardContent className="p-6">
                    <p className="text-muted-foreground mb-6 italic">
                      "{testimonial.quote}"
                    </p>
                    <div className="border-t border-border pt-4">
                      <h4 className="font-bold text-foreground">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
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
