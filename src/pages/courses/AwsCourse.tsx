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
import courseAws from "@/assets/course-aws.jpg";
import { Helmet } from "react-helmet";

const AwsCourse = () => {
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
      title: "AWS Cloud Fundamentals",
      description: "Master core AWS services including EC2, S3, VPC, and IAM for building cloud infrastructure."
    },
    {
      title: "Architecture Design",
      description: "Learn to design scalable, reliable, and cost-effective architectures on AWS."
    },
    {
      title: "Security & Compliance",
      description: "Implement AWS security best practices and compliance frameworks for enterprise applications."
    },
    {
      title: "High Availability & Disaster Recovery",
      description: "Design fault-tolerant systems with auto-scaling and disaster recovery strategies."
    },
    {
      title: "Cloud Migration",
      description: "Plan and execute migrations from on-premises to AWS cloud infrastructure."
    },
    {
      title: "Cost Optimization",
      description: "Optimize AWS costs using best practices and cost management tools."
    }
  ];

  const outcomes = [
    "Design and deploy scalable AWS cloud solutions",
    "Implement security and compliance in AWS environments",
    "Architect highly available and fault-tolerant systems",
    "Prepare for AWS Solutions Architect certification",
    "Real-world cloud architecture projects"
  ];

  return (
    <>
      <Helmet>
        <title>AWS Solutions Architect Training in Vijayawada | Get Certified with 100% Placement</title>
        <meta name="description" content="Master AWS Solutions Architect Certification in Vijayawada! 🏆 Best-in-class, live project-based AWS Course. Enroll now for guaranteed job assistance and expert-led training." />
      </Helmet>

      <Navbar />
      <CourseNavigation courseName="AWS Solution Architect" />
      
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
                  AWS Solution Architect
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Master AWS cloud services and solutions. Learn to design and deploy scalable, highly available, and fault-tolerant systems on AWS infrastructure.
                </p>
                
                <div className="flex flex-wrap gap-6 mb-8">
                  {/* <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="text-foreground">10 Weeks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <span className="text-foreground">10 Lessons</span>
                  </div> */}
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="text-foreground">276 Students</span>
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
                    src={courseAws}
                    alt="AWS Course"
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
                Comprehensive training to become an AWS certified solutions architect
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
                Complete AWS Solutions Architect training path
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 1: AWS Cloud Fundamentals</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Introduction to AWS cloud computing</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> AWS Global Infrastructure</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Core AWS services (EC2, S3, VPC, IAM)</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> AWS Management Console</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 2: Architecture Design</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Designing scalable architectures</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Load balancing and auto-scaling</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Microservices architecture</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Cost-effective design patterns</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 3: Security & Compliance</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> AWS security best practices</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Identity and Access Management (IAM)</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Encryption and key management</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Compliance frameworks</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 4: High Availability & Disaster Recovery</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Fault-tolerant system design</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Backup and recovery strategies</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Multi-region deployments</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Business continuity planning</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 5: Cloud Migration</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Migration planning and strategies</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> AWS Migration Hub</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Database migration services</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Application modernization</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Module 6: Cost Optimization</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> AWS pricing models</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Cost monitoring and reporting</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Reserved instances and savings plans</li>
                    <li className="flex gap-2"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Resource optimization techniques</li>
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
                    By completing the AWS Solution Architect program, you will gain:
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
                      Begin Your Cloud Career
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Master AWS and become a certified solutions architect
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
        courseName="AWS Solution Architect"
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

export default AwsCourse;
