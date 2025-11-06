import { useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Clock, Users, Award, BookOpen, Target } from "lucide-react";
import courseJava from "@/assets/java.webp"; // ✅ example image path

const JavaProgrammingCourse = () => {
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);

  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const courseHighlights = [
    "Complete Java programming from fundamentals to advanced",
    "Object-oriented programming mastery",
    "Java Collections Framework",
    "Multi-threading and concurrency",
    "Database connectivity with JDBC",
    "Web development with Servlets and JSP",
    "Real-world project development",
    "Industry-recognized certificate"
  ];

  const curriculum = [
    {
      title: "Module 1: Java Fundamentals",
      topics: [
        "Introduction to Java and JVM",
        "Installing JDK and IDE setup",
        "Java syntax and program structure",
        "Data types and variables",
        "Operators and expressions",
        "Input/output operations"
      ]
    },
    {
      title: "Module 2: Control Structures and Arrays",
      topics: [
        "Conditional statements (if-else, switch)",
        "Loops (for, while, do-while)",
        "Single and multi-dimensional arrays",
        "Array manipulation",
        "Enhanced for loop",
        "Varargs"
      ]
    },
    {
      title: "Module 3: Object-Oriented Programming",
      topics: [
        "Classes and objects",
        "Constructors and destructors",
        "Methods and method overloading",
        "Encapsulation and access modifiers",
        "Static members",
        "this keyword"
      ]
    },
    {
      title: "Module 4: Inheritance and Polymorphism",
      topics: [
        "Inheritance concepts",
        "Types of inheritance",
        "Method overriding",
        "super keyword",
        "Abstract classes and methods",
        "Interfaces and multiple inheritance",
        "Polymorphism and dynamic binding"
      ]
    },
    {
      title: "Module 5: Exception Handling",
      topics: [
        "Exception handling mechanism",
        "try-catch-finally blocks",
        "Checked and unchecked exceptions",
        "throw and throws keywords",
        "Custom exceptions",
        "Exception hierarchy"
      ]
    },
    {
      title: "Module 6: String Handling and Packages",
      topics: [
        "String class and methods",
        "StringBuffer and StringBuilder",
        "String manipulation",
        "Regular expressions",
        "Packages and import statements",
        "Access protection in packages"
      ]
    },
    {
      title: "Module 7: Collections Framework",
      topics: [
        "Collection interfaces (List, Set, Map)",
        "ArrayList, LinkedList, Vector",
        "HashSet, TreeSet, LinkedHashSet",
        "HashMap, TreeMap, LinkedHashMap",
        "Iterators and enhanced for loop",
        "Comparable and Comparator"
      ]
    },
    {
      title: "Module 8: Multi-threading",
      topics: [
        "Thread creation and lifecycle",
        "Runnable and Thread class",
        "Synchronization",
        "Inter-thread communication",
        "Thread priorities",
        "Executor framework"
      ]
    },
    {
      title: "Module 9: File I/O and Serialization",
      topics: [
        "File handling basics",
        "Byte and character streams",
        "Buffered streams",
        "Object serialization",
        "File operations",
        "NIO package introduction"
      ]
    },
    {
      title: "Module 10: JDBC and Database Programming",
      topics: [
        "JDBC architecture",
        "Connecting to databases",
        "Statement, PreparedStatement, CallableStatement",
        "ResultSet manipulation",
        "Transaction management",
        "Connection pooling"
      ]
    },
    {
      title: "Module 11: Advanced Java Concepts",
      topics: [
        "Generics",
        "Annotations",
        "Lambda expressions",
        "Stream API",
        "Optional class",
        "Date and Time API"
      ]
    },
    {
      title: "Module 12: Web Development",
      topics: [
        "Servlet fundamentals",
        "JSP (JavaServer Pages)",
        "Session management",
        "Filters and listeners",
        "MVC architecture",
        "Final project development"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Java Programming Course - Complete Full-Stack Development | Sipnatech</title>
        <meta name="description" content="Master Java programming from basics to advanced. Learn OOP, collections, multi-threading, JDBC, servlets, and web development with expert guidance." />
        <meta name="keywords" content="Java programming, OOP, collections framework, multi-threading, JDBC, servlets, JSP, web development, Java course" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <CourseNavigation courseName="Java Programming" />

        {/* Hero Section */}
        {/* Hero Section */}
<section className="relative py-16 lg:py-24 bg-muted">
  <div className="container mx-auto px-4">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      {/* Left Column (Text Content) */}
      <div>
        <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
          <span className="text-primary font-semibold">Professional Certification</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
          Complete Java Programming Mastery
        </h1>

        <p className="text-lg text-muted-foreground mb-8">
          Master Java from fundamentals to full-stack web development and build enterprise-grade applications.
        </p>

        <div className="flex flex-wrap gap-6 mb-8">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <span className="text-foreground">650+ Students Enrolled</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            <span className="text-foreground">Certificate Included</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Button
            size="lg"
            onClick={() => setIsEnrollmentOpen(true)}
            className="text-lg px-8"
          >
            Enroll Now
          </Button>

          <Button
            size="lg"
            className="text-lg px-8"
            onClick={() => {
              const link = document.createElement("a");
              link.href = "/java.doc";
              link.download = "SipnaTech-Java-Curriculum.doc";
              link.click();
            }}
          >
            Download Curriculum
          </Button>
        </div>
      </div>

      {/* Right Column (Image) */}
      <div className="relative">
        <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
          <img
            src={courseJava}
            alt="Java Programming Course"
            className="w-full h-full object-cover"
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
            <h2 className="text-3xl font-bold mb-6 text-foreground">Ready to Become a Java Developer?</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join 650+ students mastering Java and launch your career in software development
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
        courseName="Java Programming"
      />
      <EnrollmentDialog
        open={downloadDialogOpen}
        onOpenChange={setDownloadDialogOpen}
        courseName="Certified Data Science"
        isDownloadMode={true} // ✅ this enables automatic PDF download
      />
    <Footer />
    </>
  );
};

export default JavaProgrammingCourse;
