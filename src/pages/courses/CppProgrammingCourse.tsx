import { useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Clock, Users, Award, BookOpen, Target } from "lucide-react";

const CppProgrammingCourse = () => {
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);

  const courseHighlights = [
    "Complete C++ programming from basics to advanced",
    "Object-oriented programming concepts",
    "STL (Standard Template Library) mastery",
    "Modern C++ features (C++11/14/17)",
    "Data structures and algorithms in C++",
    "Real-world project development",
    "Industry best practices",
    "Certificate of completion"
  ];

  const curriculum = [
    {
      title: "Module 1: C++ Fundamentals",
      topics: [
        "Introduction to C++ and its features",
        "Setting up development environment",
        "Basic syntax and program structure",
        "Data types and variables",
        "Input/output streams",
        "Operators and expressions"
      ]
    },
    {
      title: "Module 2: Control Flow and Functions",
      topics: [
        "Conditional statements",
        "Loops and iterations",
        "Functions and parameter passing",
        "Function overloading",
        "Inline functions",
        "Recursion"
      ]
    },
    {
      title: "Module 3: Object-Oriented Programming",
      topics: [
        "Classes and objects",
        "Constructors and destructors",
        "Access specifiers",
        "Encapsulation",
        "Static members",
        "Friend functions and classes"
      ]
    },
    {
      title: "Module 4: Inheritance and Polymorphism",
      topics: [
        "Types of inheritance",
        "Multiple and multilevel inheritance",
        "Virtual functions",
        "Abstract classes",
        "Function overriding",
        "Polymorphism concepts"
      ]
    },
    {
      title: "Module 5: Operator Overloading",
      topics: [
        "Operator overloading basics",
        "Unary operator overloading",
        "Binary operator overloading",
        "Overloading special operators",
        "Type conversion operators"
      ]
    },
    {
      title: "Module 6: Templates and Generic Programming",
      topics: [
        "Function templates",
        "Class templates",
        "Template specialization",
        "Template parameters",
        "Generic programming concepts"
      ]
    },
    {
      title: "Module 7: STL (Standard Template Library)",
      topics: [
        "Containers (vector, list, map, set)",
        "Iterators",
        "Algorithms",
        "Function objects",
        "STL best practices"
      ]
    },
    {
      title: "Module 8: Exception Handling and File I/O",
      topics: [
        "Exception handling mechanism",
        "Try-catch blocks",
        "Custom exceptions",
        "File streams",
        "Binary and text file operations",
        "Error handling in file operations"
      ]
    },
    {
      title: "Module 9: Modern C++ Features",
      topics: [
        "Smart pointers",
        "Lambda expressions",
        "Move semantics",
        "Range-based for loops",
        "Auto keyword",
        "nullptr and nullptr_t"
      ]
    },
    {
      title: "Module 10: Advanced Topics",
      topics: [
        "Namespaces",
        "Preprocessor directives",
        "Dynamic memory management",
        "Multi-threading basics",
        "Best coding practices",
        "Project development"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>C++ Programming Course - Master Object-Oriented Programming | Sipnatech</title>
        <meta name="description" content="Master C++ programming with OOP concepts, STL, modern C++ features, and real-world projects. Industry-expert instruction with certificate." />
        <meta name="keywords" content="C++ programming, object-oriented programming, STL, modern C++, data structures, algorithms, coding course" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <CourseNavigation courseName="C++ Programming" />

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-primary/5 to-background py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Master C++ Programming
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Learn object-oriented programming and modern C++ to build high-performance applications
              </p>
              <div className="flex flex-wrap justify-center gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="text-foreground">4 Months (60 Hours)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="text-foreground">420+ Students Enrolled</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  <span className="text-foreground">Certificate Included</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" onClick={() => setIsEnrollmentOpen(true)} className="text-lg px-8">
                  Enroll Now - ₹17,999
                </Button>
                <Button size="lg" variant="outline" asChild className="text-lg px-8">
                  <a href="https://wa.me/919676001621" target="_blank" rel="noopener noreferrer">
                    Chat with Us
                  </a>
                </Button>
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
        <section className="py-16 bg-primary/5">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">Ready to Master Object-Oriented Programming?</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join hundreds of students mastering C++ and build high-performance applications with confidence
            </p>
            <Button size="lg" onClick={() => setIsEnrollmentOpen(true)} className="text-lg px-8">
              Enroll Now - ₹17,999
            </Button>
          </div>
        </section>

        <Footer />
      </div>

      <EnrollmentDialog
        open={isEnrollmentOpen}
        onOpenChange={setIsEnrollmentOpen}
        courseName="C++ Programming"
        coursePrice="₹17,999"
      />
    </>
  );
};

export default CppProgrammingCourse;
