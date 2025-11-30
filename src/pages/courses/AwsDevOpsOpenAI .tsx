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
import courseAwsDevOps from "@/assets/AI-DevOps-Intro.webp"; // make sure you add this asset
import { Helmet } from "react-helmet";

const AwsDevOpsOpenAI = () => {
  const [enrollDialogOpen, setEnrollDialogOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
    const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);
  
    // ✅ Handle automatic download after popup closes
      useEffect(() => {
        if (!downloadDialogOpen && shouldDownloadAfterClose) {
          const link = document.createElement("a");
          //link.href = "/courses/datascience/datascience-curriculum.pdf";
          link.href = "/AWS DEVOPS.pdf"; // ✅ Path from public folder
          link.download = "SipnaTech-AWS DEVOPS.pdf"; // optional custom name
          link.click();
          setShouldDownloadAfterClose(false);
        }
      }, [downloadDialogOpen, shouldDownloadAfterClose]);

  const highlights = [
    {
      title: "AWS Cloud Infrastructure & Automation",
      description: "Deploy, manage and monitor cloud applications using AWS services and DevOps pipelines."
    },
    {
      title: "CI/CD & DevOps Toolchain",
      description: "Build and implement end-to-end CI/CD pipelines with CodeCommit, CodePipeline, CodeDeploy and more."
    },
    {
      title: "DevOps + AI Integration",
      description: "Integrate Open AI powered workflows and automation with AWS DevOps practices."
    },
    {
      title: "Infrastructure as Code (IaC)",
      description: "Use CloudFormation, CDK and other IaC tools to provision and maintain scalable AWS infrastructure."
    },
    {
      title: "Monitoring, Logging & AIOps",
      description: "Design monitoring and alerting solutions, apply AI operations to reduce manual tasks and optimize production systems."
    },
    {
      title: "Cost-Optimization & Best Practices",
      description: "Implement cost-efficient architectures along with DevOps and AI-driven optimisations."
    }
  ];

  const outcomes = [
    "Deploy and manage AWS cloud applications with DevOps pipelines",
    "Integrate AI workflows into DevOps processes on AWS",
    "Build IaC-driven, highly available and scalable systems",
    "Prepare for AWS DevOps roles and AI-enabled engineering roles",
    "Gain hands-on experience on real-world cloud + AI projects"
  ];

  return (
    <>
      <Helmet>
        <title>AWS DevOps Training in Vijayawada | Get Certified & Placed</title>
        <meta name="description" content="Master the AWS DevOps Course in Vijayawada with 100% placement assistance and real-time projects. Certified instructors. Enroll for a free demo today!" />
      </Helmet>

      <Navbar />
      <CourseNavigation courseName="AWS DevOps with Open AI" />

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
                  AWS DevOps with Open AI
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Master AWS DevOps and integrate Open AI powered workflows. Learn to deploy, manage and monitor cloud applications efficiently and intelligently.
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
                    {/* <Users classname="w-5 h-5 text-primary" /> */}
                    <span className="text-foreground">648 Students</span>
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
                    src={courseAwsDevOps}
                    alt="AWS DevOps with Open AI Course"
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
                Comprehensive training in AWS DevOps with AI integration.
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
        <section className="py-8 lg:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8 text-center">
                Learning Outcomes
              </h2>

              <Card className="border-border">
                <CardContent className="p-8">
                  <p className="text-muted-foreground mb-6">
                    By completing the AWS DevOps with Open AI program, you will gain:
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
                      Begin Your Cloud + DevOps + AI Career
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Master AWS DevOps with AI and step into high-demand engineering roles.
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
        courseName="AWS DevOps with Open AI"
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

export default AwsDevOpsOpenAI;
