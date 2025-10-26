import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Clock, Users, Award, CheckCircle2 } from "lucide-react";

const SASClinicalCourse = () => {
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);

  const courseHighlights = [
    "Comprehensive SAS programming for clinical trials",
    "CDISC standards (SDTM, ADaM)",
    "Clinical trial data management",
    "Statistical analysis and reporting",
    "Hands-on projects with real clinical data",
    "FDA submission requirements",
    "Industry-standard macros and automation",
    "100% job assistance and placement support"
  ];

  const modules = [
    {
      title: "SAS Programming Fundamentals",
      topics: [
        "SAS environment and syntax",
        "Data step programming",
        "Procedures (PROC) in SAS",
        "Data manipulation techniques",
        "SAS functions and formats"
      ]
    },
    {
      title: "Clinical Trial Basics",
      topics: [
        "Drug development process",
        "Clinical trial phases",
        "Protocol and CRF understanding",
        "Good Clinical Practice (GCP)",
        "Regulatory guidelines (FDA, ICH)"
      ]
    },
    {
      title: "CDISC Standards",
      topics: [
        "SDTM (Study Data Tabulation Model)",
        "ADaM (Analysis Data Model)",
        "Domain specifications",
        "Controlled terminology",
        "Define.xml creation"
      ]
    },
    {
      title: "Clinical Data Analysis",
      topics: [
        "Descriptive statistics",
        "Inferential statistics for clinical trials",
        "Safety analysis (AE, Labs, Vitals)",
        "Efficacy analysis",
        "Survival analysis"
      ]
    },
    {
      title: "Tables, Listings, and Figures (TLFs)",
      topics: [
        "Creating clinical tables",
        "Patient listings generation",
        "Statistical graphics",
        "Reporting with PROC REPORT",
        "Output Delivery System (ODS)"
      ]
    },
    {
      title: "SAS Macros & Validation",
      topics: [
        "Macro programming concepts",
        "Creating reusable macros",
        "Data validation techniques",
        "Quality control procedures",
        "Documentation standards"
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <CourseNavigation courseName="SAS Clinical Trials Programming" />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                SAS Clinical Trials Programming
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Master SAS programming for clinical research and pharmaceutical data analysis
              </p>
              <div className="flex flex-wrap justify-center gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span>6 Months</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span>280+ Students</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  <span>Industry Certification</span>
                </div>
              </div>
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90"
                onClick={() => setIsEnrollOpen(true)}
              >
                Enroll Now
              </Button>
            </div>
          </div>
        </section>

        {/* Course Highlights */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Course Highlights</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {courseHighlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <span className="text-muted-foreground">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Course Overview */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8">Course Overview</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>
                  Our SAS Clinical Trials Programming course is specifically designed for aspiring and current 
                  clinical SAS programmers in the pharmaceutical and biotechnology industries. This comprehensive 
                  program covers everything from basic SAS programming to advanced clinical trial data analysis 
                  and reporting.
                </p>
                <p>
                  Clinical SAS programmers are in high demand across pharmaceutical companies, contract research 
                  organizations (CROs), and regulatory agencies. They play a critical role in analyzing clinical 
                  trial data, ensuring data quality, and preparing submissions to regulatory authorities like 
                  the FDA and EMA.
                </p>
                <p>
                  Throughout this course, you'll work on real-world clinical trial scenarios, learn industry-standard 
                  CDISC data standards (SDTM and ADaM), and develop the skills needed to create Tables, Listings, 
                  and Figures (TLFs) for clinical study reports. Our experienced instructors bring years of 
                  pharmaceutical industry experience to provide practical, career-focused training.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Course Modules */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Course Curriculum</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
              {modules.map((module, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5 text-primary" />
                      {module.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {module.topics.map((topic, topicIndex) => (
                        <li key={topicIndex} className="flex items-start gap-2 text-muted-foreground">
                          <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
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
        <section className="py-16 bg-primary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">
                Launch Your Clinical SAS Programming Career
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join the pharmaceutical industry with in-demand SAS programming skills
              </p>
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90"
                onClick={() => setIsEnrollOpen(true)}
              >
                Enroll in SAS Clinical Trials Course
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <EnrollmentDialog 
        open={isEnrollOpen} 
        onOpenChange={setIsEnrollOpen}
        courseName="SAS Clinical Trials Programming"
        coursePrice="₹50,000"
      />
    </div>
  );
};

export default SASClinicalCourse;
