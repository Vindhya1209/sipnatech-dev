import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Clock, Users, Award, CheckCircle2 } from "lucide-react";
import cpcMedicalCodingImg from "@/assets/cpcimage.jpg"
const CPCMedicalCodingCourse = () => {
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);


  // ✅ Handle automatic download after popup closes
  useEffect(() => {
    if (!downloadDialogOpen && shouldDownloadAfterClose) {
      const link = document.createElement("a");
      //link.href = "/courses/datascience/datascience-curriculum.pdf";
      link.href = "/Sipnatech (CPC Brochure ).pdf"; // ✅ Path from public folder
      link.download = "Sipnatech (CPC Brochure ).pdf";
      link.click();
      setShouldDownloadAfterClose(false);
    }
  }, [downloadDialogOpen, shouldDownloadAfterClose]);

  const courseHighlights = [
    "Comprehensive CPC certification preparation",
    "ICD-10-CM, CPT, and HCPCS coding systems",
    "Medical terminology and anatomy",
    "Healthcare reimbursement methodologies",
    "Practical coding exercises and case studies",
    "Mock exams and assessment tests",
    "Industry-recognized certification guidance",
    "100% job assistance and placement support"
  ];

  const modules = [
    {
      title: "Medical Terminology & Anatomy",
      topics: [
        "Medical terminology fundamentals",
        "Body systems and anatomy",
        "Disease processes and conditions",
        "Medical abbreviations and symbols"
      ]
    },
    {
      title: "ICD-10-CM Coding",
      topics: [
        "ICD-10-CM structure and guidelines",
        "Diagnosis coding conventions",
        "Chapter-specific coding rules",
        "Multiple coding and sequencing"
      ]
    },
    {
      title: "CPT & HCPCS Coding",
      topics: [
        "CPT coding system overview",
        "Evaluation and Management (E/M) codes",
        "Surgery and procedure coding",
        "HCPCS Level II coding",
        "Modifiers and their applications"
      ]
    },
    {
      title: "Healthcare Reimbursement",
      topics: [
        "Health insurance basics",
        "Medicare and Medicaid programs",
        "Managed care organizations",
        "Claims processing and submission",
        "Compliance and legal aspects"
      ]
    },
    {
      title: "CPC Exam Preparation",
      topics: [
        "CPC exam format and structure",
        "Test-taking strategies",
        "Practice questions and mock tests",
        "Time management techniques",
        "Review and assessment"
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <CourseNavigation courseName="CPC Medical Coding Certification" />

      <main className="flex-1">
        {/* Hero Section */}
        {/* Hero / Header Section */}
        <section className="relative py-8 lg:py-16 ">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              {/* Left: Text Section */}
              <div className="text-center lg:text-left animate-fade-in">
                <h1 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  CPC Medical Coding Certification
                </h1>

                <p className="text-xl text-muted-foreground mb-8">
                  Become a Certified Professional Coder with comprehensive training in medical coding,
                  billing processes, ICD-10, CPT, and HCPCS systems. Master the skills required for global
                  healthcare compliance and accurate reimbursement management.
                </p>

                <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-8">
                  {/* <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <span>6 Months</span>
                  </div> */}
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    <span>350+ Students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    <span>CPC Certification</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <Button
                    size="lg"
                    className="text-lg px-8"
                    onClick={() => setIsEnrollOpen(true)}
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
                    src={cpcMedicalCodingImg}
                    alt="CPC Medical Coding Certification"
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
                  Our Certified Professional Coder (CPC) certification course is designed to prepare you for a
                  rewarding career in medical coding and billing. This comprehensive program covers all essential
                  aspects of medical coding, including ICD-10-CM, CPT, and HCPCS coding systems.
                </p>
                <p>
                  Medical coding is one of the fastest-growing healthcare careers, with excellent job prospects
                  and competitive salaries. As a certified medical coder, you'll play a crucial role in the
                  healthcare revenue cycle by translating medical services into standardized codes for billing
                  and insurance purposes.
                </p>
                <p>
                  This course provides hands-on training with real-world scenarios, preparing you not only to
                  pass the CPC certification exam but also to excel in your professional career. You'll learn
                  from industry experts with years of practical experience in medical coding and billing.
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
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">
                Ready to Start Your Medical Coding Career?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join thousands of successful medical coders who started their journey with Sipnatech
              </p>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90"
                onClick={() => setIsEnrollOpen(true)}
              >
                Enroll in CPC Medical Coding Course
              </Button>
            </div>
          </div>
        </section>
      </main>

      <EnrollmentDialog
        open={isEnrollOpen}
        onOpenChange={setIsEnrollOpen}
        courseName="CPC Medical Coding Certification"
      />
      <EnrollmentDialog
        open={downloadDialogOpen}
        onOpenChange={setDownloadDialogOpen}
        courseName="Certified Data Science"
        isDownloadMode={true} // ✅ this enables automatic PDF download
        onDownloadSuccess={() => setShouldDownloadAfterClose(true)} // ✅ trigger download flag
      />
    </div>
  );
};

export default CPCMedicalCodingCourse;
