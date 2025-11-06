import { useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Award, BookOpen } from "lucide-react";
import CourseNavigation from "@/components/CourseNavigation";
const AICourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);

  const highlights = [
    "Comprehensive AI fundamentals and concepts",
    "Machine Learning algorithms and applications",
    "Deep Learning and Neural Networks",
    "Computer Vision and Image Processing",
    "Natural Language Processing basics",
    "AI model deployment and optimization",
    "Real-world AI project implementations",
    "Industry-standard tools and frameworks"
  ];

  const modules = [
    {
      title: "Introduction to Artificial Intelligence",
      topics: ["AI History and Evolution", "Types of AI", "AI Applications", "Ethics in AI"]
    },
    {
      title: "Machine Learning Fundamentals",
      topics: ["Supervised Learning", "Unsupervised Learning", "Regression & Classification", "Model Evaluation"]
    },
    {
      title: "Deep Learning & Neural Networks",
      topics: ["Artificial Neural Networks", "CNNs", "RNNs", "Transfer Learning"]
    },
    {
      title: "Computer Vision",
      topics: ["Image Processing", "Object Detection", "Face Recognition", "OpenCV Applications"]
    },
    {
      title: "Natural Language Processing",
      topics: ["Text Processing", "Sentiment Analysis", "Named Entity Recognition", "Text Classification"]
    },
    {
      title: "AI Tools & Frameworks",
      topics: ["TensorFlow", "PyTorch", "Keras", "Scikit-learn"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Artificial Intelligence Course | AI Training | Sipnatech</title>
        <meta name="description" content="Master Artificial Intelligence with comprehensive training in Vijayawada, Deep Learning, Computer Vision, and NLP. Industry-standard AI tools and real-world projects." />
      </Helmet>

      <div className="min-h-screen bg-background">
         <Navbar />
        <CourseNavigation courseName="AIS" />
        <WhatsAppButton />

        {/* Hero Section */}
        <section className="pt-24 pb-12 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Artificial Intelligence Course
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Master AI fundamentals, Machine Learning, Deep Learning, and build intelligent applications
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-5 h-5" />
                  <span>6 Months</span>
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
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your AI Journey?</h2>
            <p className="text-xl mb-8 opacity-90">Join thousands of students mastering Artificial Intelligence</p>
            <Button size="lg" variant="secondary" onClick={() => setEnrollmentOpen(true)}>
              Enroll Now
            </Button>
          </div>
        </section>

        <Footer />
        <EnrollmentDialog 
          open={enrollmentOpen} 
          onOpenChange={setEnrollmentOpen}
          courseName="Artificial Intelligence Course"
        />
      </div>
    </>
  );
};

export default AICourse;
