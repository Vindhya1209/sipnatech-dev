import { useState,useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Clock, BookOpen, Users, Award, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import PopularCourses from "@/components/PopularCourses";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import courseAiMl from "@/assets/course-ai-ml.jpg";
import { Helmet } from "react-helmet";

const AiMlCourse = () => {
  const [enrollDialogOpen, setEnrollDialogOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);
  
    // ✅ Handle automatic download after popup closes
      useEffect(() => {
        if (!downloadDialogOpen && shouldDownloadAfterClose) {
          const link = document.createElement("a");
          //link.href = "/courses/datascience/datascience-curriculum.pdf";
          link.href = "/datascience-ai-curriculum.pdf"; // ✅ Path from public folder
          link.download = "SipnaTech-DataScience-AI-Curriculum.pdf"; // optional custom name
          link.click();
          setShouldDownloadAfterClose(false);
        }
      }, [downloadDialogOpen, shouldDownloadAfterClose]);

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
        <title>Best AI and ML Course with Placement in Vijayawada</title>
        <meta name="description" content="Master AI and ML with the top-rated institute in Vijayawada. Job-oriented courses, 100% Placement Assistance, & Expert-led training. Enroll Now!" />
      </Helmet>

      <Navbar />
      <CourseNavigation courseName="AI & Machine Learning" />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-8 lg:py-16 bg-muted">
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
                  {/* <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="text-foreground">12 Weeks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <span className="text-foreground">10 Lessons</span>
                  </div> */}
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="text-foreground">483 Students</span>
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
        <section className="py-8 lg:py-16 bg-background">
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

        {/* Curriculum */}
        <section className="py-8 lg:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Course Curriculum
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Master AI and Machine Learning with our comprehensive modules
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 1: Python for AI & ML</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Advanced Python programming</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> NumPy and Pandas for data manipulation</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Matplotlib and Seaborn visualization</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Python libraries for ML</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 2: Machine Learning Fundamentals</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Supervised learning algorithms</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Unsupervised learning and clustering</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Model evaluation and validation</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Scikit-learn implementation</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 3: Deep Learning & Neural Networks</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Neural network architecture</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Convolutional Neural Networks (CNN)</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Recurrent Neural Networks (RNN)</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> TensorFlow and PyTorch</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 4: Natural Language Processing</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Text preprocessing and tokenization</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Sentiment analysis techniques</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Language models and transformers</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Named entity recognition</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 5: Computer Vision</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Image processing fundamentals</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Object detection and recognition</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Image segmentation techniques</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> OpenCV and advanced CV applications</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 6: AI Model Deployment</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Model deployment strategies</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> MLOps best practices</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Cloud deployment (AWS, Azure, GCP)</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Production model monitoring</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Learning Outcomes */}
        <section className="py-8 lg:py-16 bg-muted/30">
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
                    <Button size="lg" className="text-lg px-8" onClick={() => setEnrollDialogOpen(true)}>
                      Enroll Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Related Courses */}
      </main>

      
      
      <EnrollmentDialog 
        open={enrollDialogOpen} 
        onOpenChange={setEnrollDialogOpen}
        courseName="AI & Machine Learning"
       
      />
       <EnrollmentDialog
              open={downloadDialogOpen}
              onOpenChange={setDownloadDialogOpen}
              courseName="Certified Data Science"
              isDownloadMode={true} // ✅ this enables automatic PDF download
              onDownloadSuccess={() => setShouldDownloadAfterClose(true)} // ✅ trigger download flag
            />
            {/* <Footer /> */}
    </>
  );
};

export default AiMlCourse;
