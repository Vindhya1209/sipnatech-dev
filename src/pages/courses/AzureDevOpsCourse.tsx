import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { Clock, Users, Award, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import azureDevOpsImg from "@/assets/azure-devops-hero.png";

const AzureDevOpsCourse = () => {
  const [enrollOpen, setEnrollOpen] = useState(false);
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

  return (
    <>
      <Helmet>
        <title>Azure DevOps Training in Vijayawada | AZ-400 Certification & Placement</title>
        <meta
          name="description"
          content="Master Azure DevOps Engineer skills in Vijayawada. Get Job-Oriented AZ-400 Certification Training with 100% Placement Assistance and Real-Time Projects. Enroll now!"
        />
      </Helmet>

      <div className="min-h-screen bg-background ">
        <Navbar />
        <CourseNavigation courseName="Azure DevOps" />

        <main className="container mx-auto px-4 ">
          
            {/* Hero / Header Section */}
<section className="relative py-16 lg:py-24">
  <div className="container mx-auto px-4">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      {/* Left: Text */}
      <div className="text-center lg:text-left animate-fade-in">
        <h1 className="text-4xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          Azure DevOps
        </h1>

        <p className="text-xl text-muted-foreground mb-6">
          Develop end-to-end DevOps capabilities on Microsoft Azure — from version
          control to build pipelines, deployment automation, infrastructure as code,
          and monitoring. Ideal for cloud engineers and DevOps professionals.
        </p>

        <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <span>320+ Students</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            <span>Certificate</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
          <Button
            size="lg"
            className="text-lg px-8"
            onClick={() => setEnrollOpen(true)}
          >
            Enroll Now
          </Button>

          <Button
            size="lg"
            className="text-lg px-8"
            onClick={() => setDownloadDialogOpen(true)}
          >
            Download Curriculum
          </Button>
        </div>
      </div>

      {/* Right: Image */}
      <div className="relative">
        <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
          <img
            src={azureDevOpsImg}
            alt="Azure DevOps Course"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  </div>
</section>

            {/* Course Overview */}
            <Card className="mb-8 animate-fade-in">
              <CardHeader>
                <CardTitle>Course Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  This course covers the entire DevOps lifecycle on Azure. You’ll learn to manage version control, build and release pipelines, implement infrastructure as code, monitor and maintain applications, and work with real-world scenarios in Azure DevOps. :contentReference[oaicite:0]
                </p>
              </CardContent>
            </Card>

            {/* What You'll Learn */}
            <Card className="mb-8 animate-fade-in">
              <CardHeader>
                <CardTitle>What You'll Learn</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {[
                    "Introduction to Azure DevOps and DevOps Principles",
                    "Version Control & Branching with Azure Repos",
                    "Build & Release Pipelines in Azure Pipelines",
                    "Infrastructure as Code using ARM Templates & Terraform",
                    "Continuous Integration and Continuous Deployment (CI/CD)",
                    "Configuration Management & Containerization",
                    "Monitoring, Logging & Application Insights in Azure",
                    "Collaboration, Agile Practices & DevOps Culture",
                    "Final Project: End-to-end Azure DevOps Pipeline"
                  ].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-muted-foreground"
                    >
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Course Curriculum */}
            <Card className="mb-8 animate-fade-in">
              <CardHeader>
                <CardTitle>Course Curriculum</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    module: "Module 1: Introduction to DevOps & Azure",
                    desc: "Understand DevOps mindset, culture, and Microsoft Azure’s DevOps services."
                  },
                  {
                    module: "Module 2: Version Control & Azure Repos",
                    desc: "Learn Git, branching strategies and Azure Repos basics."
                  },
                  {
                    module: "Module 3: Build & Release Pipelines",
                    desc: "Create CI/CD pipelines using Azure Pipelines, automate builds and deployments."
                  },
                  {
                    module: "Module 4: Infrastructure as Code",
                    desc: "Implement ARM templates, Bicep or Terraform to manage infrastructure in Azure."
                  },
                  {
                    module: "Module 5: Configuration, Containers & Orchestration",
                    desc: "Use Docker, Kubernetes, configuration management and Azure Kubernetes Service (AKS)."
                  },
                  {
                    module: "Module 6: Monitoring & Logging",
                    desc: "Collect logs, use Application Insights, Azure Monitor and optimize performance."
                  },
                  {
                    module: "Module 7: DevOps Culture & Final Project",
                    desc: "Apply agile practices, collaborate and build a real-world pipeline as a capstone."
                  }
                ].map((item, idx) => (
                  <div key={idx}>
                    <h3 className="font-semibold mb-2">{item.module}</h3>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Who Should Enroll */}
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>Who Should Enroll</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• IT professionals and developers interested in DevOps workflows. </li>
                  <li>• Cloud engineers working with Azure looking to adopt CI/CD. </li>
                  <li>• Professionals wanting to automate infrastructure and deployments in Azure. </li>
                  <li>• Anyone aiming for a career in DevOps and Cloud operations. </li>
                </ul>
              </CardContent>
            </Card>
          
        </main>

        
      </div>

      <EnrollmentDialog
        open={enrollOpen}
        onOpenChange={setEnrollOpen}
        courseName="Azure DevOps"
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

export default AzureDevOpsCourse;
