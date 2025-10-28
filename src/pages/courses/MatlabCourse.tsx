import { useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Award, BookOpen } from "lucide-react";
import heroImage from "@/assets/course-matlab-hero.jpg";

const MatlabCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);

  const highlights = [
    "Complete MATLAB programming from basics to advanced",
    "Master Simulink for system modeling and simulation",
    "Data plotting and visualization techniques",
    "File handling and data import/export",
    "Write scripts, functions, and live scripts",
    "Convert MATLAB to C/C++ libraries",
    "Build standalone applications",
    "Interface MATLAB with Simulink seamlessly"
  ];

  const modules = [
    {
      title: "MATLAB Introduction",
      topics: ["Introduction to MATLAB", "Online MATLAB Registration", "MATLAB Environment", "Getting Started"]
    },
    {
      title: "MATLAB Programming Basics",
      topics: ["Basics of MATLAB Programming", "Operators & Data Types", "Workspace Data Management", "Variables & Arrays"]
    },
    {
      title: "Control Structures",
      topics: ["Conditional Statements", "Looping Concepts", "If-Else Logic", "For & While Loops"]
    },
    {
      title: "Data Visualization",
      topics: ["Data Plotting Techniques", "2D & 3D Plots", "Customization", "Graph Formatting"]
    },
    {
      title: "File Operations",
      topics: ["File Handling in MATLAB", "Data Importing", "Data Cleaning & Exporting", "Working with Files"]
    },
    {
      title: "Programming Structures",
      topics: ["Writing Scripts", "Creating Functions", "Live Scripts", "Code Organization"]
    },
    {
      title: "Advanced Features",
      topics: ["MATLAB to C/C++ Conversion", "Library Generation", "GUI Design Basics", "Generating Standalone Apps"]
    },
    {
      title: "Simulink",
      topics: ["Introduction to SIMULINK", "SIMULINK Library", "Environment Fundamentals", "Subsystem Design"]
    },
    {
      title: "System Modeling",
      topics: ["System-level Models", "Block Diagrams", "Interfacing MATLAB & Simulink", "Model Simulation"]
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
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                    Online Course on MATLAB and Simulink
                  </h1>
                  <p className="text-xl text-muted-foreground mb-8">
                    Master MATLAB programming, Simulink modeling, data visualization, and application development with hands-on projects
                  </p>
                  <div className="flex flex-wrap gap-4 mb-8">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-5 h-5" />
                      <span>5 Months</span>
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
                    alt="MATLAB Programming" 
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
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Data into Insights?</h2>
            <p className="text-xl mb-8 opacity-90">Join engineers and scientists using MATLAB for breakthrough innovations</p>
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
