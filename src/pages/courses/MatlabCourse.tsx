import { useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Award, BookOpen } from "lucide-react";

const MatlabCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);

  const highlights = [
    "Complete MATLAB programming mastery",
    "Scientific and engineering computations",
    "Data visualization and plotting",
    "Signal and image processing",
    "Simulink for system modeling",
    "Machine learning with MATLAB",
    "Real-world engineering projects",
    "Industry-standard applications"
  ];

  const modules = [
    {
      title: "MATLAB Basics",
      topics: ["MATLAB Environment", "Variables & Data Types", "Arrays & Matrices", "Basic Operations"]
    },
    {
      title: "Programming in MATLAB",
      topics: ["Scripts & Functions", "Control Flow", "File I/O", "Debugging"]
    },
    {
      title: "Data Visualization",
      topics: ["2D & 3D Plotting", "Customization", "Animation", "GUI Development"]
    },
    {
      title: "Signal Processing",
      topics: ["Signal Analysis", "Filtering", "FFT", "Spectral Analysis"]
    },
    {
      title: "Simulink",
      topics: ["Block Diagrams", "System Modeling", "Simulation", "Control Systems"]
    },
    {
      title: "Advanced Applications",
      topics: ["Image Processing", "Machine Learning", "Optimization", "Parallel Computing"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>MATLAB Course | MATLAB Training | Sipnatech</title>
        <meta name="description" content="Master MATLAB for scientific computing, signal processing, Simulink, and machine learning. Build real-world engineering applications." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <WhatsAppButton />

        <section className="pt-24 pb-12 bg-gradient-to-br from-primary/10 via-background to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                MATLAB Course
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Master MATLAB for scientific computing, signal processing, and engineering applications
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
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
            <h2 className="text-3xl font-bold mb-4">Ready to Master MATLAB?</h2>
            <p className="text-xl mb-8 opacity-90">Excel in scientific computing and engineering</p>
            <Button size="lg" variant="secondary" onClick={() => setEnrollmentOpen(true)}>
              Enroll Now
            </Button>
          </div>
        </section>

        <Footer />
        <EnrollmentDialog 
          open={enrollmentOpen} 
          onOpenChange={setEnrollmentOpen}
          courseName="MATLAB Course"
          coursePrice="Contact for pricing"
        />
      </div>
    </>
  );
};

export default MatlabCourse;
