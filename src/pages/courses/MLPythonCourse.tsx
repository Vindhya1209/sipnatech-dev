import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, Users, Award, BookOpen } from "lucide-react";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { Helmet } from "react-helmet";

const MLPythonCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);
  const courseHighlights = [
    "Comprehensive Machine Learning algorithms",
    "Hands-on implementation with Python",
    "Scikit-learn, TensorFlow, and Keras",
    "Deep Learning fundamentals",
    "Model evaluation and optimization",
    "Real-world ML projects and case studies"
  ];

  const modules = [
    {
      title: "ML Fundamentals",
      topics: ["Introduction to ML", "Types of Learning", "Python for ML", "NumPy and Pandas"]
    },
    {
      title: "Supervised Learning",
      topics: ["Linear Regression", "Logistic Regression", "Decision Trees", "Random Forests"]
    },
    {
      title: "Unsupervised Learning",
      topics: ["K-Means Clustering", "Hierarchical Clustering", "PCA", "Anomaly Detection"]
    },
    {
      title: "Deep Learning Basics",
      topics: ["Neural Networks", "Activation Functions", "Backpropagation", "TensorFlow/Keras"]
    },
    {
      title: "Advanced ML Techniques",
      topics: ["Ensemble Methods", "SVM", "Feature Engineering", "Hyperparameter Tuning"]
    },
    {
      title: "Real-world Projects",
      topics: ["Predictive Analytics", "Image Classification", "Sentiment Analysis", "Recommendation Systems"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Machine Learning with Python Course in Vijayawada - Sipnatech</title>
        <meta name="description" content="Master Machine Learning with Python at Sipnatech Vijayawada. Learn algorithms, deep learning, and build real-world ML models with expert training." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <CourseNavigation courseName="ML with Python" />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Machine Learning with Python
                </h1>
                <p className="text-xl text-muted-foreground mb-6">
                  Implement powerful machine learning algorithms using Python
                </p>
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <span>5 Months</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    <span>550+ Students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    <span>Industry Certification</span>
                  </div>
                </div>
                <Button onClick={() => setEnrollmentOpen(true)} size="lg">
                  Enroll Now
                </Button>
              </div>
            </div>
          </section>

          {/* Course Highlights */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-8">Course Highlights</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {courseHighlights.map((highlight, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Curriculum */}
          <section className="py-16 bg-muted/50">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
                  <BookOpen className="h-8 w-8 text-primary" />
                  Course Curriculum
                </h2>
                <div className="grid gap-4">
                  {modules.map((module, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle>Module {index + 1}: {module.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="grid md:grid-cols-2 gap-2">
                          {module.topics.map((topic, topicIndex) => (
                            <li key={topicIndex} className="flex items-center gap-2">
                              <CheckCircle2 className="h-4 w-4 text-primary" />
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-4">Ready to Master Machine Learning?</h2>
                <p className="text-muted-foreground mb-6">
                  Join our ML with Python course and build intelligent systems
                </p>
                <Button onClick={() => setEnrollmentOpen(true)} size="lg">
                  Enroll Now
                </Button>
              </div>
            </div>
          </section>
        </main>
        
        <Footer />
        
        <EnrollmentDialog 
          open={enrollmentOpen}
          onOpenChange={setEnrollmentOpen}
          courseName="ML with Python"
          coursePrice="₹45,000"
        />
      </div>
    </>
  );
};

export default MLPythonCourse;
