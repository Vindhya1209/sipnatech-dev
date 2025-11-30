import { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Award, BookOpen, Users } from "lucide-react";
import heroImage from "@/assets/course-chatgpt-hero.jpg";
import CourseNavigation from "@/components/CourseNavigation";
const ChatGPTCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);

  
  // ✅ Handle automatic download after popup closes
  useEffect(() => {
    if (!downloadDialogOpen && shouldDownloadAfterClose) {
      const link = document.createElement("a");
      //link.href = "/courses/datascience/datascience-curriculum.pdf";
      link.href = "/datascience-curriculum.pdf"; // ✅ Path from public folder
      link.download = "DataScience-Curriculum.pdf";
      link.click();
      setShouldDownloadAfterClose(false);
    }
  }, [downloadDialogOpen, shouldDownloadAfterClose]);

  const highlights = [
    "Master ChatGPT from basics to advanced",
    "Learn GPT model evolution and architecture",
    "Advanced prompt engineering techniques",
    "Build ChatGPT-powered applications",
    "API integration and development",
    "Business automation and productivity",
    "Ethics and responsible AI practices",
    "Real-world capstone projects"
  ];

  const modules = [
    {
      title: "Introduction to ChatGPT",
      topics: ["What is ChatGPT", "GPT Model Evolution", "LLM Architecture", "Real-world Applications"]
    },
    {
      title: "Getting Started",
      topics: ["Accessing ChatGPT", "Interface Overview", "Custom Instructions", "ChatGPT Tools"]
    },
    {
      title: "Prompt Engineering",
      topics: ["Effective Prompts", "Few-shot Prompting", "Chain-of-thought", "Multi-turn Optimization"]
    },
    {
      title: "Advanced Usage",
      topics: ["Complex Tasks", "Multi-modal Inputs", "Custom GPTs", "Advanced Techniques"]
    },
    {
      title: "API & Integration",
      topics: ["OpenAI API", "Python/JavaScript Apps", "Function Calling", "RAG Integration"]
    },
    {
      title: "Building Applications",
      topics: ["Chatbots", "AI Tutors", "Writing Assistants", "Automation Tools"]
    },
    {
      title: "Business & Productivity",
      topics: ["Workflow Automation", "Marketing & HR", "Data Analytics", "Team Productivity"]
    },
    {
      title: "Ethics & Privacy",
      topics: ["Bias & Fairness", "Privacy Protection", "Responsible AI", "AI Regulations"]
    },
    {
      title: "Capstone Project",
      topics: ["Virtual Tutor", "Resume Analyzer", "Research Summarizer", "Support Chatbot"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>ChatGPT Course | ChatGPT Training | Sipnatech</title>
        <meta name="description" content="Master ChatGPT for business, content creation, and automation. Learn advanced prompting, API integration, and build custom AI applications." />
      </Helmet>

      <div className="min-h-screen bg-background">
         <Navbar />
        <CourseNavigation courseName="ChatGPT Mastery " />
        <WhatsAppButton />

        <section className="pt-16 pb-8 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                    ChatGPT Mastery 
                  </h1>
                  <p className="text-xl text-muted-foreground mb-8">
                    Master ChatGPT for AI-powered automation, application development, and business transformation
                  </p>
                  <div className="flex flex-wrap gap-4 mb-8">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="w-5 h-5" />
                      <span>450+ Students</span>
                    </div>
                    {/* <div className="flex items-center gap-2 text-muted-foreground">
                      <BookOpen className="w-5 h-5" />
                      <span>Live Online Classes</span>
                    </div> */}
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Award className="w-5 h-5" />
                      <span>Industry Certification</span>
                    </div>
                  </div>
                  {/* <Button size="lg" onClick={() => setEnrollmentOpen(true)}>
                    Enroll Now
                  </Button> */}
                  <div className="flex flex-wrap items-center gap-4">
                  <Button
                    size="lg"
                    className="text-lg px-8"
                    onClick={() => setEnrollmentOpen(true)}
                  >
                    Enroll Now
                  </Button>

                  {/* <Button
                    size="lg"
                    // variant="outline"
                    className="text-lg px-8"
                    onClick={() => setDownloadDialogOpen(true)}
                  >
                    Download Curriculum
                  </Button> */}
                </div>
                </div>
                <div className="relative">
                  <img 
                    src={heroImage} 
                    alt="ChatGPT AI" 
                    className="w-full h-auto rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Course Highlights */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Course Highlights</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <span className="text-muted-foreground">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Curriculum */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Course Curriculum</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {modules.map((module, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4">{module.title}</h3>
                    <ul className="space-y-2">
                      {module.topics.map((topic, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 ">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Master ChatGPT?</h2>
            <p className="text-xl mb-8 opacity-90">Transform your productivity and business with AI</p>
            <Button size="lg" variant="secondary" onClick={() => setEnrollmentOpen(true)}>
              Enroll Now
            </Button>
          </div>
        </section>

        <EnrollmentDialog 
          open={enrollmentOpen} 
          onOpenChange={setEnrollmentOpen}
          courseName="ChatGPT Mastery Course"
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

export default ChatGPTCourse;
