import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, Users, Award, BookOpen } from "lucide-react";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { Helmet } from "react-helmet";

const TableauCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);
  const courseHighlights = [
    "Master Tableau Desktop and Tableau Server",
    "Create interactive dashboards and visualizations",
    "Learn data preparation and blending techniques",
    "Advanced analytics with calculations and parameters",
    "Real-time project implementation",
    "Industry-recognized certification preparation"
  ];

  const modules = [
    {
      title: "Introduction to Tableau",
      topics: ["Tableau Interface", "Data Connections", "Basic Visualizations", "Worksheets and Workbooks"]
    },
    {
      title: "Data Preparation",
      topics: ["Data Cleaning", "Data Blending", "Joins and Unions", "Data Aggregation"]
    },
    {
      title: "Advanced Visualizations",
      topics: ["Custom Charts", "Maps and Geographic Analysis", "Trend Analysis", "Forecasting"]
    },
    {
      title: "Dashboards and Stories",
      topics: ["Dashboard Design", "Interactive Elements", "Story Points", "Best Practices"]
    },
    {
      title: "Calculations and Analytics",
      topics: ["Calculated Fields", "Table Calculations", "LOD Expressions", "Parameters"]
    },
    {
      title: "Real-world Projects",
      topics: ["Sales Analytics Dashboard", "HR Analytics", "Financial Reporting", "Marketing Analytics"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Tableau Training Course in Vijayawada | Data Visualization - Sipnatech</title>
        <meta name="description" content="Master Tableau with expert training at Sipnatech Vijayawada. Learn data visualization, dashboards, and analytics. Hands-on projects and certification guidance." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <CourseNavigation courseName="Tableau" />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Tableau Training Course
                </h1>
                <p className="text-xl text-muted-foreground mb-6">
                  Create stunning data visualizations and interactive dashboards with Tableau
                </p>
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <span>2 Months</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    <span>280+ Students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    <span>Certification Included</span>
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
                <h2 className="text-3xl font-bold mb-4">Ready to Master Tableau?</h2>
                <p className="text-muted-foreground mb-6">
                  Join our comprehensive Tableau training program and become a data visualization expert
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
          courseName="Tableau"
          coursePrice="₹25,000"
        />
      </div>
    </>
  );
};

export default TableauCourse;
