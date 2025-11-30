import { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Award, BookOpen, Users } from "lucide-react";
import heroImage from "@/assets/course-genai-hero.jpg";
import CourseNavigation from "@/components/CourseNavigation";

const GenAICourse = () => {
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
    "Master ML, Deep Learning, and Generative AI",
    "Complete AI project lifecycle",
    "Neural Networks with TensorFlow and PyTorch",
    "CNNs for image processing and computer vision",
    "RNNs, LSTM, and NLP techniques",
    "GANs, VAEs, and diffusion models",
    "LLMs: GPT, Gemini, Claude, LLaMA",
    "Model deployment and MLOps practices"
  ];

  const modules = [
    {
      title: "Introduction to AI",
      topics: ["What is AI", "ML, DL, NLP, Computer Vision", "Real-world Applications", "AI Project Lifecycle"]
    },
    {
      title: "Machine Learning",
      topics: ["Supervised & Unsupervised Learning", "Data Preprocessing", "Feature Engineering", "Model Evaluation"]
    },
    {
      title: "Supervised Learning",
      topics: ["Linear & Logistic Regression", "Decision Trees & Random Forests", "SVM & KNN", "Gradient Boosting"]
    },
    {
      title: "Unsupervised Learning",
      topics: ["K-Means Clustering", "PCA", "Anomaly Detection", "Association Rules"]
    },
    {
      title: "Neural Networks & Deep Learning",
      topics: ["Perceptron & MLP", "Activation Functions", "Backpropagation", "TensorFlow & PyTorch"]
    },
    {
      title: "CNNs",
      topics: ["CNN Architecture", "Transfer Learning", "Image Classification", "Pretrained Models"]
    },
    {
      title: "RNNs & NLP",
      topics: ["LSTM & GRU", "Word Embeddings", "Attention Mechanism", "Sentiment Analysis"]
    },
    {
      title: "Generative AI Foundations",
      topics: ["VAE & GANs", "Diffusion Models", "Text-to-Image", "Prompt Engineering"]
    },
    {
      title: "Generative AI Applications",
      topics: ["LLMs: GPT, Gemini, Claude", "Text-to-Image Generation", "OpenAI API & LangChain", "AI Agents"]
    },
    {
      title: "Model Deployment & MLOps",
      topics: ["Model Serialization", "API Deployment", "CI/CD Pipelines", "MLflow & Docker"]
    },
    {
      title: "Ethics & Security",
      topics: ["Bias & Fairness", "Privacy & Security", "Responsible AI", "AI Regulations"]
    },
    {
      title: "Capstone Project",
      topics: ["End-to-End ML Pipeline", "GenAI Application", "Model Deployment", "Project Documentation"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Generative AI Course in Vijayawada: Prompt Engineering Training</title>
        <meta name="description" content="Master Gen AI & Prompt Engineering in Vijayawada! Hands-on LLM training with 100% placement support. Get certified and start your high-paying AI career. Enroll now!" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        
                <CourseNavigation courseName="GEN AI" />
        <WhatsAppButton />

        <section className="pt-24 pb-12 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl md:text-4xl font-bold mb-6 text-foreground">
                    Machine Learning, Deep Learning & Generative AI 
                  </h1>
                  <p className="text-xl text-muted-foreground mb-8">
                    Master ML, Deep Learning, and Generative AI - from fundamentals to LLMs, GANs, and production deployment
                  </p>
                  <div className="flex flex-wrap gap-4 mb-8">
                    {/* <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-5 h-5" />
                      <span>6 Months</span>
                    </div> */}
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="w-5 h-5" />
                      <span>480+ Students</span>
                    </div>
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
                    alt="Generative AI" 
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
        <section className="py-16 bg-muted ">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Master Generative AI?</h2>
            <p className="text-xl mb-8 opacity-90">Build the next generation of AI applications</p>
            <Button size="lg" variant="secondary" onClick={() => setEnrollmentOpen(true)}>
              Enroll Now
            </Button>
          </div>
        </section>

        <EnrollmentDialog 
          open={enrollmentOpen} 
          onOpenChange={setEnrollmentOpen}
          courseName="Generative AI Course"
        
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

export default GenAICourse;
