import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, Users, Award, BookOpen } from "lucide-react";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { Helmet } from "react-helmet";
import AdvancePythonImg from "@/assets/advancedPython.webp"

const AdvancedPythonCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);

  // ✅ Handle automatic download after popup closes
  useEffect(() => {
    if (!downloadDialogOpen && shouldDownloadAfterClose) {
      const link = document.createElement("a");
      //link.href = "/courses/datascience/datascience-curriculum.pdf";
      link.href = "/PYTHON FULL STACK COURSE.pdf"; // ✅ Path from public folder
      link.download = "PYTHON FULL STACK COURSE.pdf"; // optional custom name
      link.click();
      setShouldDownloadAfterClose(false);
    }
  }, [downloadDialogOpen, shouldDownloadAfterClose]);

  const courseHighlights = [
    "Advanced Python programming concepts",
    "Decorators, Generators, and Context Managers",
    "Asynchronous programming with asyncio",
    "Design patterns and best practices",
    "Performance optimization techniques",
    "Building scalable applications"
  ];

  const modules = [
    {
      title: "Advanced Functions",
      topics: ["Decorators", "Closures", "Generators", "Context Managers"]
    },
    {
      title: "Metaprogramming",
      topics: ["Metaclasses", "Dynamic Class Creation", "Property Decorators", "Descriptors"]
    },
    {
      title: "Concurrency & Parallelism",
      topics: ["Threading", "Multiprocessing", "Asyncio", "Concurrent Futures"]
    },
    {
      title: "Design Patterns",
      topics: ["Singleton Pattern", "Factory Pattern", "Observer Pattern", "Strategy Pattern"]
    },
    {
      title: "Performance Optimization",
      topics: ["Profiling", "Memory Management", "Caching", "Code Optimization"]
    },
    {
      title: "Advanced Projects",
      topics: ["Web Scraping Framework", "API Development", "Data Pipeline", "Automation Tools"]
    }
  ];

  return (
    <>

      <Helmet>
        <title>Advanced Python Course in Vijayawada | Expert Training - Sipnatech</title>
        <meta name="description" content="Master advanced Python concepts at Sipnatech Vijayawada. Learn design patterns, async programming, and build scalable applications with expert guidance." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Navbar />
        <CourseNavigation courseName="Advanced Python" />

        <main className="flex-1">
          <section className="bg-muted py-16">
            <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">

                {/* Left: Image */}
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-4">
                    Advanced Python 
                  </h1>
                  <p className="text-xl text-muted-foreground mb-6">
                    Master advanced Python concepts and build enterprise-level applications
                  </p>
                  <div className="flex flex-wrap gap-4 mb-6">
                    {/* <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            <span>4 Months</span>
          </div> */}
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      <span>350+ Students</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-primary" />
                      <span>Professional Certification</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <Button onClick={() => setEnrollmentOpen(true)} size="lg" className="text-lg px-8">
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

                {/* Right: Text Content */}
                
                <div className="flex justify-center">
                  <img
                    src={AdvancePythonImg}// ✅ place your image in public/courses/
                    alt="Advanced Python Course"
                    className="w-full h-full"
                  />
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
                <h2 className="text-3xl font-bold mb-4">Ready for Advanced Python?</h2>
                <p className="text-muted-foreground mb-6">
                  Take your Python skills to the next level with our advanced training program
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
          courseName="Advanced Python"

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

export default AdvancedPythonCourse;
