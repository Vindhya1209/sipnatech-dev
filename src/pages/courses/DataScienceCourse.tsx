import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Clock, BookOpen, Users, Award, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import PopularCourses from "@/components/PopularCourses";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import courseDataScience from "@/assets/datasciene.latest.jpg";
import { Helmet } from "react-helmet";
import CourseQueryPopup from "@/components/CourseQueryPopup"; // ✅ your existing popup component

const DataScienceCourse = () => {
  const [enrollDialogOpen, setEnrollDialogOpen] = useState(false);
  const [showQueryPopup, setShowQueryPopup] = useState(false);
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
    {
      title: "Python Foundation",
      description: "Master Python programming with focus on data science essentials including Pandas, NumPy, Matplotlib, and Seaborn."
    },
    {
      title: "Data Science Foundation",
      description: "Learn data exploration, preprocessing, and visualization using Python libraries with hands-on projects."
    },
    {
      title: "Machine Learning Introduction",
      description: "Understand supervised and unsupervised learning, key algorithms, and model evaluation metrics."
    },
    {
      title: "Machine Learning Expert",
      description: "Deep dive into advanced algorithms, neural networks, deep learning techniques, and model optimization."
    },
    {
      title: "SQL & NoSQL",
      description: "Master data management with SQL for relational databases and NoSQL for unstructured data."
    },
    {
      title: "Power BI & Tableau",
      description: "Create interactive dashboards and advanced visualizations to communicate data insights effectively."
    }
  ];

  const outcomes = [
    "Essential skills in Python, data analysis, machine learning, and AI",
    "Proficiency in SQL, NoSQL, Power BI, and Tableau",
    "Ability to create data-driven models with actionable insights",
    "Hands-on experience with real-world data science projects",
    "Strong foundation for data-focused career roles"
  ];

  return (
    <>
      <Helmet>
        <title>Certified Data Science Course in Vijayawada | 100% Placement</title>
        <meta name="description" content="Get certified in Data Science in Vijayawada! Learn Python, ML, and AI with 100% placement support. Enroll at the Best Data Science Institute today!" />
      </Helmet>

      <Navbar />
      <CourseNavigation courseName="Certified Data Science" />
      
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
                  Certified Data Science
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Comprehensive foundation in data science, equipping you with essential skills to analyze and interpret complex data. Perfect for diving into data analytics, predictive modeling, and machine learning.
                </p>
                
                <div className="flex flex-wrap gap-6 mb-8">
                  {/* <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="text-foreground">120 Hours</span>
                  </div> */}
                  {/* <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <span className="text-foreground">32 Lessons</span>
                  </div> */}
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="text-foreground">527 Students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    <span className="text-foreground">All Levels</span>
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
                    alt="Data Science Course"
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
                A comprehensive curriculum designed to transform you into a skilled data scientist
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
                Detailed course modules covering all aspects of data science
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 1: Python Foundation</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Python syntax and data structures</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Working with Pandas, NumPy, Matplotlib, Seaborn</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> File handling and Jupyter Notebooks</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Error handling and debugging</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 2: Data Science Foundation</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Data exploration and preprocessing</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Statistical concepts and analysis</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Feature engineering and data wrangling</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Basic predictive modeling</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 3: Machine Learning Introduction</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Supervised and unsupervised learning</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Linear and logistic regression</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Decision trees, KNN, SVM algorithms</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Model evaluation metrics</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 4: Machine Learning Expert</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Ensemble methods (Random Forest, Gradient Boosting)</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Neural networks and deep learning (CNN, RNN)</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Hyperparameter tuning and optimization</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Real-world project implementation</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 5: SQL & NoSQL</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> SQL queries and database management</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> NoSQL databases for unstructured data</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Data manipulation and optimization</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Working with large datasets</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 6: Power BI & Tableau</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Creating interactive dashboards in Power BI</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Advanced visualizations with Tableau</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Data blending and storytelling</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Business intelligence reporting</li>
                  </ul>
                </CardContent>
              </Card>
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
                    By completing the Certified Data Scientist program, you will gain:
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

                  <div className="text-center bg-muted">
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      Take Charge of Your Career
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Enroll in the Certified Data Scientist program today and unlock your potential in the world of data science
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
        courseName="Certified Data Science"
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

export default DataScienceCourse;
