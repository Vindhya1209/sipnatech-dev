import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Clock, BookOpen, Users, Award, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import courseAiMl from "@/assets/course-ai-ml.jpg";
import { Helmet } from "react-helmet";

const AiMlCourse = () => {
  const highlights = [
    {
      title: "Python for AI & ML",
      description: "Master Python programming fundamentals and advanced libraries essential for AI and ML development."
    },
    {
      title: "Machine Learning Fundamentals",
      description: "Learn supervised, unsupervised learning, and key ML algorithms with practical implementations."
    },
    {
      title: "Deep Learning & Neural Networks",
      description: "Explore neural networks, CNNs, RNNs, and cutting-edge deep learning architectures."
    },
    {
      title: "Natural Language Processing",
      description: "Master NLP techniques for text analysis, sentiment analysis, and language models."
    },
    {
      title: "Computer Vision",
      description: "Learn image processing, object detection, and advanced computer vision applications."
    },
    {
      title: "AI Model Deployment",
      description: "Deploy AI models in production environments and learn MLOps best practices."
    }
  ];

  const outcomes = [
    "Deep understanding of AI and machine learning concepts",
    "Hands-on experience with TensorFlow, PyTorch, and scikit-learn",
    "Build and deploy production-ready AI models",
    "Work on real-world AI/ML projects",
    "Career-ready skills for AI/ML engineer roles"
  ];

  return (
    <>
      <Helmet>
        <title>AI & Machine Learning Course | Training Institute in Vijayawada - Sipnatech</title>
        <meta name="description" content="Master AI and Machine Learning with comprehensive training in Vijayawada. Learn deep learning, neural networks, NLP, and computer vision with hands-on projects." />
      </Helmet>

      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-16 lg:py-24 bg-gradient-to-br from-primary/5 via-background to-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
                  <span className="text-primary font-semibold">Professional Certification</span>
                </div>
                <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  AI & Machine Learning
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  The AI & Machine Learning program provides a deep understanding of artificial intelligence and machine learning concepts, preparing you for the future of technology and innovation.
                </p>
                
                <div className="flex flex-wrap gap-6 mb-8">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="text-foreground">12 Weeks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <span className="text-foreground">10 Lessons</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="text-foreground">483 Students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    <span className="text-foreground">All Levels</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-8">
                  <div>
                    <span className="text-3xl font-bold text-primary">₹32,999</span>
                    <span className="text-xl text-muted-foreground line-through ml-3">₹39,999</span>
                  </div>
                </div>

                <Button size="lg" className="text-lg px-8">
                  Enroll Now
                </Button>
              </div>

              <div className="relative">
                <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                  <img 
                    src={courseAiMl}
                    alt="AI & ML Course"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Course Highlights */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Course Highlights
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive curriculum covering the latest AI and ML technologies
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

        {/* Learning Outcomes */}
        <section className="py-16 lg:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8 text-center">
                Learning Outcomes
              </h2>
              
              <Card className="border-border">
                <CardContent className="p-8">
                  <p className="text-muted-foreground mb-6">
                    By completing this AI & Machine Learning program, you will gain:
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
                      Start Your AI Journey Today
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Join hundreds of students mastering AI and Machine Learning
                    </p>
                    <Button size="lg" className="text-lg px-8">
                      Enroll Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default AiMlCourse;
