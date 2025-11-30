import { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Award, BookOpen, Users } from "lucide-react";
import CourseNavigation from "@/components/CourseNavigation";
import roboticsMlImg from "@/assets/robotics.webp";

const RoboticsMLCourse = () => {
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

  const highlights = [
    "Robotics fundamentals and kinematics",
    "Robot Operating System (ROS)",
    "Machine learning for robotics",
    "Computer vision and object detection",
    "Path planning and navigation",
    "Reinforcement learning applications",
    "Autonomous systems development",
    "Real-world robotics projects"
  ];

  const modules = [
    {
      title: "Robotics Fundamentals",
      topics: ["Robot Architecture", "Kinematics", "Dynamics", "Actuators & Sensors"]
    },
    {
      title: "Robot Operating System",
      topics: ["ROS Basics", "Nodes & Topics", "Services", "Simulation with Gazebo"]
    },
    {
      title: "Computer Vision",
      topics: ["Image Processing", "Object Detection", "Feature Extraction", "OpenCV"]
    },
    {
      title: "Machine Learning for Robots",
      topics: ["Supervised Learning", "Classification", "Regression", "Neural Networks"]
    },
    {
      title: "Autonomous Navigation",
      topics: ["SLAM", "Path Planning", "Obstacle Avoidance", "Localization"]
    },
    {
      title: "Advanced Topics",
      topics: ["Reinforcement Learning", "Deep Learning", "Multi-robot Systems", "Real Projects"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Best Robotics & Machine Learning Course in Vijayawada</title>
        <meta name="description" //content="Master Robotics with Machine Learning, ROS, computer vision, and autonomous systems. Build intelligent robots." />
      content="Start your career in Robotics & AI! Enroll in our Machine Learning for Robotics course in Vijayawada. Real-time projects and expert trainers. Free Demo." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <CourseNavigation courseName="Robotics with ML " />
        <WhatsAppButton />

        {/* Hero / Header Section */}
        <section className="relative py-4 lg:py-8 bg-muted rounded-2xl shadow-sm mb-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              {/* Left: Text Section */}
              <div className="text-center lg:text-left animate-fade-in">
                <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Robotics with ML
                </h1>

                <p className="text-xl text-muted-foreground mb-6">
                  Master robotics and machine learning to build intelligent autonomous systems.
                  Learn how to integrate sensors, actuators, and AI-driven control systems
                  for real-world robotics applications using Python, ROS, and deep learning.
                </p>

                <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-5 h-5 text-primary" />
                    <span>260 Students</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Award className="w-5 h-5 text-primary" />
                    <span>Industry Certification</span>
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
                    src={roboticsMlImg}
                    alt="Robotics with Machine Learning Course"
                    className="w-full h-full"
                  />
                </div>
              </div>

            </div>
          </div>
        </section>


        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Course Highlights</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <span className="text-muted-foreground">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Course Curriculum</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {modules.map((module, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4">{module.title}</h3>
                    <ul className="space-y-2">
                      {module.topics.map((topic, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Build Intelligent Robots?</h2>
            <p className="text-xl mb-8 opacity-90">Create autonomous systems with AI and robotics</p>
            <Button size="lg" variant="secondary" onClick={() => setEnrollmentOpen(true)}>
              Enroll Now
            </Button>
          </div>
        </section>

        <EnrollmentDialog
          open={enrollmentOpen}
          onOpenChange={setEnrollmentOpen}
          courseName="Robotics with ML Course"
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

export default RoboticsMLCourse;
