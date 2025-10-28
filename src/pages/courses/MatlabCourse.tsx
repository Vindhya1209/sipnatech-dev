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
    "Master MATLAB R2024 with advanced programming techniques",
    "Build AI/ML models with Deep Learning Toolbox",
    "Advanced signal processing and computer vision",
    "Simulink for robotics and control systems",
    "Financial modeling and quantitative analysis",
    "High-performance computing and GPU acceleration",
    "Real-time data acquisition and analysis",
    "Industry projects: Aerospace, automotive, finance, healthcare"
  ];

  const modules = [
    {
      title: "MATLAB Fundamentals",
      topics: ["MATLAB R2024 Interface", "Matrix Operations", "Vectorization", "Live Scripts & Functions"]
    },
    {
      title: "Advanced Programming",
      topics: ["Object-Oriented Programming", "Error Handling", "Code Optimization", "Unit Testing"]
    },
    {
      title: "Data Analysis & Visualization",
      topics: ["Big Data Analytics", "Interactive Plots", "Dashboard Creation", "Animation & Videos"]
    },
    {
      title: "Signal & Image Processing",
      topics: ["DSP Toolbox", "Wavelet Analysis", "Computer Vision", "Medical Imaging"]
    },
    {
      title: "Simulink & Control",
      topics: ["Model-Based Design", "State Flow", "PID Controllers", "Robotics & Drones"]
    },
    {
      title: "Machine Learning & AI",
      topics: ["Deep Learning Toolbox", "CNN & RNN", "Transfer Learning", "AutoML"]
    },
    {
      title: "Scientific Computing",
      topics: ["Numerical Methods", "Differential Equations", "Optimization", "GPU Computing"]
    },
    {
      title: "Industry Applications",
      topics: ["Financial Modeling", "Aerospace Simulations", "Automotive Testing", "Research Projects"]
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

        <section className="relative pt-24 pb-12 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={heroImage} 
              alt="MATLAB Programming" 
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-background/80 to-background/90" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                MATLAB Programming & Scientific Computing
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Master the world's leading technical computing software - from AI/ML to signal processing, Simulink, and advanced analytics
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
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
