import { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Award, BookOpen, Users } from "lucide-react";
import CourseNavigation from "@/components/CourseNavigation";
import img from "@/assets/business-analytics-dashboard-with-graphs-charts_23-2149114058.avif"
const BusinessAnalysisCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);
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
    "Requirements gathering and documentation",
    "Business process modeling (BPMN)",
    "Use case and user story development",
    "Gap analysis and feasibility studies",
    "Stakeholder management techniques",
    "Agile and Waterfall methodologies",
    "Data analysis for business decisions",
    "Industry-recognized BA certification"
  ];

  const modules = [
    {
      title: "Business Analysis Fundamentals",
      topics: ["BA Role & Responsibilities", "BA Competencies", "Business Analysis Planning", "Stakeholder Analysis"]
    },
    {
      title: "Requirements Engineering",
      topics: ["Elicitation Techniques", "Requirements Documentation", "Use Cases & User Stories", "Requirements Management"]
    },
    {
      title: "Business Process Analysis",
      topics: ["Process Modeling", "BPMN Notation", "Process Improvement", "Workflow Analysis"]
    },
    {
      title: "Analysis Techniques",
      topics: ["SWOT Analysis", "Gap Analysis", "Root Cause Analysis", "Decision Analysis"]
    },
    {
      title: "Solution Assessment",
      topics: ["Feasibility Studies", "Cost-Benefit Analysis", "Risk Assessment", "Solution Evaluation"]
    },
    {
      title: "BA Tools & Methodologies",
      topics: ["Agile BA Practices", "BABOK Framework", "UML Diagrams", "BA Tools"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Business Analysis Course | BA Training | Sipnatech</title>
        <meta name="description" content="Master Business Analysis with requirements engineering, process modeling, stakeholder management, and Agile BA practices." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <CourseNavigation courseName="Business Analysis Course" />
        <WhatsAppButton />

        {/* Hero Section */}
        <section className="pt-8 pb-12 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">

              {/* Left Content */}
              <div className="text-center md:text-left space-y-6">
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                  Business Analysis Course
                </h1>
                <p className="text-xl text-muted-foreground">
                  Bridge the gap between business needs and technology solutions with expert BA skills
                </p>

                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <span>350+ Students</span>
          </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Award className="w-5 h-5 text-primary" />
                    <span>Industry Certification</span>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center md:justify-start items-center gap-4">
                  <Button
                    size="lg"
                    className="text-lg px-8"
                    onClick={() => setEnrollmentOpen(true)}
                  >
                    Enroll Now
                  </Button>

                  {/* <Button
                    size="lg"
                    variant="outline"
                    className="text-lg px-8"
                    onClick={() => setDownloadDialogOpen(true)}
                  >
                    Download Curriculum
                  </Button> */}
                </div>
              </div>

              {/* Right Image */}
              <div className="flex justify-center md:justify-end">
                <img
                  src={img}
                  alt="Business Analysis Course"
                  className="rounded-2xl shadow-lg w-full md:w-[90%] object-cover"
                />
              </div>
            </div>
          </div>
        </section>


        {/* Course Highlights */}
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

        {/* Curriculum */}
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

        {/* CTA Section */}
        <section className="py-16 ">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Become a Business Analyst?</h2>
            <p className="text-xl mb-8 opacity-90">Master the skills to drive business transformation</p>
            <Button size="lg" variant="secondary" onClick={() => setEnrollmentOpen(true)}>
              Enroll Now
            </Button>
          </div>
        </section>

        <EnrollmentDialog
          open={enrollmentOpen}
          onOpenChange={setEnrollmentOpen}
          courseName="Business Analysis Course"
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
    </>
  );
};

export default BusinessAnalysisCourse;
