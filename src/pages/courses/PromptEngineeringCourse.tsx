import { useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Award, BookOpen } from "lucide-react";
import heroImage from "@/assets/course-prompt-hero.jpg";
import CourseNavigation from "@/components/CourseNavigation";
const PromptEngineeringCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);

  const highlights = [
    "Master prompt engineering fundamentals",
    "Advanced prompting structures and techniques",
    "Chain-of-thought and tree-of-thought prompting",
    "Domain-specific prompt design",
    "Prompt optimization and evaluation",
    "Developer-focused API integration",
    "Ethical and responsible prompting",
    "Real-world GenAI projects"
  ];

  const modules = [
    {
      title: "Introduction",
      topics: ["What is Prompt Engineering", "LLM Types", "Prompt Interpretation", "Traditional vs Prompt Programming"]
    },
    {
      title: "Effective Prompting",
      topics: ["Anatomy of a Prompt", "Role & Context Design", "Role-based Prompting", "Temperature & Tokens"]
    },
    {
      title: "Prompt Structures",
      topics: ["Few-shot & Zero-shot", "Chain-of-thought", "Tree-of-thought", "ReAct Prompting"]
    },
    {
      title: "Advanced Design Patterns",
      topics: ["Multi-role Prompting", "Instruction-tuning", "Conditional Prompting", "Iterative Refinement"]
    },
    {
      title: "Domain-Specific",
      topics: ["Coding Prompts", "Data Science", "Education", "Marketing & Design"]
    },
    {
      title: "Evaluation & Optimization",
      topics: ["Quality Evaluation", "A/B Testing", "Error Analysis", "Prompt Compression"]
    },
    {
      title: "For Developers",
      topics: ["API-based Prompting", "Prompt Templates", "LLM Integration", "RAG & Vector DBs"]
    },
    {
      title: "Ethics & Security",
      topics: ["Bias Mitigation", "Prompt Injection", "Privacy Guidelines", "Ethical Frameworks"]
    },
    {
      title: "Capstone Project",
      topics: ["AI Tutor Bot", "Resume Analyzer", "Data Query Bot", "Prompt Library"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Prompt Engineering Course | AI Prompt Training | Sipnatech</title>
        <meta name="description" content="Master Prompt Engineering for AI models. Learn advanced techniques, optimization strategies, and build effective prompts for GPT-4, Claude, and more." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <CourseNavigation courseName="Prompt Engineering Course" />
        <WhatsAppButton />

        <section className="pt-24 pb-12 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl md:text-4xl font-bold mb-6 text-foreground">
                    Prompt Engineering Course
                  </h1>
                  <p className="text-xl text-muted-foreground mb-8">
                    Master the art of crafting effective prompts for AI models - from fundamentals to advanced techniques
                  </p>
                  <div className="flex flex-wrap gap-4 mb-8">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-5 h-5" />
                      <span>3 Months</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <BookOpen className="w-5 h-5" />
                      <span>Live Online Classes</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Award className="w-5 h-5" />
                      <span>Industry Certification</span>
                    </div>
                  </div>
                  <Button size="lg" onClick={() => setEnrollmentOpen(true)}>
                    Enroll Now
                  </Button>
                </div>
                <div className="relative">
                  <img 
                    src={heroImage} 
                    alt="Prompt Engineering" 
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
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Master Prompt Engineering?</h2>
            <p className="text-xl mb-8 opacity-90">Become an expert in crafting powerful AI prompts</p>
            <Button size="lg" variant="secondary" onClick={() => setEnrollmentOpen(true)}>
              Enroll Now
            </Button>
          </div>
        </section>

        <Footer />
        <EnrollmentDialog 
          open={enrollmentOpen} 
          onOpenChange={setEnrollmentOpen}
          courseName="Prompt Engineering Course"
        />
      </div>
    </>
  );
};

export default PromptEngineeringCourse;
