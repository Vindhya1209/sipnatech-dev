import { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Clock, Users, Award, BookOpen, Target } from "lucide-react";
import cProgrammingImg from "@/assets/cImage.webp"

const CProgrammingCourse = () => {
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);


  // ✅ Handle automatic download after popup closes
  useEffect(() => {
    if (!downloadDialogOpen && shouldDownloadAfterClose) {
      const link = document.createElement("a");
      //link.href = "/courses/datascience/datascience-curriculum.pdf";
      link.href = "/Fundamentals of C.pdf"; // ✅ Path from public folder
      link.download = "Sipnatech-Fundamentals of C.pdf";
      link.click();
      setShouldDownloadAfterClose(false);
    }
  }, [downloadDialogOpen, shouldDownloadAfterClose]);

  const courseHighlights = [
    "Comprehensive C programming from basics to advanced",
    "Hands-on coding exercises and projects",
    "Data structures implementation in C",
    "Memory management and pointers",
    "File handling and system programming",
    "Industry-standard coding practices",
    "Expert instructor guidance",
    "Certificate of completion"
  ];

  const curriculum = [
    {
      title: "Module 1: Introduction to C Programming",
      topics: [
        "History and features of C",
        "Setting up development environment",
        "Basic syntax and structure",
        "Variables and data types",
        "Input/output operations"
      ]
    },
    {
      title: "Module 2: Control Structures",
      topics: [
        "If-else statements",
        "Switch-case statements",
        "Loops (for, while, do-while)",
        "Break and continue statements",
        "Nested control structures"
      ]
    },
    {
      title: "Module 3: Functions",
      topics: [
        "Function declaration and definition",
        "Function parameters and return types",
        "Recursion",
        "Storage classes",
        "Function pointers"
      ]
    },
    {
      title: "Module 4: Arrays and Strings",
      topics: [
        "Single and multi-dimensional arrays",
        "Array manipulation",
        "String handling functions",
        "Character arrays",
        "String operations"
      ]
    },
    {
      title: "Module 5: Pointers",
      topics: [
        "Pointer basics and operations",
        "Pointer arithmetic",
        "Pointers and arrays",
        "Pointers and functions",
        "Dynamic memory allocation"
      ]
    },
    {
      title: "Module 6: Structures and Unions",
      topics: [
        "Structure definition and usage",
        "Nested structures",
        "Union concepts",
        "typedef keyword",
        "Structures with pointers"
      ]
    },
    {
      title: "Module 7: File Handling",
      topics: [
        "File operations (open, read, write, close)",
        "Text and binary files",
        "File pointers",
        "Random access files",
        "Error handling in file operations"
      ]
    },
    {
      title: "Module 8: Advanced Topics",
      topics: [
        "Preprocessor directives",
        "Macros and conditional compilation",
        "Command line arguments",
        "Bit manipulation",
        "Data structures implementation"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>C Programming Training in Vijayawada | Sipnatech</title>
        <meta name="description" content="Learn C Programming in Vijayawada from expert faculty. Get 100% placement assistance, live projects, and ISO certification. Enroll now for a free demo!" />
       
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <CourseNavigation courseName="C Programming" />


        {/* Hero / Header Section */}
        <section className="relative py-8 lg:py-16 bg-muted rounded-2xl shadow-sm mb-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              {/* Left: Text Section */}
              <div className="text-center lg:text-left animate-fade-in">
                <h1 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Master C Programming
                </h1>

                <p className="text-xl text-muted-foreground mb-8">
                  Build a strong foundation in programming with C — the language that powers
                  operating systems, embedded systems, and performance-critical software.
                  Master logic building, pointers, memory management, and structured programming concepts.
                </p>

                <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-8">
                  {/* <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <span className="text-foreground">3 Months (45 Hours)</span>
                  </div> */}
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    <span className="text-foreground">480+ Students Enrolled</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    <span className="text-foreground">Certificate Included</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <Button
                    size="lg"
                    className="text-lg px-8"
                    onClick={() => setIsEnrollmentOpen(true)}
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
                    src={cProgrammingImg}
                    alt="Master C Programming"
                    className="w-full h-full "
                  />
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* Course Highlights */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Course Highlights</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {courseHighlights.map((highlight, index) => (
                <Card key={index} className="border-primary/20">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-foreground">{highlight}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Curriculum */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Course Curriculum</h2>
              <div className="space-y-6">
                {curriculum.map((module, index) => (
                  <Card key={index} className="border-primary/20">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4 mb-4">
                        <BookOpen className="h-6 w-6 text-primary flex-shrink-0" />
                        <h3 className="text-xl font-semibold text-foreground">{module.title}</h3>
                      </div>
                      <ul className="space-y-2 ml-10">
                        {module.topics.map((topic, topicIndex) => (
                          <li key={topicIndex} className="flex items-start gap-2">
                            <Target className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
                            <span className="text-muted-foreground">{topic}</span>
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
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">Ready to Start Your Programming Journey?</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join hundreds of students learning C programming and build a solid foundation for your tech career
            </p>
            <Button size="lg" onClick={() => setIsEnrollmentOpen(true)} className="text-lg px-8">
              Enroll Now
            </Button>
          </div>
        </section>

      </div>

      <EnrollmentDialog
        open={isEnrollmentOpen}
        onOpenChange={setIsEnrollmentOpen}
        courseName="C Programming"
      />
      <EnrollmentDialog
        open={downloadDialogOpen}
        onOpenChange={setDownloadDialogOpen}
        courseName="Certified Data Science"
        isDownloadMode={true} // ✅ this enables automatic PDF download
        onDownloadSuccess={() => setShouldDownloadAfterClose(true)} // ✅ trigger download flag
      />
      {/* <Footer /> */}
    </>
  );
};

export default CProgrammingCourse;
