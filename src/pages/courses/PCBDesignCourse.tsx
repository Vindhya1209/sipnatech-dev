import { useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Award, BookOpen } from "lucide-react";
import heroImage from "@/assets/course-pcb-hero.jpg";
import CourseNavigation from "@/components/CourseNavigation";
const PCBDesignCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);

  const highlights = [
    "Master PCB design from basics to advanced",
    "Learn Proteus software for schematic and layout design",
    "Understand electrical and electronics fundamentals",
    "Design analog, digital, and mixed circuits",
    "Work with various PCB types and packages",
    "Hands-on simulation and fabrication",
    "Industry-standard design practices",
    "Real-world project experience"
  ];

  const modules = [
    {
      title: "Printed Circuit Board Design",
      topics: ["History of PCBs", "Types of PCBs", "Component Packages", "SMD Components"]
    },
    {
      title: "Design & Development Flow",
      topics: ["PCB Design Process", "Product Development", "Schematic Design Flow", "WIZARDS Software Tools"]
    },
    {
      title: "Electrical & Electronics Basics",
      topics: ["Fundamentals of Electricity", "Component Characteristics", "Semiconductor Devices", "Switches and Relays"]
    },
    {
      title: "Digital Electronics",
      topics: ["Analog and Digital Signals", "Logic Gates", "Combinational Circuits", "Logic Families"]
    },
    {
      title: "Proteus Simulation",
      topics: ["Schematic Creation", "Layout Design", "Analog Circuit Design", "Digital Circuit Design"]
    },
    {
      title: "Mixed Circuit Design",
      topics: ["Mixed Signal Circuits", "Circuit Interpretation", "Design Verification", "PCB Fabrication"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>PCB Design Course | PCB Training | Sipnatech</title>
        <meta name="description" content="Master PCB design with Altium Designer and Eagle CAD. Learn schematic capture, layout, routing, and manufacturing practices." />
      </Helmet>

      <div className="min-h-screen bg-background">
         <Navbar />
        <CourseNavigation courseName="PCB Designing Course" />
        <WhatsAppButton />

        <section className="pt-24 pb-12 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                    PCB Designing Course
                  </h1>
                  <p className="text-xl text-muted-foreground mb-8">
                    Master PCB design with Proteus software - from schematic creation to layout design for analog, digital, and mixed circuits
                  </p>
                  <div className="flex flex-wrap gap-4 mb-8">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-5 h-5" />
                      <span>4 Months</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <BookOpen className="w-5 h-5" />
                      <span>Live Online Classes</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Award className="w-5 h-5" />
                      <span>Industry Certification</span>
                    </div>
                  </div>
                  <Button size="lg" onClick={() => setEnrollmentOpen(true)}>
                    Enroll Now
                  </Button>
                </div>
                <div className="relative">
                  <img 
                    src={heroImage} 
                    alt="PCB Design" 
                    className="w-full h-auto rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Course Highlights</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <span className="text-muted-foreground">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Course Curriculum</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {modules.map((module, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4">{module.title}</h3>
                    <ul className="space-y-2">
                      {module.topics.map((topic, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Master PCB Design?</h2>
            <p className="text-xl mb-8 opacity-90">Design professional PCBs for industry applications</p>
            <Button size="lg" variant="secondary" onClick={() => setEnrollmentOpen(true)}>
              Enroll Now
            </Button>
          </div>
        </section>

        <Footer />
        <EnrollmentDialog 
          open={enrollmentOpen} 
          onOpenChange={setEnrollmentOpen}
          courseName="PCB Designing Course"
        />
      </div>
    </>
  );
};

export default PCBDesignCourse;
