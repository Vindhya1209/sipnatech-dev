import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { Clock, Users, Award, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import EnrollmentDialog from "@/components/EnrollmentDialog";

// ✅ Import the hero image
import azureDataEngineerImg from "@/assets/azure-data-engineer-course.jpg"; // make sure this exists in src/assets/

const AzureDataEngineerCourse = () => {
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);

  // ✅ Handle automatic download after popup closes or user closes dialog manually
  useEffect(() => {
    if (!downloadDialogOpen && shouldDownloadAfterClose) {
      const link = document.createElement("a");
      link.href = "_Azure Data Engineering Basics.pdf"; // ✅ Correct path from public folder
      link.download = "AzureDataEngineer-Curriculum.pdf";
      link.click();
      setShouldDownloadAfterClose(false);
    }
  }, [downloadDialogOpen, shouldDownloadAfterClose]);

  // ✅ Handle when dialog is manually closed (user clicks outside or presses X)
  // const handleDownloadDialogChange = (open: boolean) => {
  //   setDownloadDialogOpen(open);
  //   if (!open) {
  //     setShouldDownloadAfterClose(true); // download even if user didn’t submit
  //   }
  // };

  return (
    <>
      <Helmet>
        <title>Azure Data Engineer Training in Vijayawada | DP-203 Certification</title>
        <meta
          name="description"
          content="Master Azure Data Engineering (ADF, Databricks, Synapse) in Vijayawada. Industry Expert-led, 100% Job-focused training & DP-203 Certification prep. Enroll Now!"
        />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10">
        <Navbar />
        <CourseNavigation courseName="Azure Data Engineer" />

        <main>
          {/* ✅ Hero Section with Image */}
          <section className="relative py-8 lg:py-16 bg-muted rounded-2xl shadow-sm mb-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left: Text */}
              <div className="text-center lg:text-left px-4 animate-fade-in">
                <h1 className="text-4xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Azure Data Engineer
                </h1>

                <p className="text-xl text-muted-foreground mb-6">
                  Master end-to-end data engineering on Azure — from data ingestion
                  and transformation to analytics and machine learning integration.
                  Build scalable, secure, and optimized data solutions using Azure
                  Data Factory, Synapse Analytics, Databricks, and more.
                </p>

                <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
                  {/* <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <span>12 Weeks / 60 Hours</span>
                  </div> */}
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    <span>380+ Students</span>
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
                    src={azureDataEngineerImg}
                    alt="Azure Data Engineer Course"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Course Overview */}
          <div className="max-w-4xl mx-auto">
            <Card className="mb-8 animate-fade-in">
              <CardHeader>
                <CardTitle>Course Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Learn how to design, implement, and manage data solutions in
                  Azure. This course prepares you for the official Azure Data
                  Engineer certification and provides hands-on experience with
                  Azure Data Factory, Databricks, Synapse, Cosmos DB, and more.
                  You'll work on real-world projects and master ETL, pipeline
                  orchestration, and cloud data security best practices.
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
                    "Azure Data Fundamentals & Role of Data Engineer",
                    "Data Storage with Blob Storage & Data Lake",
                    "Data Processing using Azure Databricks & Data Factory",
                    "Building & Managing Data Pipelines (ETL/ELT)",
                    "Big Data Analytics using Azure Synapse Analytics",
                    "NoSQL Data Handling with Azure Cosmos DB",
                    "Data Security, Encryption & Compliance in Azure",
                    "Monitoring, Optimization, and Cost Management",
                    "Capstone Project: Real-world Data Pipeline Implementation",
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
                    module: "Module 1: Introduction to Azure Data Engineering",
                    desc: "Understand Azure data services, storage architecture, and data lifecycle.",
                  },
                  {
                    module: "Module 2: Azure Data Storage Solutions",
                    desc: "Blob Storage, Data Lake, security and replication strategies.",
                  },
                  {
                    module: "Module 3: Data Processing in Azure",
                    desc: "Azure Databricks, Data Factory, and real-time data processing.",
                  },
                  {
                    module: "Module 4: Designing Data Pipelines",
                    desc: "Building scalable and fault-tolerant pipelines for ingestion and transformation.",
                  },
                  {
                    module: "Module 5: Big Data & Analytics with Synapse",
                    desc: "Warehousing, data modeling, and analytics using Azure Synapse.",
                  },
                  {
                    module: "Module 6: Azure Cosmos DB & NoSQL",
                    desc: "Schema design, partitioning, and scaling in Cosmos DB.",
                  },
                  {
                    module: "Module 7: Data Security & Governance",
                    desc: "Identity, RBAC, encryption, and compliance in Azure data solutions.",
                  },
                  {
                    module: "Module 8: Monitoring & Optimization",
                    desc: "Monitoring pipelines, performance tuning, and cost management.",
                  },
                  {
                    module: "Module 9: Real-World Projects",
                    desc: "Practical projects simulating real enterprise data solutions.",
                  },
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
                  <li>• Data Analysts or Engineers looking to expand into Azure</li>
                  <li>• Developers interested in cloud-based data workflows</li>
                  <li>• Professionals preparing for Azure Data Engineer certification</li>
                  <li>• Anyone passionate about data and cloud computing</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>

      {/* Enrollment Dialogs */}
      <EnrollmentDialog
        open={enrollOpen}
        onOpenChange={setEnrollOpen}
        courseName="Azure Data Engineer"
      />
      <EnrollmentDialog
        open={downloadDialogOpen}
        onOpenChange={setDownloadDialogOpen}
        courseName="Azure Data Engineer"
        isDownloadMode={true}
        onDownloadSuccess={() => setShouldDownloadAfterClose(true)}
      />

      {/* <Footer /> */}
    </>
  );
};

export default AzureDataEngineerCourse;
