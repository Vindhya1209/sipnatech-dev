import { useState ,useEffect} from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Clock, Users, Award, BookOpen, TrendingUp, Target } from "lucide-react";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import CourseNavigation from "@/components/CourseNavigation";
import sixSigmaImg from "@/assets/sixsigma-black.webp"
const SixSigmaBlackBeltCourse = () => {
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);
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
    "Advanced DMAIC Methodology Implementation",
    "DFSS (Design for Six Sigma) - DMADV and IDOV",
    "Comprehensive Minitab Statistical Tool Training",
    "IASSC, TUV, or ASQ Certification",
    "Four days classroom + 15 days online training",
    "Hard copies of training materials",
    "Mock exams after each topic",
    "PDUs to claim PMI credentials",
    "Sipnatech is an Accredited TUV Training Partner"
  ];

  const curriculum = [
    {
      title: "Introduction to Lean Six Sigma",
      topics: [
        "Evolution and History of Six Sigma",
        "Lean Methodology and Principles",
        "Integration of Lean and Six Sigma",
        "Six Sigma Organizational Structure",
        "DMAIC vs DFSS Methodologies",
        "Introduction to Minitab and Statistical Analysis"
      ]
    },
    {
      title: "Define Phase",
      topics: [
        "Advanced Project Charter Development",
        "Voice of Customer (VOC) Analysis",
        "Critical to Quality (CTQ) Trees",
        "Stakeholder Management",
        "SIPOC and Process Mapping",
        "Project Selection and Prioritization"
      ]
    },
    {
      title: "Measure Phase",
      topics: [
        "Advanced Data Collection Strategies",
        "Measurement System Analysis (MSA)",
        "Gage R&R Studies",
        "Process Capability Analysis (Cp, Cpk, Pp, Ppk)",
        "Statistical Sampling Techniques",
        "Baseline Performance and Sigma Levels"
      ]
    },
    {
      title: "Analyze Phase",
      topics: [
        "Advanced Root Cause Analysis Techniques",
        "Multi-Vari Analysis",
        "Hypothesis Testing (t-tests, ANOVA, Chi-square)",
        "Correlation and Regression Analysis",
        "FMEA (Failure Mode and Effects Analysis)",
        "Value Stream Mapping and Analysis"
      ]
    },
    {
      title: "Improve Phase",
      topics: [
        "Design of Experiments (DOE) - Full and Fractional Factorial",
        "Response Surface Methodology",
        "Solution Generation and Selection",
        "Simulation and Modeling",
        "Implementation Planning and Risk Management",
        "Pilot Testing and Validation"
      ]
    },
    {
      title: "Control Phase",
      topics: [
        "Statistical Process Control (SPC)",
        "Control Charts (X-bar, R, S, p, np, c, u)",
        "Process Control Plans",
        "Mistake Proofing (Poka-Yoke)",
        "Standard Operating Procedures",
        "Sustaining the Gains and Continuous Improvement"
      ]
    },
    {
      title: "Design for Six Sigma (DFSS)",
      topics: [
        "DMADV (Design, Measure, Analyze, Design, Verify)",
        "IDOV (Identify, Design, Optimize, Validate)",
        "Quality Function Deployment (QFD)",
        "Robust Design and Taguchi Methods",
        "Tolerance Design"
      ]
    },
    {
      title: "Advanced Minitab Training",
      topics: [
        "Advanced Statistical Analysis",
        "DOE in Minitab",
        "Regression and Time Series Analysis",
        "Reliability and Survival Analysis",
        "Multivariate Analysis"
      ]
    }
  ];

  const careerPaths = [
    "Six Sigma Black Belt",
    "Quality Director",
    "Process Excellence Leader",
    "Operational Excellence Manager",
    "Lean Six Sigma Consultant",
    "Change Management Leader",
    "Continuous Improvement Manager",
    "Strategic Operations Manager"
  ];

  const features = [
    {
      title: "Hybrid Training Model",
      description: "Four days of intensive classroom training plus 15 days of online training, or both at one cost"
    },
    {
      title: "Industry Recognition",
      description: "Certification by IASSC through PeopleCert, TUV, or ASQ - globally recognized credentials"
    },
    {
      title: "Practical Approach",
      description: "Hands-on training with real-world projects and case studies"
    },
    {
      title: "Expert Instructors",
      description: "Learn from industry-leading Six Sigma trainers with proven expertise"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Lean Six Sigma Black Belt Training in Vijayawada | Sipnatech</title>
        <meta name="description" content="Advanced Lean Six Sigma Black Belt certification with DMAIC and DFSS methodologies. TUV accredited training partner. IASSC, TUV, or ASQ certification." />
      </Helmet>

      <Navbar />
<CourseNavigation courseName="  Lean Six Sigma Black Belt  " />
      <main className="flex-1">
       {/* Hero / Header Section */}
<section className="relative py-4 lg:py-8 bg-muted rounded-2xl shadow-sm mb-16">
  <div className="container mx-auto px-4">
    <div className="grid lg:grid-cols-2 gap-12 items-center">

      {/* Left: Text Section */}
      <div className="text-center lg:text-left animate-fade-in">
        <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
          <Award className="h-8 w-8 text-primary" />
          <span className="text-sm font-semibold text-primary uppercase tracking-wide">
            Advanced Quality Leadership
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          Lean Six Sigma Black Belt 
        </h1>

        <p className="text-xl text-muted-foreground mb-6">
          Master advanced Six Sigma concepts including DMAIC, DFSS methodologies, and
          statistical analysis to lead organizational transformation. Gain the skills
          to improve processes, enhance quality, and drive measurable results across teams.
        </p>

        <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-8">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <span>78+ Students Enrolled</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            <span>TUV Accredited Partner</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
          <Button
            size="lg"
            className="text-lg px-8"
            onClick={() => setIsEnrollmentOpen(true)}
          >
            Enroll Now
          </Button>

          {/* <Button
            size="lg"
            className="text-lg px-8"
            onClick={() => setDownloadDialogOpen(true)}
          >
            Download Curriculum
          </Button> */}
        </div>
      </div>

      {/* Right: Image Section */}
      <div className="relative">
        <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
          <img
            src={sixSigmaImg}
            alt="Lean Six Sigma Black Belt Certification Course"
            className="w-full h-full"
          />
        </div>
      </div>

    </div>
  </div>
</section>

        
        

        {/* Overview Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-6">Overview of Lean Six Sigma Black Belt</h2>
              <div className="prose max-w-none text-muted-foreground space-y-4">
                <p>
                  Sipnatech offers comprehensive Lean Six Sigma Black Belt certification and training for both individuals and corporate employees. Recognized as one of the best Lean Six Sigma trainers in the industry, our experts explain advanced Six Sigma concepts, starting with an introduction to Lean methodology.
                </p>
                <p>
                  The fundamental principle is that Lean and Six Sigma cannot be viewed in isolation. Both these "bodies of quality" complement each other, hence the program name - Lean Six Sigma. Participants gain exposure to various Lean Six Sigma tools used in the DMAIC (Design, Measure, Analyze, Improve, and Control) methodology.
                </p>
                <p>
                  We also provide comprehensive coverage of DFSS (Design for Six Sigma) methodologies such as DMADV (Design, Measure, Analyze, Design, Verify) and IDOV (Identify, Design, Optimize, Validate). This helps participants clearly distinguish between DMAIC and DFSS approaches.
                </p>
                <p>
                  Aspirants are certified by the International Association for Six Sigma Certification (IASSC) through PeopleCert, TUV, or ASQ. Sipnatech is proud to be an Accredited TUV (German-based certification body) training partner.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <Target className="h-8 w-8 text-primary" />
                Key Features
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Highlights Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">Course Highlights</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Curriculum Section */}
        <section className="py-16 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <BookOpen className="h-8 w-8 text-primary" />
                Comprehensive Curriculum
              </h2>
              <div className="grid gap-6">
                {curriculum.map((module, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle>{module.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {module.topics.map((topic, topicIndex) => (
                          <li key={topicIndex} className="flex items-start gap-2">
                            <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <span>{topic}</span>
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

        {/* Career Paths Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-primary" />
                Career Opportunities
              </h2>
              <p className="text-muted-foreground mb-6">
                Lean Six Sigma Black Belt certification positions you for leadership roles in quality and operational excellence:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {careerPaths.map((career, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <Award className="h-6 w-6 text-primary" />
                        <span className="font-semibold">{career}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-secondary/10">
          <div className="container mx-auto px-4">
            <Card className="max-w-4xl mx-auto bg-muted">
              <CardHeader>
                <CardTitle className="text-3xl">Become a Six Sigma Black Belt Leader</CardTitle>
                <CardDescription className="text-primary-foreground/80 text-lg">
                  Join our advanced program and lead organizational transformation with Lean Six Sigma
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  size="lg" 
                  variant="secondary"
                  onClick={() => setIsEnrollmentOpen(true)}
                >
                  Enroll Now 
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <EnrollmentDialog 
        open={isEnrollmentOpen} 
        onOpenChange={setIsEnrollmentOpen}
        courseName="Lean Six Sigma Black Belt"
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
  );
};

export default SixSigmaBlackBeltCourse;
