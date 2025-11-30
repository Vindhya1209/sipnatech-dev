// FullStackPython.tsx
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Clock, BookOpen, Users, Award, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import PopularCourses from "@/components/PopularCourses";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import coursePython from "@/assets/fullstackpython.webp"; // add this image in your assets
import { Helmet } from "react-helmet";

/*
  Curriculum source: Full Stack Python syllabus (uploaded by user). 
  See file reference: :contentReference[oaicite:1]{index=1}
*/

const FullStackPython = () => {
  const [enrollDialogOpen, setEnrollDialogOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);

  // Automatic download after dialog closes (uses uploaded syllabus file path)
  useEffect(() => {
    if (!downloadDialogOpen && shouldDownloadAfterClose) {
      const link = document.createElement("a");
      // Local uploaded file path (change to public URL or PDF path as needed)
      link.href = "/PYTHON FULL STACK COURSE.pdf";
      link.download = "SipnaTech-FullStack-Python-Syllabus.docx";
      link.click();
      setShouldDownloadAfterClose(false);
    }
  }, [downloadDialogOpen, shouldDownloadAfterClose]);

  const highlights = [
    {
      title: "Python Fundamentals",
      description: "Core Python syntax, data types, control flow, functions, and file handling."
    },
    {
      title: "Advanced Python & OOP",
      description: "Object Oriented Programming, decorators, iterators, generators and modules."
    },
    {
      title: "Databases & ORM",
      description: "SQL and NoSQL basics, CRUD operations, and Django ORM usage."
    },
    {
      title: "Backend Development (Django/Flask)",
      description: "Build APIs, authentication, forms, and production-ready backend services."
    },
    {
      title: "Frontend Integration",
      description: "HTML/CSS/JS fundamentals, React basics and connecting frontend to APIs."
    },
    {
      title: "Projects & Career Support",
      description: "Capstone projects, GitHub portfolio, resume and interview preparation."
    }
  ];

  const outcomes = [
    "Build full-stack applications using Python, Django/Flask and React",
    "Design and interact with relational and NoSQL databases",
    "Create REST APIs with Django REST Framework",
    "Deploy production-ready applications and maintain code with Git",
    "Prepare a portfolio-ready capstone project for job interviews"
  ];

  // Curriculum derived from uploaded syllabus (see file). :contentReference[oaicite:2]{index=2}
  const curriculum = [
    {
      title: "Module 1: Python Fundamentals",
      topics: [
        "Introduction to Programming",
        "Python installation & setup",
        "Variables & Data Types",
        "Operators & Expressions",
        "Conditional Statements",
        "Loops",
        "Functions",
        "Exception Handling",
        "File Handling"
      ]
    },
    {
      title: "Module 2: Advanced Python",
      topics: [
        "OOP Concepts (Class, Object, Inheritance, Polymorphism, Encapsulation, Abstraction)",
        "Modules & Packages",
        "Decorators",
        "Iterators & Generators",
        "Virtual environments"
      ]
    },
    {
      title: "Module 3: Data Structures & Algorithms",
      topics: [
        "List, Tuple, Set, Dictionary",
        "Stack, Queue",
        "Searching Algorithms",
        "Sorting Algorithms",
        "Time Complexity (Big-O)"
      ]
    },
    {
      title: "Module 4: Database (SQL)",
      topics: [
        "MySQL/MongoDB Installation",
        "CRUD Operations",
        "Joins, Views, Indexes",
        "Stored Functions & Procedures"
      ]
    },
    {
      title: "Module 5: Backend Development (Django / Flask)",
      topics: [
        "Django MVT Architecture",
        "Models, Views, Templates",
        "URL Routing",
        "Django ORM",
        "Forms & Validation",
        "Authentication",
        "Django REST Framework (API)"
      ]
    },
    {
      title: "Module 6: Front-End Development",
      topics: [
        "HTML, CSS, JavaScript",
        "DOM manipulation",
        "Fetch API",
        "Bootstrap / Tailwind CSS",
        "React Basics (Optional)"
      ]
    },
    {
      title: "Module 7: Full Stack Integration",
      topics: [
        "React JS API Integration",
        "CRUD with Frontend & Backend"
      ]
    },
    {
      title: "Module 8: Tools & Version Control",
      topics: [
        "Git / GitHub",
        "VS Code / PyCharm",
        "Postman / API Testing Tools"
      ]
    },
    {
      title: "Module 9: Career & Projects",
      topics: [
        "Resume & LinkedIn Guide",
        "GitHub Portfolio",
        "Major Capstone Project"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Full Stack Python Development |Advanced Python Training in Vijayawada | Job Placement</title>
        <meta name="description" content="Master Advanced Python with our top-rated training in Vijayawada. 100% Placement Assurance, Live Projects, and Industry Expert Trainers. Enroll Now!" />
      </Helmet>

      <Navbar />
      <CourseNavigation courseName="Full Stack Python" />

      <main>
        {/* Hero Section */}
        <section className="relative py-8 lg:py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
                  <span className="text-primary font-semibold">Professional Certification</span>
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                  Full Stack Python Development
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Learn backend with Django/Flask, frontend with React, databases, deployments, and build production-ready applications.
                </p>

                <div className="flex flex-wrap gap-6 mb-8">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="text-foreground">800+ Students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    <span className="text-foreground">All Levels</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Button size="lg" className="text-lg px-8" onClick={() => setEnrollDialogOpen(true)}>
                    Enroll Now
                  </Button>
                  <Button
                    size="lg"
                    className="text-lg px-8"
                    onClick={() => setDownloadDialogOpen(true)}
                  >
                    Download
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                  <img
                    src={coursePython}
                    alt="Full Stack Python Course"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Course Highlights */}
        <section className="py-8 lg:py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Course Highlights
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                End-to-end full stack Python program covering backend, frontend and deployment.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {highlights.map((highlight, index) => (
                <Card key={index} className="border-border hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <CheckCircle className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">
                      {highlight.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {highlight.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Curriculum */}
        <section className="py-8 lg:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Course Curriculum
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Complete Full Stack Python training path 
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
              {curriculum.map((mod, idx) => (
                <Card key={idx} className="border-border">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-4">{mod.title}</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      {mod.topics.map((t, i) => (
                        <li key={i} className="flex gap-2">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Learning Outcomes */}
        <section className="py-4 lg:py-6 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8 text-center">
                Learning Outcomes
              </h2>

              <Card className="border-border">
                <CardContent className="p-8">
                  <p className="text-muted-foreground mb-6">
                    By completing the Full Stack Python program, you will gain:
                  </p>

                  <div className="space-y-4">
                    {outcomes.map((outcome, index) => (
                      <div key={index} className="flex gap-3">
                        <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                        <p className="text-foreground">{outcome}</p>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-8" />

                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      Begin Your Full Stack Journey
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Build projects, get mentorship, and prepare for job interviews.
                    </p>
                    <Button size="lg" className="text-lg px-8" onClick={() => setEnrollDialogOpen(true)}>
                      Enroll Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* You can place PopularCourses or other sections below */}
      </main>

      <EnrollmentDialog
        open={enrollDialogOpen}
        onOpenChange={setEnrollDialogOpen}
        courseName="Full Stack Python"
      />

      <EnrollmentDialog
        open={downloadDialogOpen}
        onOpenChange={setDownloadDialogOpen}
        courseName="Full Stack Python"
        isDownloadMode={true}
        onDownloadSuccess={() => setShouldDownloadAfterClose(true)}
      />

      {/* Footer left commented in original AWS file — uncomment if needed */}
      {/* <Footer /> */}
    </>
  );
};

export default FullStackPython;
 