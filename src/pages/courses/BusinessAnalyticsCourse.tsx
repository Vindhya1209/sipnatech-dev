import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, Users, Award, BookOpen } from "lucide-react";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { Helmet } from "react-helmet";
import businessAnalyticsImg from "@/assets/business-analytics.jpg"

const BusinessAnalyticsCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);


  // ✅ Handle automatic download after popup closes
  useEffect(() => {
    if (!downloadDialogOpen && shouldDownloadAfterClose) {
      const link = document.createElement("a");
      //link.href = "/courses/datascience/datascience-curriculum.pdf";
      link.href = "/Bussiness-Analytics_PowerBI_Tableau-1.pdf"; // ✅ Path from public folder
      link.download = "Bussiness-Analytics_PowerBI_Tableau-1.pdf";
      link.click();
      setShouldDownloadAfterClose(false);
    }
  }, [downloadDialogOpen, shouldDownloadAfterClose]);

  const courseHighlights = [
    "Business intelligence fundamentals",
    "Data-driven decision making",
    "Statistical analysis for business",
    "Predictive analytics techniques",
    "Dashboard design and reporting",
    "Industry-relevant case studies"
  ];

  const modules = [
    {
      title: "Business Analytics Fundamentals",
      topics: ["Introduction to BA", "Business Metrics", "Data Collection", "Analytics Lifecycle"]
    },
    {
      title: "Statistical Analysis",
      topics: ["Descriptive Statistics", "Inferential Statistics", "Hypothesis Testing", "Regression Analysis"]
    },
    {
      title: "Data Visualization",
      topics: ["Chart Types", "Dashboard Design", "Storytelling with Data", "Best Practices"]
    },
    {
      title: "Predictive Analytics",
      topics: ["Forecasting Methods", "Trend Analysis", "Predictive Modeling", "Risk Analysis"]
    },
    {
      title: "Business Tools",
      topics: ["Excel for Analytics", "SQL Basics", "Power BI", "Tableau"]
    },
    {
      title: "Real-world Applications",
      topics: ["Marketing Analytics", "Financial Analytics", "Operations Analytics", "Customer Analytics"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Business Analytics Training Vijayawada | Job-Ready Certification</title>
        <meta name="description" content="Launch your career as a Business Analyst! Join our job-oriented course in Vijayawada. Real-time projects, expert faculty, and assured job assistance." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Navbar />
        <CourseNavigation courseName="Business Analytics" />

        <main className="flex-1">
          {/* Hero Section */}
          {/* Hero / Header Section */}
          <section className="relative py-8 lg:py-16 bg-muted rounded-2xl shadow-sm mb-16">
            <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left: Text Section */}
                <div className="text-center lg:text-left animate-fade-in">
                  <h1 className="text-4xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                    Business Analytics Course
                  </h1>

                  <p className="text-xl text-muted-foreground mb-6">
                    Transform data into actionable business insights with modern analytics tools
                    and techniques. Learn data visualization, predictive analytics, and
                    business intelligence to make data-driven decisions that create impact.
                  </p>

                  <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      <span>320+ Students</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-primary" />
                      <span>Certification Included</span>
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

                    <Button
                      size="lg"
                      className="text-lg px-8"
                      onClick={() => setDownloadDialogOpen(true)}
                    >
                      Download Curriculum
                    </Button>
                  </div>
                </div>

                {/* Right: Image Section */}
                <div className="relative">
                  <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                    <img
                      src={businessAnalyticsImg}
                      alt="Business Analytics Course"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>


          {/* Course Highlights */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-8">Course Highlights</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {courseHighlights.map((highlight, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Curriculum */}
          <section className="py-16 bg-muted/50">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
                  <BookOpen className="h-8 w-8 text-primary" />
                  Course Curriculum
                </h2>
                <div className="grid gap-4">
                  {modules.map((module, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle>Module {index + 1}: {module.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="grid md:grid-cols-2 gap-2">
                          {module.topics.map((topic, topicIndex) => (
                            <li key={topicIndex} className="flex items-center gap-2">
                              <CheckCircle2 className="h-4 w-4 text-primary" />
                              {topic}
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

          {/* CTA Section */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-4">Ready to Master Business Analytics?</h2>
                <p className="text-muted-foreground mb-6">
                  Join our comprehensive Business Analytics course and drive business success
                </p>
                <Button onClick={() => setEnrollmentOpen(true)} size="lg">
                  Enroll Now
                </Button>
              </div>
            </div>
          </section>
        </main>



        <EnrollmentDialog
          open={enrollmentOpen}
          onOpenChange={setEnrollmentOpen}
          courseName="Business Analytics"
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

export default BusinessAnalyticsCourse;
