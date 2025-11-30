// FullStackWebDevelopment.tsx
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
import webImage from "@/assets/full-stack-web.jpg"; // <- add this image in your assets
import { Helmet } from "react-helmet";

/*
  Curriculum source: Web Development Full Stack syllabus (uploaded by user). 
  See file reference: :contentReference[oaicite:1]{index=1}
*/

const FullStackWebDevelopment = () => {
  const [enrollDialogOpen, setEnrollDialogOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);

  // Automatic download after dialog closes (change to public PDF path when ready)
  useEffect(() => {
    if (!downloadDialogOpen && shouldDownloadAfterClose) {
      const link = document.createElement("a");
      // Local uploaded file path (change to public URL or PDF in /public/ on deployment)
      link.href = "/web_full_stack_syllabus.docx";
      link.download = "SipnaTech-FullStack-Web-Syllabus.docx";
      link.click();
      setShouldDownloadAfterClose(false);
    }
  }, [downloadDialogOpen, shouldDownloadAfterClose]);

  const highlights = [
    {
      title: "HTML & CSS Mastery",
      description: "Semantic HTML, responsive layouts with Flexbox & Grid, Tailwind/Bootstrap basics."
    },
    {
      title: "Modern JavaScript (ES6+)",
      description: "DOM, fetch/async, modules, and building interactive UI."
    },
    {
      title: "React Frontend",
      description: "Components, hooks, routing, state management basics (Context/Redux intro)."
    },
    {
      title: "Node & Express Backend",
      description: "REST APIs, middleware, authentication (JWT), and file uploads."
    },
    {
      title: "Databases",
      description: "Relational (MySQL/Postgres) and NoSQL (MongoDB) CRUD and schema design."
    },
    {
      title: "Deployment & DevOps Basics",
      description: "Hosting on Vercel/Netlify, backend on Render/AWS/Railway, environment variables and Docker intro."
    }
  ];

  const outcomes = [
    "Build responsive, production-ready web apps (React + Node/Express)",
    "Design and interact with SQL & NoSQL databases",
    "Implement authentication and authorization (JWT)",
    "Deploy full-stack apps and use CI/CD basics",
    "Deliver portfolio projects like e-commerce and social apps"
  ];

  // Curriculum taken from uploaded syllabus. :contentReference[oaicite:2]{index=2}
  const curriculum = [
    {
      title: "Module 1: Fundamentals & Internet Basics",
      topics: [
        "How Internet Works, HTTP/HTTPS",
        "Client-Server Model, Web Architecture",
        "VS Code Setup, Git & GitHub Basics",
        "Browser Developer Tools"
      ]
    },
    {
      title: "Module 2: HTML5",
      topics: [
        "Semantic Tags, Forms, Validation",
        "Tables, Media, SEO basics",
        "Accessibility (a11y)",
        "Mini Projects: Resume, Landing Page"
      ]
    },
    {
      title: "Module 3: CSS3",
      topics: [
        "Selectors, Box Model, Positioning",
        "Flexbox, Grid, Responsive Design",
        "Animations, Transitions",
        "Bootstrap / Tailwind CSS",
        "Mini Projects: Portfolio, Product UI"
      ]
    },
    {
      title: "Module 4: JavaScript (ES6+)",
      topics: [
        "Variables, Functions, Loops",
        "Arrays, Objects, DOM Manipulation",
        "Events, Async/Await, Fetch API",
        "Local/Session Storage",
        "Mini Projects: Todo, Weather API App"
      ]
    },
    {
      title: "Module 5: Version Control & Build Tools",
      topics: [
        "Git & GitHub",
        "NPM/Yarn",
        "Webpack / Vite Basics"
      ]
    },
    {
      title: "Module 6: Frontend Framework (React.js Recommended)",
      topics: [
        "Components, Props, State, Hooks",
        "Routing, Forms, API Calls",
        "Context API / Redux Intro",
        "Mini Projects: Blog UI, E-Commerce UI"
      ]
    },
    {
      title: "Module 7: Backend Development (Node.js + Express)",
      topics: [
        "Node & Express Basics",
        "Routing, Middleware, REST API",
        "Authentication (JWT)",
        "File Upload, Security",
        "Mini Projects: Auth API, Notes API"
      ]
    },
    {
      title: "Module 8: Database",
      topics: [
        "MySQL/PostgreSQL or MongoDB",
        "CRUD, Schema/Models",
        "Aggregation Pipeline"
      ]
    },
    {
      title: "Module 9: Full Stack Integration",
      topics: [
        "React + Node + DB Connection",
        "Axios/Fetch, Auth Flow",
        "Full CRUD App"
      ]
    },
    {
      title: "Module 10: Testing & Tools",
      topics: [
        "Postman API Testing",
        "Jest/Mocha Basics",
        "Debugging"
      ]
    },
    {
      title: "Module 11: Deployment & DevOps Basics",
      topics: [
        "Frontend Hosting (Netlify/Vercel)",
        "Backend Hosting (Render/AWS/Railway)",
        "Environment Variables, Docker Intro"
      ]
    },
    {
      title: "Module 12: Projects & Career Prep",
      topics: [
        "Resume, LinkedIn, Portfolio",
        "Mock Interviews, GitHub Profile",
        "Capstone Projects: E-Commerce, Social App, Job Portal"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Full Stack Web Development | Sipnatech</title>
        <meta name="description" content="Full Stack Web Development: HTML, CSS, JS, React, Node.js, Databases, deployment and capstone projects." />
      </Helmet>

      <Navbar />
      <CourseNavigation courseName="Full Stack Web Development" />

      <main>
        {/* Hero */}
        <section className="relative py-8 lg:py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
                  <span className="text-primary font-semibold">Professional Certification</span>
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                  Full Stack Web Development
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  End-to-end web development program: frontend (React), backend (Node/Express), databases and deployment.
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
                    Download 
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                  <img
                    src={webImage}
                    alt="Full Stack Web Development Course"
                    className="w-full h-full object-cover"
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
                Practical, project-driven curriculum to launch your career as a full-stack developer.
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
        <section className="py-8 lg:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Course Curriculum</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Complete Full Stack Web Development syllabus 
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
                  <p className="text-muted-foreground mb-6">By completing this program, you will be able to:</p>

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
                    <h3 className="text-2xl font-bold text-foreground mb-4">Start Building Web Apps</h3>
                    <p className="text-muted-foreground mb-6">Project-based learning with mentorship and placement support.</p>
                    <Button size="lg" className="text-lg px-8" onClick={() => setEnrollDialogOpen(true)}>Enroll Now</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Add PopularCourses or other sections here if desired */}
      </main>

      <EnrollmentDialog
        open={enrollDialogOpen}
        onOpenChange={setEnrollDialogOpen}
        courseName="Full Stack Web Development"
      />

      <EnrollmentDialog
        open={downloadDialogOpen}
        onOpenChange={setDownloadDialogOpen}
        courseName="Full Stack Web Development"
        isDownloadMode={true}
        onDownloadSuccess={() => setShouldDownloadAfterClose(true)}
      />

      {/* Footer commented like original files; uncomment if you want Footer rendered */}
      {/* <Footer /> */}
    </>
  );
};

export default FullStackWebDevelopment;
