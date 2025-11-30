import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { Clock, Users, Award, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import azureDataBricksImg from "@/assets/azure-databricks.png"

const AzureDataBricksCourse = () => {
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);


  // ✅ Handle automatic download after popup closes
  useEffect(() => {
    if (!downloadDialogOpen && shouldDownloadAfterClose) {
      const link = document.createElement("a");
      //link.href = "/courses/datascience/datascience-curriculum.pdf";
      link.href = "/DataEngineering Course Syllabus With Databricks - Copy.docx.pdf"; // ✅ Path from public folder
      link.download = "AzureDataBricks-Curriculum.pdf";
      link.click();
      setShouldDownloadAfterClose(false);
    }
  }, [downloadDialogOpen, shouldDownloadAfterClose]);

  return (
    <>
      <Helmet>
        <title>Azure Databricks Training in Vijayawada | 100% Placement</title>
        <meta
          name="description"
          content="Master Azure Databricks with hands-on, real-time training in Vijayawada. Get certified by industry experts & secure 100% job placement. Enroll now!"
        />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10">
        <Navbar />
        <CourseNavigation courseName=" Azure Databricks" />

        <main className="container mx-auto">
            {/* Hero / Header Section */}
            <section className=" py-8 lg:py-16  ">
              <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  {/* Left: Text Section */}
                  <div className="text-center lg:text-left animate-fade-in">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                      Azure Data Bricks
                    </h1>

                    <p className="text-xl text-muted-foreground mb-6">
                      Unlock the true potential of data analytics and real-time processing using
                      Azure Databricks. Dive into Spark-based data engineering, streaming,
                      lakehouse architecture, and hands-on enterprise workflows.
                    </p>

                    <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
                      {/* <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-primary" />
                        <span>Duration TBD</span>
                      </div> */}
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        <span>320 Students</span>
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

                  {/* Right: Image Section */}
                  <div className="relative">
                    <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                      <img
                        src={azureDataBricksImg}
                        alt="Azure Data Bricks Course"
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
                  This comprehensive course covers everything you need to master Azure Databricks — from creating workspaces to building scalable streaming and batch pipelines with Spark, implementing lakehouse architecture, and delivering real-time analytics solutions. :contentReference[oaicite:1]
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
                    "Introduction to Azure Databricks and Workspace Setup",
                    "Working with Spark on Azure Databricks",
                    "Data Manipulation and Exploration with Databricks Notebooks",
                    "Structured Streaming and Real-Time Analytics",
                    "Lakehouse Architecture and Delta Tables",
                    "Performance Tuning & Optimization in Databricks",
                    "Building End-to-End Data Pipelines (Batch & Streaming)",
                    "Governance, Security & Enterprise Deployment",
                    "Final Project / Capstone in Azure Databricks"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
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
                    module: "Module 1: Introduction to Azure Databricks",
                    desc: "Overview of Databricks ecosystem and workspace setup. :contentReference[oaicite:2]{index=2}"
                  },
                  {
                    module: "Module 2: Spark & Data Engineering Fundamentals",
                    desc: "Use Spark, DataFrames, RDDs, notebooks for data engineering tasks."
                  },
                  {
                    module: "Module 3: Data Manipulation & Exploration",
                    desc: "Hands-on with data ingestion, transformation, exploration in Databricks."
                  },
                  {
                    module: "Module 4: Structured Streaming & Real-Time Analytics",
                    desc: "Learn streaming pipelines, real-time analytics using Databricks."
                  },
                  {
                    module: "Module 5: Lakehouse Architecture & Delta Tables",
                    desc: "Implement lakehouse patterns, working with Delta tables and optimization."
                  },
                  {
                    module: "Module 6: Performance Tuning & Production Workflows",
                    desc: "Optimize jobs, clusters, implement best practices in production."
                  },
                  {
                    module: "Module 7: Governance & Security in Databricks",
                    desc: "Security, data governance, and enterprise deployment strategies."
                  },
                  {
                    module: "Module 8: Capstone Project",
                    desc: "Work on a real-world project using Azure Databricks."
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
                  <li>• Data Engineers wanting to advance their Azure skills</li>
                  <li>• Cloud professionals working on streaming or real-time analytics</li>
                  <li>• Developers building lakehouse or big-data solutions on Azure</li>
                  <li>• Anyone interested in mastering Azure Databricks for enterprise use</li>
                </ul>
              </CardContent>
            </Card>
        </main>


      </div>

      <EnrollmentDialog
        open={enrollOpen}
        onOpenChange={setEnrollOpen}
        courseName="Azure Data Bricks"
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

export default AzureDataBricksCourse;
