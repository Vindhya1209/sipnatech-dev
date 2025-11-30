import { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Clock, Users, Award, BookOpen, TrendingUp } from "lucide-react";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import CourseNavigation from "@/components/CourseNavigation";
import sixSigmaGreenImg from "@/assets/sixsigma-green.webp"
const SixSigmaGreenBeltCourse = () => {
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);
  
    
    // ✅ Handle automatic download after popup closes
    useEffect(() => {
      if (!downloadDialogOpen && shouldDownloadAfterClose) {
        const link = document.createElement("a");
        //link.href = "/courses/datascience/datascience-curriculum.pdf";
        link.href = "/datascience-curriculum.pdf"; // ✅ Path from public folder
        link.download = "DataScience-Curriculum.pdf";
        link.click();
        setShouldDownloadAfterClose(false);
      }
    }, [downloadDialogOpen, shouldDownloadAfterClose]);

  const highlights = [
    "DMAIC Methodology (Define, Measure, Analyze, Improve, Control)",
    "Minitab Statistical Tool Training",
    "Certified by International Association for Six Sigma Certification (IASSC)",
    "Real-world classroom projects and practical exposure",
    "Industry expert trainers with proven track record",
    "Hard copies of training materials provided",
    "Mock exams for better preparation",
    "PDUs to claim PMI credentials"
  ];

  const curriculum = [
    {
      title: "Introduction to Lean Six Sigma",
      topics: [
        "History and Evolution of Six Sigma",
        "Lean Principles and Waste Reduction",
        "Six Sigma Roles and Responsibilities",
        "DMAIC vs DMADV Methodologies",
        "Introduction to Minitab"
      ]
    },
    {
      title: "Define Phase",
      topics: [
        "Project Charter Development",
        "Voice of Customer (VOC)",
        "SIPOC Diagrams",
        "Process Mapping",
        "Stakeholder Analysis"
      ]
    },
    {
      title: "Measure Phase",
      topics: [
        "Data Collection Plans",
        "Measurement System Analysis (MSA)",
        "Process Capability Analysis",
        "Statistical Sampling",
        "Baseline Performance Metrics"
      ]
    },
    {
      title: "Analyze Phase",
      topics: [
        "Root Cause Analysis",
        "Hypothesis Testing",
        "Correlation and Regression Analysis",
        "FMEA (Failure Mode and Effects Analysis)",
        "Value Stream Mapping"
      ]
    },
    {
      title: "Improve Phase",
      topics: [
        "Design of Experiments (DOE)",
        "Solution Selection Matrix",
        "Pilot Programs",
        "Implementation Planning",
        "Risk Assessment and Mitigation"
      ]
    },
    {
      title: "Control Phase",
      topics: [
        "Control Charts and SPC",
        "Process Documentation",
        "Sustaining Improvements",
        "Lessons Learned",
        "Project Closure and Handoff"
      ]
    },
    {
      title: "Minitab Training",
      topics: [
        "Minitab Interface and Navigation",
        "Data Analysis and Visualization",
        "Statistical Tests in Minitab",
        "Creating Control Charts",
        "Process Capability Studies"
      ]
    }
  ];

  const careerPaths = [
    "Quality Manager",
    "Process Excellence Manager",
    "Lean Six Sigma Consultant",
    "Operations Manager",
    "Business Analyst",
    "Manufacturing Engineer"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Lean Six Sigma Green Belt Training in Vijayawada | Sipnatech</title>
        <meta name="description" content="Master Lean Six Sigma Green Belt certification with DMAIC methodology and Minitab training. Industry-expert trainers, practical projects, and IASSC certification." />
      </Helmet>

      <Navbar />
     <CourseNavigation courseName="  Lean Six Sigma Green Belt  " />
      <main className="flex-1">
        {/* Hero Section */}
        {/* Hero / Header Section */}
<section className="relative py-4 lg:py-8 bg-muted rounded-2xl shadow-sm mb-16">
  <div className="container mx-auto px-4">
    <div className="grid lg:grid-cols-2 gap-12 items-center">

      {/* Left: Text Section */}
      <div className="text-center lg:text-left animate-fade-in">
        <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
          <Award className="h-8 w-8 text-primary" />
          <span className="text-sm font-semibold text-primary uppercase tracking-wide">
            Quality Excellence
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          Lean Six Sigma Green Belt 
        </h1>

        <p className="text-xl text-muted-foreground mb-6">
          Master the DMAIC methodology and Minitab statistical tools to drive process improvements
          and reduce variation in your organization. Learn how to identify inefficiencies, analyze
          root causes, and implement sustainable quality improvements.
        </p>

        <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-8">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <span>88+ Students Enrolled</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            <span>IASSC Certification</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
          <Button
            size="lg"
            className="text-lg px-8"
            onClick={() => setIsEnrollmentOpen(true)}
          >
            Enroll Now
          </Button>

          {/* <Button
            size="lg"
            className="text-lg px-8"
            onClick={() => setDownloadDialogOpen(true)}
          >
            Download Curriculum
          </Button> */}
        </div>
      </div>

      {/* Right: Image Section */}
      <div className="relative">
        <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
          <img
            src={sixSigmaGreenImg}
            alt="Lean Six Sigma Green Belt Certification Course"
            className="w-full h-full "
          />
        </div>
      </div>

    </div>
  </div>
</section>


        {/* Overview Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-6">What is Lean Six Sigma Green Belt?</h2>
              <div className="prose max-w-none text-muted-foreground space-y-4">
                <p>
                  Sipnatech offers comprehensive Certified Lean Six Sigma Green Belt Certification and Training for both individuals and corporate employees. Our professionals, considered among the best Six Sigma trainers in the industry, deliver world-class Lean Six Sigma certification training to all aspirants. Training is conducted using Minitab, with practical exposure assured through real-world classroom projects.
                </p>
                <p>
                  Lean Six Sigma incorporates the concepts of Lean (reduce waste) and Six Sigma (reduce variation). These methodologies complement each other and produce a synergistic impact in achieving profound results. The results are so outstanding that they increase both the bottom-line (profits) and the top-line (increase in business).
                </p>
                <p>
                  Organizations that have implemented Lean Six Sigma methodology have achieved exponential profit increases by maintaining the lowest operating costs while delivering the highest quality. The training follows the DMAIC (Define, Measure, Analyze, Improve, Control) methodology and is driven by Minitab, the statistical tool used by more than four-fifths of Fortune 100 companies.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights Section */}
        <section className="py-16 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">Course Highlights</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Curriculum Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <BookOpen className="h-8 w-8 text-primary" />
                Curriculum Overview
              </h2>
              <div className="grid gap-6">
                {curriculum.map((module, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle>{module.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {module.topics.map((topic, topicIndex) => (
                          <li key={topicIndex} className="flex items-start gap-2">
                            <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Career Paths Section */}
        <section className="py-16 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-primary" />
                Career Opportunities
              </h2>
              <p className="text-muted-foreground mb-6">
                Lean Six Sigma Green Belt certification opens doors to various quality and process excellence roles:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {careerPaths.map((career, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <Award className="h-6 w-6 text-primary" />
                        <span className="font-semibold">{career}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <Card className="max-w-4xl mx-auto bg-muted">
              <CardHeader>
                <CardTitle className="text-3xl">Ready to Start Your Six Sigma Journey?</CardTitle>
                <CardDescription className="text-primary-foreground/80 text-lg">
                  Join our Lean Six Sigma Green Belt program and become a certified quality professional
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  size="lg" 
                  variant="secondary"
                  onClick={() => setIsEnrollmentOpen(true)}
                >
                  Enroll Now 
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <EnrollmentDialog 
        open={isEnrollmentOpen} 
        onOpenChange={setIsEnrollmentOpen}
        courseName="Lean Six Sigma Green Belt"
      />
       <EnrollmentDialog
        open={downloadDialogOpen}
        onOpenChange={setDownloadDialogOpen}
        courseName="Certified Data Science"
        isDownloadMode={true} // ✅ this enables automatic PDF download
        onDownloadSuccess={() => setShouldDownloadAfterClose(true)} // ✅ trigger download flag
      />
    {/* <Footer /> */}
    </div>
  );
};

export default SixSigmaGreenBeltCourse;
