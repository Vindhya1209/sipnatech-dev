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
import courseDigitalMarketing from "@/assets/course-digital-marketing.jpg";
import { Helmet } from "react-helmet";

const DigitalMarketingCourse = () => {
  const [enrollDialogOpen, setEnrollDialogOpen] = useState(false);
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
      title: "SEO & SEM Mastery",
      description: "Master search engine optimization and marketing strategies to drive organic and paid traffic."
    },
    {
      title: "Social Media Marketing",
      description: "Learn to create engaging campaigns across Facebook, Instagram, LinkedIn, and Twitter."
    },
    {
      title: "AI-Powered Marketing Tools",
      description: "Leverage AI tools for content creation, analytics, and automation to scale your marketing."
    },
    {
      title: "Content Marketing Strategy",
      description: "Develop compelling content strategies that engage audiences and drive conversions."
    },
    {
      title: "Email Marketing & Automation",
      description: "Build effective email campaigns with automation tools to nurture leads and customers."
    },
    {
      title: "Analytics & ROI Measurement",
      description: "Master Google Analytics and marketing metrics to measure and optimize campaign performance."
    }
  ];

  const outcomes = [
    "Create and execute comprehensive digital marketing strategies",
    "Master AI-powered marketing tools and automation",
    "Run successful social media and PPC campaigns",
    "Analyze marketing data and optimize ROI",
    "Build a portfolio of real marketing campaigns"
  ];

  return (
    <>
      <Helmet>
        <title>Digital Marketing Course with AI Tools | Vijayawada | Sipnatech</title>
        <meta name="description" content="Get Job Ready! Advanced Digital Marketing Course with AI Tools & ChatGPT in Vijayawada. Practical Training, 100% Placement Support. Enroll Now!" />
      </Helmet>

      <Navbar />
      <CourseNavigation courseName="Digital Marketing with AI Tools" />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-3  bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
                  <span className="text-primary font-semibold">Professional Certification</span>
                </div>
                <h1 className="text-4xl lg:text-4xl font-bold text-foreground mb-6">
                  Digital Marketing With AI Tools
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Digital Marketing with AI Tools combines traditional marketing strategies with cutting-edge AI technology to create powerful, data-driven campaigns across digital platforms.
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
                    <span className="text-foreground">673 Students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    <span className="text-foreground">All Levels</span>
                  </div>
                </div>

                {/* <Button size="lg" className="text-lg px-8" onClick={() => setEnrollDialogOpen(true)}>
                  Enroll Now
                </Button> */}
                 <div className="flex flex-wrap items-center gap-4">
                                  <Button
                                    size="lg"
                                    className="text-lg px-8"
                                    onClick={() => setEnrollDialogOpen(true)}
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
                <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                  <img 
                    src={courseDigitalMarketing}
                    alt="Digital Marketing Course"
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
                Learn modern digital marketing strategies powered by AI technology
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
        <section className="py-16  bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Course Curriculum
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive digital marketing training with AI tools
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 1: SEO & SEM Mastery</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> On-page and off-page SEO</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Keyword research and analysis</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Google Ads and PPC campaigns</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Search engine ranking strategies</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 2: Social Media Marketing</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Platform-specific strategies (Facebook, Instagram, LinkedIn)</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Social media advertising</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Community management</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Social media analytics</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 3: AI-Powered Marketing Tools</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> AI content generation tools</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Marketing automation platforms</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> AI-driven customer insights</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Chatbots and conversational marketing</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 4: Content Marketing Strategy</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Content planning and strategy</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Blogging and copywriting</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Video marketing</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Content distribution channels</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 5: Email Marketing & Automation</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Email campaign design</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Marketing automation workflows</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Lead nurturing strategies</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> A/B testing and optimization</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 6: Analytics & ROI Measurement</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Google Analytics mastery</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Conversion tracking and attribution</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> ROI calculation and reporting</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Data-driven decision making</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Learning Outcomes */}
        <section className="lg:py-1 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8 text-center">
                Learning Outcomes
              </h2>
              
              <Card className="border-border">
                <CardContent className="p-8">
                  <p className="text-muted-foreground mb-6">
                    By completing the Digital Marketing with AI Tools program, you will gain:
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
                      Launch Your Marketing Career
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Master digital marketing with AI tools and start driving results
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
        courseName="Digital Marketing With AI Tools"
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

export default DigitalMarketingCourse;
