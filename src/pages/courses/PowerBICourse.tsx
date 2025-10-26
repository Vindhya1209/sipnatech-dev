import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, Users, Award, BookOpen } from "lucide-react";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { Helmet } from "react-helmet";

const PowerBICourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);
  const courseHighlights = [
    "Master Power BI Desktop and Power BI Service",
    "Create interactive reports and dashboards",
    "Learn DAX (Data Analysis Expressions)",
    "Power Query for data transformation",
    "Real-time data analytics and insights",
    "Microsoft certification preparation"
  ];

  const modules = [
    {
      title: "Power BI Fundamentals",
      topics: ["Power BI Interface", "Data Import Methods", "Basic Visualizations", "Report Design Basics"]
    },
    {
      title: "Power Query & Data Modeling",
      topics: ["Power Query Editor", "Data Transformation", "Data Modeling", "Relationships and Cardinality"]
    },
    {
      title: "DAX Essentials",
      topics: ["DAX Syntax", "Calculated Columns", "Measures", "Time Intelligence Functions"]
    },
    {
      title: "Advanced Visualizations",
      topics: ["Custom Visuals", "Conditional Formatting", "Drill-through and Drill-down", "Bookmarks and Buttons"]
    },
    {
      title: "Power BI Service",
      topics: ["Publishing Reports", "Dashboards", "Sharing and Collaboration", "Row-Level Security"]
    },
    {
      title: "Real-world Projects",
      topics: ["Sales Performance Dashboard", "Financial Analysis", "HR Analytics", "Supply Chain Reporting"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Power BI Training Course in Vijayawada | Business Intelligence - Sipnatech</title>
        <meta name="description" content="Learn Power BI at Sipnatech Vijayawada. Master data analysis, DAX, and interactive dashboards. Expert training with hands-on projects and certification." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <CourseNavigation courseName="Power BI" />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Power BI Training Course
                </h1>
                <p className="text-xl text-muted-foreground mb-6">
                  Master Microsoft Power BI for business intelligence and data analytics
                </p>
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <span>2 Months</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    <span>300+ Students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    <span>Microsoft Certification</span>
                  </div>
                </div>
                <Button onClick={() => setEnrollmentOpen(true)} size="lg">
                  Enroll Now
                </Button>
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
                <h2 className="text-3xl font-bold mb-4">Ready to Master Power BI?</h2>
                <p className="text-muted-foreground mb-6">
                  Join our comprehensive Power BI training and unlock the power of data analytics
                </p>
                <Button onClick={() => setEnrollmentOpen(true)} size="lg">
                  Enroll Now
                </Button>
              </div>
            </div>
          </section>
        </main>
        
        <Footer />
        
        <EnrollmentDialog 
          open={enrollmentOpen}
          onOpenChange={setEnrollmentOpen}
          courseName="Power BI"
          coursePrice="₹25,000"
        />
      </div>
    </>
  );
};

export default PowerBICourse;
