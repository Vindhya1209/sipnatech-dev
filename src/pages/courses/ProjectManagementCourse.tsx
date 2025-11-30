import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, Users, Award, BookOpen } from "lucide-react";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { Helmet } from "react-helmet";
import projectManagementImg from "@/assets/pmp.webp"

const ProjectManagementCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);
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

  const courseHighlights = [
    "Project management methodologies (Agile, Waterfall, Scrum)",
    "PMP certification preparation",
    "Risk management and mitigation",
    "Stakeholder management techniques",
    "Project planning and execution tools",
    "Real-world project simulations"
  ];

  const modules = [
    {
      title: "Project Management Fundamentals",
      topics: ["PM Frameworks", "Project Lifecycle", "Stakeholder Management", "Project Charter"]
    },
    {
      title: "Planning & Scheduling",
      topics: ["Work Breakdown Structure", "Gantt Charts", "Critical Path Method", "Resource Planning"]
    },
    {
      title: "Agile & Scrum",
      topics: ["Agile Principles", "Scrum Framework", "Sprint Planning", "User Stories"]
    },
    {
      title: "Risk & Quality Management",
      topics: ["Risk Identification", "Risk Mitigation", "Quality Planning", "Quality Assurance"]
    },
    {
      title: "PM Tools & Software",
      topics: ["Microsoft Project", "JIRA", "Trello", "Asana"]
    },
    {
      title: "Leadership & Communication",
      topics: ["Team Building", "Conflict Resolution", "Communication Plans", "Project Reporting"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Project Management Course in Vijayawada | PMP Preparation - Sipnatech</title>
        <meta name="description" content="Master project management at Sipnatech Vijayawada. Learn Agile, Scrum, and PMP methodologies with hands-on training and certification preparation." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <CourseNavigation courseName="Project Management" />
        
        <main className="flex-1">
          {/* Hero Section */}
          
<section className="relative py-4 lg:py-8 bg-muted rounded-2xl shadow-sm mb-16">
  <div className="container mx-auto px-4">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      
      {/* Left: Text Section */}
      <div className="text-center lg:text-left animate-fade-in">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          Project Management Course
        </h1>

        <p className="text-xl text-muted-foreground mb-6">
          Master project management methodologies and lead successful projects.
          Gain expertise in Agile, Scrum, and PMP-aligned frameworks to plan,
          execute, and deliver projects efficiently with effective leadership skills.
        </p>

        <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-8">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <span>400+ Students</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            <span>PMP Preparation</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
          <Button
            size="lg"
            className="text-lg px-8"
            onClick={() => setEnrollmentOpen(true)}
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
            src={projectManagementImg}
            alt="Project Management Course"
            className="w-full h-full "
          />
        </div>
      </div>
    </div>
  </div>
</section>

     

          {/* Course Highlights */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-8">Course Highlights</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {courseHighlights.map((highlight, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Curriculum */}
          <section className="py-16 bg-muted/50">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
                  <BookOpen className="h-8 w-8 text-primary" />
                  Course Curriculum
                </h2>
                <div className="grid gap-4">
                  {modules.map((module, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle>Module {index + 1}: {module.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="grid md:grid-cols-2 gap-2">
                          {module.topics.map((topic, topicIndex) => (
                            <li key={topicIndex} className="flex items-center gap-2">
                              <CheckCircle2 className="h-4 w-4 text-primary" />
                              {topic}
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

          {/* CTA Section */}
          <section className="py-16 bg-muted">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-4">Ready to Lead Projects?</h2>
                <p className="text-muted-foreground mb-6">
                  Join our Project Management course and become a certified project manager
                </p>
                <Button onClick={() => setEnrollmentOpen(true)} size="lg">
                  Enroll Now
                </Button>
              </div>
            </div>
          </section>
        </main>
        
        
        <EnrollmentDialog 
          open={enrollmentOpen}
          onOpenChange={setEnrollmentOpen}
          courseName="Project Management"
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
    </>
  );
};

export default ProjectManagementCourse;
