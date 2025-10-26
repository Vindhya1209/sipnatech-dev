import { useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Award, BookOpen } from "lucide-react";

const GenAICourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);

  const highlights = [
    "Comprehensive Generative AI fundamentals",
    "Large Language Models (LLMs) mastery",
    "Text-to-Image generation techniques",
    "GPT models and applications",
    "Stable Diffusion and DALL-E",
    "Fine-tuning pre-trained models",
    "RAG (Retrieval Augmented Generation)",
    "Building AI-powered applications"
  ];

  const modules = [
    {
      title: "Introduction to Generative AI",
      topics: ["Gen AI Fundamentals", "Types of Generative Models", "Applications", "Ethics & Risks"]
    },
    {
      title: "Large Language Models",
      topics: ["Transformer Architecture", "GPT Models", "BERT & T5", "Model Fine-tuning"]
    },
    {
      title: "Text Generation",
      topics: ["Content Generation", "Chatbots", "Code Generation", "Creative Writing"]
    },
    {
      title: "Image Generation",
      topics: ["Stable Diffusion", "DALL-E", "Midjourney", "ControlNet"]
    },
    {
      title: "Advanced Techniques",
      topics: ["RAG Systems", "Vector Databases", "Prompt Engineering", "Model Deployment"]
    },
    {
      title: "Real-world Applications",
      topics: ["Building AI Apps", "API Integration", "LangChain", "Production Deployment"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Generative AI Course | Gen AI Training | Sipnatech</title>
        <meta name="description" content="Master Generative AI with training in LLMs, GPT models, Stable Diffusion, and build AI-powered applications. Learn RAG, prompt engineering and more." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <WhatsAppButton />

        {/* Hero Section */}
        <section className="pt-24 pb-12 bg-gradient-to-br from-primary/10 via-background to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Generative AI Course
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Master LLMs, GPT models, image generation, and build cutting-edge AI applications
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-5 h-5" />
                  <span>4 Months</span>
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
            <h2 className="text-3xl font-bold mb-4">Ready to Master Generative AI?</h2>
            <p className="text-xl mb-8 opacity-90">Build the next generation of AI applications</p>
            <Button size="lg" variant="secondary" onClick={() => setEnrollmentOpen(true)}>
              Enroll Now
            </Button>
          </div>
        </section>

        <Footer />
        <EnrollmentDialog 
          open={enrollmentOpen} 
          onOpenChange={setEnrollmentOpen}
          courseName="Generative AI Course"
          coursePrice="Contact for pricing"
        />
      </div>
    </>
  );
};

export default GenAICourse;
