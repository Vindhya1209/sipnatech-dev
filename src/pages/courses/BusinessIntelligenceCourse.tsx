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
import businessIntelligenceImg from "@/assets/businessIntelligenceImg.webp"
const BusinessIntelligenceCourse = () => {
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
    "Comprehensive BI concepts and strategies",
    "Data warehousing and ETL processes",
    "Power BI and Tableau mastery",
    "SQL for business intelligence",
    "Dashboard design best practices",
    "KPI development and tracking",
    "Real-time reporting and analytics",
    "Industry-standard BI tools"
  ];

  const modules = [
    {
      title: "Business Intelligence Fundamentals",
      topics: ["BI Concepts", "BI Architecture", "Data Strategy", "BI Lifecycle"]
    },
    {
      title: "Data Warehousing",
      topics: ["Data Warehouse Design", "Star & Snowflake Schema", "Dimensional Modeling", "Data Marts"]
    },
    {
      title: "ETL Processes",
      topics: ["Extract Transform Load", "Data Integration", "Data Quality", "ETL Tools"]
    },
    {
      title: "Power BI Advanced",
      topics: ["DAX Functions", "Data Modeling", "Power Query", "Advanced Visualizations"]
    },
    {
      title: "Dashboard Development",
      topics: ["Dashboard Design Principles", "KPI Development", "Interactive Dashboards", "Mobile BI"]
    },
    {
      title: "Advanced BI Topics",
      topics: ["Predictive BI", "Real-time Analytics", "Cloud BI", "BI Best Practices"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Best Business Intelligence Training in Vijayawada | Sipnatech</title>
        <meta name="description" content="Master Power BI, Tableau, & SQL with Vijayawada’s top BI Training Institute. Get real-time projects, expert faculty, and assured job placement support." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <CourseNavigation courseName="Business Intelligence Course" />
        {/* <WhatsAppButton /> */}


        {/* Hero / Header Section */}
        <section className="pt-12 pb-12 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left: Text Section */}
              <div className="text-center lg:text-left animate-fade-in">
                <h1 className="text-4xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Business Intelligence Course
                </h1>

                <p className="text-xl text-muted-foreground mb-8">
                  Transform raw data into strategic insights with advanced BI tools and techniques.
                  Learn how to visualize, analyze, and present data effectively using Power BI,
                  Tableau, and SQL for impactful decision-making.
                </p>

                <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-5 h-5 text-primary" />
                    <span>380+ Students</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Award className="w-5 h-5 text-primary" />
                    <span>Industry Certification</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <Button
                    size="lg"
                    className="text-lg px-8"
                    onClick={() => setEnrollmentOpen(true)}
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
                    src={businessIntelligenceImg}
                    alt="Business Intelligence Course"
                    className="w-full h-full"
                  />
                </div>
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
            <h2 className="text-3xl font-bold mb-4">Ready to Master Business Intelligence?</h2>
            <p className="text-xl mb-8 opacity-90">Become a BI expert and drive data-driven decisions</p>
            <Button size="lg" variant="secondary" onClick={() => setEnrollmentOpen(true)}>
              Enroll Now
            </Button>
          </div>
        </section>

        <EnrollmentDialog
          open={enrollmentOpen}
          onOpenChange={setEnrollmentOpen}
          courseName="Business Intelligence Course"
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

export default BusinessIntelligenceCourse;
