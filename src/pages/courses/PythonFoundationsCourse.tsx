import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, Users, Award, BookOpen } from "lucide-react";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { Helmet } from "react-helmet";
import pythonFoundationImg from "@/assets/Python-Foundation-Course.webp"
const PythonFoundationsCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);


  // ✅ Handle automatic download after popup closes
  useEffect(() => {
    if (!downloadDialogOpen && shouldDownloadAfterClose) {
      const link = document.createElement("a");
      //link.href = "/courses/datascience/datascience-curriculum.pdf";
      link.href = "/python_core_sipnatech.pdf"; // ✅ Path from public folder
      link.download = "python_core_sipnatech.pdf";
      link.click();
      setShouldDownloadAfterClose(false);
    }
  }, [downloadDialogOpen, shouldDownloadAfterClose]);

  const courseHighlights = [
    "Learn Python from absolute basics to advanced",
    "Object-Oriented Programming concepts",
    "File handling and exception management",
    "Working with popular Python libraries",
    "Database connectivity with Python",
    "Real-world programming projects"
  ];

  const modules = [
    {
      title: "Python Basics",
      topics: ["Python Installation & Setup", "Variables and Data Types", "Operators", "Input/Output Operations"]
    },
    {
      title: "Control Flow",
      topics: ["Conditional Statements", "Loops (for, while)", "Break and Continue", "Pattern Programming"]
    },
    {
      title: "Data Structures",
      topics: ["Lists and Tuples", "Dictionaries and Sets", "String Manipulation", "List Comprehensions"]
    },
    {
      title: "Functions & Modules",
      topics: ["Defining Functions", "Parameters and Arguments", "Lambda Functions", "Modules and Packages"]
    },
    {
      title: "Object-Oriented Programming",
      topics: ["Classes and Objects", "Inheritance", "Polymorphism", "Encapsulation"]
    },
    {
      title: "Advanced Topics",
      topics: ["File Handling", "Exception Handling", "Regular Expressions", "Database Connectivity"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Python Foundations Course in Vijayawada | Learn Python - Sipnatech</title>
        <meta name="description" content="Master Python programming from scratch at Sipnatech Vijayawada. Comprehensive training covering basics to advanced concepts with hands-on projects." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Navbar />
        <CourseNavigation courseName="Python Foundations" />

        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative py-4 lg:py-8 bg-muted rounded-2xl shadow-sm mb-16">
            <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-2 gap-12 items-center">

                {/* Left: Text Section */}
                <div className="text-center lg:text-left animate-fade-in">
                  <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                    Python Foundations Course
                  </h1>

                  <p className="text-xl text-muted-foreground mb-6">
                    Start your programming journey with Python — the most versatile and beginner-friendly
                    language. Learn the fundamentals of coding, data handling, and problem-solving to
                    build a strong foundation for data science, AI, and full-stack development.
                  </p>

                  <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-8">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      <span>800+ Students</span>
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
                      src={pythonFoundationImg}
                      alt="Python Foundations Course"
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
          <section className="py-16 bg-muted">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-4">Ready to Learn Python?</h2>
                <p className="text-muted-foreground mb-6">
                  Start your programming career with our comprehensive Python foundations course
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
          courseName="Python Foundations"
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

export default PythonFoundationsCourse;
