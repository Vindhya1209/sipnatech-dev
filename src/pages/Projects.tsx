import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SEO from "@/components/SEO";
import { GraduationCap, FileText, Rocket, CheckCircle } from "lucide-react";

const Projects = () => {
  const academicProjects = [
    "Student Attendance Management System",
    "Online Examination Portal",
    "College Admission System",
    "Student Result Analysis Dashboard",
    "Library Management System",
  ];

  const ieeeProjects = [
    "AI-based Learning Recommendation System",
    "Face Recognition Attendance using Deep Learning",
    "Blockchain for Secure Student Credentials",
    "Emotion Detection during Online Learning",
    "NLP-based Smart Grading System",
  ];

  const realTimeProjects = [
    "LMS with Integrated Code Compiler",
    "AI Chatbot for Student Queries",
    "Corporate Training & Upskilling Platform",
    "Project Submission & Feedback Tracker",
    "Generative AI-based Course Recommendation",
  ];

  return (
    <>
      <SEO
        title="Projects - Academic, IEEE & Industry | Sipnatech"
        description="Explore Academic, IEEE, and Real-Time projects designed for students and professionals to gain real-world experience and technical excellence."
        keywords="academic projects, ieee projects, real-time projects, sipnatech, machine learning, ai, web development"
      />
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />

        {/* Hero Section */}
        <section className="pt-24 pb-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-foreground">
                <span className="text-primary">Our Projects</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Build your portfolio with innovative, real-world projects — from academic prototypes to full-scale industry implementations.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Tabs Section */}
        <section className="py-12 bg-background flex-1">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="academic" className="w-full animate-fade-in">
              {/* Tabs */}
              <TabsList className="flex flex-wrap justify-center gap-4 bg-transparent mb-12">
                <TabsTrigger
                  value="academic"
                  className="flex items-center gap-2 px-6 py-3 font-semibold rounded-full border border-border data-[state=active]:bg-primary data-[state=active]:text-white hover:bg-muted/90 transition-all"
                >
                  <GraduationCap className="w-5 h-5" />
                  Academic Projects
                </TabsTrigger>

                <TabsTrigger
                  value="ieee"
                  className="flex items-center gap-2 px-6 py-3 font-semibold rounded-full border border-border data-[state=active]:bg-primary data-[state=active]:text-white hover:bg-muted/90 transition-all"
                >
                  <FileText className="w-5 h-5" />
                  IEEE Projects
                </TabsTrigger>

                <TabsTrigger
                  value="realtime"
                  className="flex items-center gap-2 px-6 py-3 font-semibold rounded-full border border-border data-[state=active]:bg-primary data-[state=active]:text-white hover:bg-muted/90 transition-all"
                >
                  <Rocket className="w-5 h-5" />
                  Real-Time / Industry
                </TabsTrigger>
              </TabsList>

              {/* Tab Content */}
              {[
                {
                  value: "academic",
                  icon: <GraduationCap className="w-6 h-6 text-primary" />,
                  title: "Academic Projects",
                  description:
                    "Ideal for students applying theoretical knowledge to real-world scenarios. Gain practical exposure while learning.",
                  projects: academicProjects,
                  techStack: ["Python", "Java", "React.js", "MySQL", "Power BI"],
                  level: "Beginner to Intermediate",
                },
                {
                  value: "ieee",
                  icon: <FileText className="w-6 h-6 text-primary" />,
                  title: "IEEE Projects",
                  description:
                    "Research-based projects inspired by IEEE papers, emphasizing innovation, algorithms, and problem-solving.",
                  projects: ieeeProjects,
                  techStack: [
                    "Python",
                    "Machine Learning",
                    "TensorFlow",
                    "Flask",
                    "Blockchain",
                    "OpenCV",
                  ],
                  level: "Advanced / Research Level",
                },
                {
                  value: "realtime",
                  icon: <Rocket className="w-6 h-6 text-primary" />,
                  title: "Real-Time / Industry Projects",
                  description:
                    "Industry-aligned, job-oriented projects that solve real business problems and enhance your professional portfolio.",
                  projects: realTimeProjects,
                  techStack: [
                    "React.js",
                    "Spring Boot",
                    "Generative AI APIs",
                    "AWS",
                    "SQL",
                  ],
                  level: "Advanced / Professional",
                },
              ].map((tab, index) => (
                <TabsContent key={index} value={tab.value} >
                  <Card className="shadow-[var(--card-shadow)] mt-36 md:mt-10 hover:shadow-[var(--card-shadow-hover)] transition-all border-border rounded-2xl overflow-hidden">
                    <CardHeader className="bg-muted/30 p-6 ">
                      <CardTitle className="flex items-center gap-2 text-2xl font-bold">
                        {tab.icon}
                        {tab.title}
                      </CardTitle>
                      <CardDescription className="text-muted-foreground text-base mt-2">
                        {tab.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="p-8 space-y-8">
                      <div>
                        <p className="font-semibold mb-2 text-foreground">Level:</p>
                        <p className="text-muted-foreground">{tab.level}</p>
                      </div>

                      <div>
                        <p className="font-semibold mb-3 text-foreground">Examples:</p>
                        <ul className="grid sm:grid-cols-2 gap-2">
                          {tab.projects.map((project, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                              <span className="text-muted-foreground">{project}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="font-semibold mb-3 text-foreground">Tech Stack:</p>
                        <div className="flex flex-wrap gap-2">
                          {tab.techStack.map((tech, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 bg-muted/90 text-primary rounded-full text-sm font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
};

export default Projects;
