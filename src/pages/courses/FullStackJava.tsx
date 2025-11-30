// FullStackJava.tsx
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Users, Award, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import CourseNavigation from "@/components/CourseNavigation";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import javaImage from "@/assets/fullstackjava.png";
import { Helmet } from "react-helmet";

/*
  Curriculum source: Java Full Stack syllabus (uploaded by user).
  File reference: :contentReference[oaicite:1]{index=1}
*/

const FullStackJava = () => {
  const [enrollDialogOpen, setEnrollDialogOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);

  useEffect(() => {
    if (!downloadDialogOpen && shouldDownloadAfterClose) {
      const link = document.createElement("a");
      link.href = "/java_full_stack_syllabus.docx";
      link.download = "SipnaTech-FullStack-Java-Syllabus.docx";
      link.click();
      setShouldDownloadAfterClose(false);
    }
  }, [downloadDialogOpen, shouldDownloadAfterClose]);

  const highlights = [
    {
      title: "Core + Advanced Java",
      description: "OOP, Collections, JDBC, Servlets, JSP, MVC, Multithreading."
    },
    {
      title: "Spring & Spring Boot",
      description: "REST APIs, JPA/Hibernate, DI, Spring Security with JWT."
    },
    {
      title: "Frontend Development",
      description: "HTML, CSS, JS (ES6), Bootstrap, React/Angular basics."
    },
    {
      title: "Database Management",
      description: "SQL, joins, triggers, stored procedures, indexing."
    },
    {
      title: "DevOps Tools",
      description: "Maven/Gradle, JUnit, Postman, Docker basics."
    },
    {
      title: "Cloud Deployment",
      description: "Deploy Spring Boot apps on AWS / Render / Railway using Docker."
    }
  ];

  const outcomes = [
    "Build enterprise-level Java applications with Spring Boot",
    "Develop REST APIs using Spring MVC & Hibernate/JPA",
    "Create frontend with React/Angular and integrate APIs",
    "Deploy Java applications on cloud platforms",
    "Develop portfolio-level capstone projects"
  ];

  const curriculum = [
    {
      title: "Module 1: Introduction & Foundations",
      topics: [
        "SDLC & Web Architecture",
        "Client–Server Model",
        "Git & GitHub Basics",
        "IDE setup (Eclipse / IntelliJ)"
      ]
    },
    {
      title: "Module 2: Core Java",
      topics: [
        "Variables, Data Types, Operators",
        "OOP Concepts",
        "Arrays, Strings, Collections Framework",
        "Exception Handling",
        "File Handling, Multithreading"
      ]
    },
    {
      title: "Module 3: Advanced Java",
      topics: [
        "JDBC (Database Connectivity)",
        "Servlets & JSP",
        "JSTL, MVC Architecture"
      ]
    },
    {
      title: "Module 4: Database (SQL)",
      topics: [
        "MySQL / PostgreSQL Basics",
        "CRUD Queries",
        "Joins, Indexes, Views",
        "Stored Procedures & Triggers"
      ]
    },
    {
      title: "Module 5: Spring & Spring Boot",
      topics: [
        "IoC, Dependency Injection",
        "Spring MVC",
        "Spring Boot REST APIs",
        "Spring Data JPA & Hibernate",
        "Spring Security + JWT"
      ]
    },
    {
      title: "Module 6: Front-End Development",
      topics: [
        "HTML5, CSS3, Bootstrap",
        "JavaScript ES6",
        "React.js or Angular Basics"
      ]
    },
    {
      title: "Module 7: Full Stack Integration",
      topics: [
        "REST API integration",
        "CRUD with Frontend + Backend",
        "JWT Authentication"
      ]
    },
    {
      title: "Module 8: Tools & DevOps Basics",
      topics: [
        "Maven / Gradle",
        "JUnit Testing",
        "Postman",
        "Docker Basics"
      ]
    },
    {
      title: "Module 9: Cloud & Deployment",
      topics: [
        "Deploy Spring Boot App (AWS / Render / Railway)",
        "Docker Deployment"
      ]
    },
    {
      title: "Module 10: Final Project & Career Prep",
      topics: [
        "Capstone Full-Stack Project",
        "Resume Building & GitHub Portfolio",
        "Interview Questions & DSA Basics"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Full Stack Java Development | Sipnatech</title>
        <meta name="description" content="Master Core Java, Advanced Java, Spring Boot, SQL, React/Angular, DevOps & Cloud Deployment with real-world full-stack projects." />
      </Helmet>

      <Navbar />
      <CourseNavigation courseName="Full Stack Java Development" />

      <main>
        {/* Hero */}
        <section className="relative py-4 lg:py-8 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
                  <span className="text-primary font-semibold">Professional Certification</span>
                </div>

                <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                  Full Stack Java Development
                </h1>

                <p className="text-lg text-muted-foreground mb-8">
                  Become a full-stack Java developer by mastering backend (Spring Boot), frontend (React/Angular), databases, DevOps, and deployment.
                </p>

                <div className="flex flex-wrap gap-6 mb-8">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="text-foreground">600+ Students</span>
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
                    Download Curriculum
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                  <img
                    src={javaImage}
                    alt="Full Stack Java Development"
                    className="w-full h-full "
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="py-8 lg:py-8 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Course Highlights
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Hands-on full-stack Java development with industry-level practices.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {highlights.map((h, i) => (
                <Card key={i} className="border-border hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <CheckCircle className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{h.title}</h3>
                    <p className="text-muted-foreground">{h.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Curriculum */}
        <section className="py-8 lg:py-8 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Course Curriculum</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Full Stack Java syllabus structured for real-world development.  
                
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
        <section className="py-4 lg:py-8 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8 text-center">
                Learning Outcomes
              </h2>

              <Card className="border-border">
                <CardContent className="p-8">
                  <p className="text-muted-foreground mb-6">After completing this course, you will be able to:</p>

                  <div className="space-y-4">
                    {outcomes.map((o, i) => (
                      <div key={i} className="flex gap-3">
                        <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                        <p className="text-foreground">{o}</p>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-8" />

                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      Start Your Java Full Stack Journey
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Build real-world enterprise apps using Java, Spring Boot & modern frontend.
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
      </main>

      <EnrollmentDialog
        open={enrollDialogOpen}
        onOpenChange={setEnrollDialogOpen}
        courseName="Full Stack Java Development"
      />

      <EnrollmentDialog
        open={downloadDialogOpen}
        onOpenChange={setDownloadDialogOpen}
        courseName="Full Stack Java Development"
        isDownloadMode={true}
        onDownloadSuccess={() => setShouldDownloadAfterClose(true)}
      />
    </>
  );
};

export default FullStackJava;
