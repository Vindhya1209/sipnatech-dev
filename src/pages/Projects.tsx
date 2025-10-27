import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SEO from "@/components/SEO";
import { GraduationCap, FileText, Rocket } from "lucide-react";

const Projects = () => {
  const academicProjects = [
    "Student Attendance Management System",
    "Online Examination Portal",
    "College Admission System",
    "Student Result Analysis Dashboard",
    "Library Management System"
  ];

  const ieeeProjects = [
    "AI-based Learning Recommendation System",
    "Face Recognition Attendance using Deep Learning",
    "Blockchain for Secure Student Credentials",
    "Emotion Detection during Online Learning",
    "NLP-based Smart Grading System"
  ];

  const realTimeProjects = [
    "LMS with Integrated Code Compiler",
    "AI Chatbot for Student Queries",
    "Corporate Training & Upskilling Platform",
    "Project Submission & Feedback Tracker",
    "Generative AI-based Course Recommendation"
  ];

  return (
    <>
      <SEO 
        title="Projects - Academic, IEEE & Industry | Sipnatech"
        description="Explore our comprehensive project offerings including Academic Projects, IEEE Research Projects, and Real-Time Industry Projects with cutting-edge technologies."
        keywords="academic projects, IEEE projects, industry projects, student projects, real-time projects, machine learning projects, AI projects"
      />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        
        {/* Hero Section */}
        <section className="pt-24 pb-12 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Projects</h1>
              <p className="text-lg text-muted-foreground">
                From Academic to Industry-Ready Projects - Build Your Portfolio with Real-World Experience
              </p>
            </div>
          </div>
        </section>

        {/* Projects Tabs Section */}
        <section className="py-12 flex-1">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="academic" className="w-full animate-fade-in">
              <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 mb-8 h-auto">
                <TabsTrigger value="academic" className="flex items-center gap-2 py-3">
                  <GraduationCap className="w-5 h-5" />
                  Academic Projects
                </TabsTrigger>
                <TabsTrigger value="ieee" className="flex items-center gap-2 py-3">
                  <FileText className="w-5 h-5" />
                  IEEE Projects
                </TabsTrigger>
                <TabsTrigger value="realtime" className="flex items-center gap-2 py-3">
                  <Rocket className="w-5 h-5" />
                  Real-Time / Industry
                </TabsTrigger>
              </TabsList>

              {/* Academic Projects Tab */}
              <TabsContent value="academic">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <GraduationCap className="w-6 h-6 text-primary" />
                      Academic Projects
                    </CardTitle>
                    <CardDescription>
                      For students to apply theoretical knowledge and gain practical experience during coursework
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <p className="font-semibold mb-2">Purpose:</p>
                        <p className="text-muted-foreground">For students to apply theoretical knowledge and gain practical experience during coursework.</p>
                      </div>
                      
                      <div>
                        <p className="font-semibold mb-2">Level:</p>
                        <p className="text-muted-foreground">Beginner to Intermediate</p>
                      </div>

                      <div>
                        <p className="font-semibold mb-3">Examples:</p>
                        <ul className="space-y-2">
                          {academicProjects.map((project, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-primary mt-1">•</span>
                              <span className="text-muted-foreground">{project}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="font-semibold mb-2">Tech Stack:</p>
                        <div className="flex flex-wrap gap-2">
                          {["Python", "Java", "React.js", "MySQL", "Power BI"].map((tech) => (
                            <span key={tech} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* IEEE Projects Tab */}
              <TabsContent value="ieee">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-6 h-6 text-primary" />
                      IEEE Projects
                    </CardTitle>
                    <CardDescription>
                      Research-oriented projects based on IEEE papers — focuses on innovation, algorithms, and publication
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <p className="font-semibold mb-2">Purpose:</p>
                        <p className="text-muted-foreground">Research-oriented projects based on IEEE papers — focuses on innovation, algorithms, and publication.</p>
                      </div>
                      
                      <div>
                        <p className="font-semibold mb-2">Level:</p>
                        <p className="text-muted-foreground">Advanced (Final-year or M.Tech Level)</p>
                      </div>

                      <div>
                        <p className="font-semibold mb-3">Examples:</p>
                        <ul className="space-y-2">
                          {ieeeProjects.map((project, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-primary mt-1">•</span>
                              <span className="text-muted-foreground">{project}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="font-semibold mb-2">Tech Stack:</p>
                        <div className="flex flex-wrap gap-2">
                          {["Python", "Machine Learning", "TensorFlow", "Flask", "Blockchain", "OpenCV"].map((tech) => (
                            <span key={tech} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Real-Time / Industry Projects Tab */}
              <TabsContent value="realtime">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Rocket className="w-6 h-6 text-primary" />
                      Real-Time / Industry Projects
                    </CardTitle>
                    <CardDescription>
                      Hands-on, job-oriented projects solving real business or training problems
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <p className="font-semibold mb-2">Purpose:</p>
                        <p className="text-muted-foreground">Hands-on, job-oriented projects solving real business or training problems.</p>
                      </div>
                      
                      <div>
                        <p className="font-semibold mb-2">Level:</p>
                        <p className="text-muted-foreground">Advanced / Professional</p>
                      </div>

                      <div>
                        <p className="font-semibold mb-3">Examples:</p>
                        <ul className="space-y-2">
                          {realTimeProjects.map((project, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-primary mt-1">•</span>
                              <span className="text-muted-foreground">{project}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="font-semibold mb-2">Tech Stack:</p>
                        <div className="flex flex-wrap gap-2">
                          {["React.js", "Spring Boot", "Generative AI APIs", "AWS", "SQL"].map((tech) => (
                            <span key={tech} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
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
