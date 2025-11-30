import { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { Clock, BookOpen, Users, Award, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import PopularCourses from "@/components/PopularCourses";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import courseDataScience from "@/assets/datascience-ai.png";

const DataScienceWithAI: React.FC = () => {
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
    { title: "Introduction to Data Science and AI", description: "Understand how data science is enhanced by AI including machine learning, deep learning and neural networks." },
    { title: "Data Collection & Preprocessing", description: "Learn how to extract, clean, normalize and engineer features from raw data for analysis." },
    { title: "Statistics & Probability for AI", description: "Basics of mean, variance, distributions, hypothesis testing and Bayesian inference for AI systems." },
    { title: "Machine Learning Fundamentals", description: "Supervised, unsupervised and reinforcement learning algorithms including linear regression, decision trees and clustering." },
    { title: "Deep Learning & Neural Networks", description: "Study network architecture, CNN for images, RNN for sequences using TensorFlow/PyTorch." },
    { title: "Advanced AI Techniques", description: "Explore NLP, sentiment detection, chatbots, computer vision, generative models and reinforcement learning." },
    { title: "AI in Action: Industry Applications", description: "See how AI is applied in healthcare, finance, retail, supply chain, predictive maintenance." },
    { title: "AI Model Deployment & Automation", description: "Deploy AI models using MLOps, Docker, Kubernetes, cloud and on-premises setups." },
    { title: "Ethics, Privacy & Future of AI", description: "Cover bias, equity, transparency, data privacy, security and future trends in artificial intelligence." },
    { title: "Capstone Project", description: "End-to-end hands-on project: problem definition, model development, deployment, and presentation." }
  ];

  const outcomes = [
    "Deep knowledge of AI and its application within data science",
    "Ability to independently run preprocessing, feature engineering and EDA workflows",
    "Proficiency with machine learning algorithms and evaluation metrics",
    "Know-how to deploy AI models utilizing modern tools and best practices",
    "Hands-on experience via a real-world capstone project across diverse industries"
  ];

  return (
    <>
      <Helmet>
        <title>Certified Data Science with AI Course in Vijayawada | Sipnatech</title>
        <meta
          name="description"
          content="Master Data Science and AI with our certified course in Vijayawada. 100% placement support, real-time projects, and expert training. Enroll for a free demo!"
        />
      </Helmet>

      <Navbar />
      <CourseNavigation courseName="Data Science with AI" />

      <main>
        {/* Hero Section */}
        <section className="relative py-8 lg:py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
                  <span className="text-primary font-semibold">Professional Certification</span>
                </div>
                <h1 className="text-4xl lg:text-4xl font-bold text-foreground mb-6">
                  Certified Data Science with AI
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  The Certified Data Scientist with AI program takes you beyond traditional data science by immersing you in the advanced world of Artificial Intelligence. You’ll learn to build intelligent systems that not only analyze data but recognize patterns, automate decisions, and create solutions for complex real-world challenges.
                </p>

                <div className="flex flex-wrap gap-6 mb-8">
                  {/* <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="text-foreground">24 Weeks</span>
                  </div> */}
                  {/* <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <span className="text-foreground">All Levels</span>
                  </div> */}
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="text-foreground">480 Students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    <span className="text-foreground">Certification Included</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Button
                    size="lg"
                    className="text-lg px-8"
                    onClick={() => setEnrollDialogOpen(true)}
                  >
                    Enroll Now
                  </Button>
                  <Button
                    size="lg"
                    // variant="outline"
                    className="text-lg px-8"
                    onClick={() => setDownloadDialogOpen(true)}
                  >
                    Download Curriculum
                  </Button>
                </div>

              </div>

              <div className="relative">
                <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                  <img
                    src={courseDataScience}
                    alt="Certified Data Science with AI Course"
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
                A comprehensive curriculum covering cutting-edge AI techniques within data science
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {highlights.map((hl, idx) => (
                <Card key={idx} className="border-border hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <CheckCircle className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{hl.title}</h3>
                    <p className="text-muted-foreground">{hl.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Course Curriculum */}
        <section className="py-8 lg:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Course Curriculum
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                A detailed breakdown of modules designed to make you job-ready
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              {[
                {
                  title: "Module 1: Python Foundation",
                  topics: [
                    "Python syntax, variables, and data structures",
                    "Libraries: Pandas, NumPy, Matplotlib, Seaborn",
                    "Data manipulation and visualization",
                    "File handling, loops, and functions",
                  ],
                },
                {
                  title: "Module 2: Data Science Foundation",
                  topics: [
                    "Data exploration and preprocessing",
                    "Handling missing values, encoding, scaling",
                    "Feature selection and transformation",
                    "Exploratory Data Analysis (EDA)",
                  ],
                },
                {
                  title: "Module 3: Machine Learning Introduction",
                  topics: [
                    "Supervised and unsupervised learning",
                    "Regression and classification algorithms",
                    "Model performance metrics",
                    "Introduction to clustering (K-Means, Hierarchical)",
                  ],
                },
                {
                  title: "Module 4: Machine Learning Expert",
                  topics: [
                    "Advanced algorithms (Random Forest, XGBoost, SVM)",
                    "Hyperparameter tuning",
                    "Deep Learning fundamentals",
                    "Neural networks and model optimization",
                  ],
                },
                {
                  title: "Module 5: SQL & NoSQL",
                  topics: [
                    "Basics of relational databases and SQL queries",
                    "Joins, subqueries, aggregation",
                    "Working with MongoDB for unstructured data",
                    "Integrating Python with databases",
                  ],
                },
                {
                  title: "Module 6: Power BI & Tableau",
                  topics: [
                    "Data visualization principles",
                    "Creating dashboards in Power BI",
                    "Advanced analytics in Tableau",
                    "Storytelling with data and business insights",
                  ],
                },
              ].map((module, index) => (
                <Card key={index} className="border-border">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-4">{module.title}</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      {module.topics.map((topic, i) => (
                        <li key={i} className="flex gap-2">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Learning Outcomes */}
        <section className="py-4 lg:py-8 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8 text-center">
                Learning Outcomes
              </h2>

              <Card className="border-border">
                <CardContent className="p-8">
                  <p className="text-muted-foreground mb-6">
                    Upon completing this program you will gain:
                  </p>

                  <div className="space-y-4">
                    {outcomes.map((oc, i) => (
                      <div key={i} className="flex gap-3">
                        <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                        <p className="text-foreground">{oc}</p>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-8" />

                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      Take Charge of Your Career
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Enroll today and embark on your journey in data science and AI.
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

      </main>

     

      <EnrollmentDialog
        open={enrollDialogOpen}
        onOpenChange={setEnrollDialogOpen}
        courseName="Certified Data Science with AI"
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

export default DataScienceWithAI;
