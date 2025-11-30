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
import dataAnalyticsImg from "@/assets/data_analytics.jpg"

const DataAnalyticsCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);


  // ✅ Handle automatic download after popup closes
  useEffect(() => {
    if (!downloadDialogOpen && shouldDownloadAfterClose) {
      const link = document.createElement("a");
      //link.href = "/courses/datascience/datascience-curriculum.pdf";
      link.href = "/Data Analytics with Python.pdf"; // ✅ Path from public folder
      link.download = "Data Analytics with Python.pdf";
      link.click();
      setShouldDownloadAfterClose(false);
    }
  }, [downloadDialogOpen, shouldDownloadAfterClose]);

  const highlights = [
    "Master data collection and cleaning techniques",
    "Statistical analysis and hypothesis testing",
    "Data visualization with modern tools",
    "Excel, SQL, and Python for data analysis",
    "Exploratory Data Analysis (EDA)",
    "Predictive analytics fundamentals",
    "Real-world data analysis projects",
    "Industry-recognized certification"
  ];

  const modules = [
    {
      title: "Data Analytics Fundamentals",
      topics: ["Introduction to Data Analytics", "Data Types & Sources", "Analytics Process", "Ethics in Data"]
    },
    {
      title: "Data Collection & Preparation",
      topics: ["Data Collection Methods", "Data Cleaning", "Data Transformation", "Data Quality"]
    },
    {
      title: "Statistical Analysis",
      topics: ["Descriptive Statistics", "Inferential Statistics", "Hypothesis Testing", "Correlation & Regression"]
    },
    {
      title: "Data Visualization",
      topics: ["Visualization Principles", "Chart Types", "Excel Dashboards", "Interactive Visualizations"]
    },
    {
      title: "Tools & Technologies",
      topics: ["Excel Advanced", "SQL for Analytics", "Python Pandas", "NumPy"]
    },
    {
      title: "Advanced Analytics",
      topics: ["Predictive Analytics", "Time Series Analysis", "A/B Testing", "Report Writing"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Data Analytics Course in Vijayawada | Job Placement | Python, SQL</title>
        <meta name="description" content="Master Data Analytics Training in Vijayawada with 100% Job Assistence. Learn Python, SQL, Tableau & Power BI from industry experts. Enroll now for a free demo!" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <CourseNavigation courseName="Data Analytics Course " />
        <WhatsAppButton />

        {/* Hero Section */}
        {/* Hero / Header Section */}
        <section className="relative py-8 lg:py-16 bg-muted rounded-2xl shadow-sm mb-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              {/* Left: Text Section */}
              <div className="text-center lg:text-left animate-fade-in">
                <h1 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Data Analytics Course
                </h1>

                <p className="text-xl text-muted-foreground mb-8">
                  Master data analysis, visualization, and statistical techniques to make
                  data-driven decisions. Gain hands-on experience with Excel, Power BI, Tableau,
                  and SQL to extract insights and transform data into strategic actions.
                </p>

                <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
                  {/* <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-5 h-5 text-primary" />
                    <span>4 Months</span>
                  </div> */}
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-5 h-5 text-primary" />
                    <span>400+ Students</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Award className="w-5 h-5 text-primary" />
                    <span>Industry Certification</span>
                  </div>
                </div>

                {/* <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <Button
                    size="lg"
                    className="text-lg px-8"
                    onClick={() => setEnrollmentOpen(true)}
                  >
                    Enroll Now
                  </Button>
                </div> */}
                <div className="flex flex-wrap items-center gap-4">
                  <Button
                    size="lg"
                    className="text-lg px-8"
                    onClick={() => setEnrollmentOpen(true)}
                  >
                    Enroll Now
                  </Button>

                  <Button
                    size="lg"
                    // variant="outline"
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
                    src={dataAnalyticsImg}
                    alt="Data Analytics Course"
                    className="w-full h-full object-cover"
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
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Master Data Analytics?</h2>
            <p className="text-xl mb-8 opacity-90">Transform data into actionable insights</p>
            <Button size="lg" variant="secondary" onClick={() => setEnrollmentOpen(true)}>
              Enroll Now
            </Button>
          </div>
        </section>

        <EnrollmentDialog
          open={enrollmentOpen}
          onOpenChange={setEnrollmentOpen}
          courseName="Data Analytics Course"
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

export default DataAnalyticsCourse;
