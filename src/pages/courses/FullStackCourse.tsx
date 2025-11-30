import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock, Award, Users } from "lucide-react";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { useState, useEffect } from "react";
import CourseNavigation from "@/components/CourseNavigation";
import mernStackImg from "@/assets/full-stack-mern.webp"
const FullStackCourse = () => {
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
        <title>Full Stack Development MERN Course | Sipnatech</title>
        <meta name="description" content="Become a full stack developer with MERN stack. Master MongoDB, Express, React, Node.js and build complete web applications." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10">
        <Navbar />
        <CourseNavigation courseName="Full Stack Development - MERN Stack " />

        <main className="container ">
          {/* <div className="max-w-4xl mx-auto"> */}
            {/* Hero / Header Section */}
            <section className="relative py-8 lg:py-16 bg-muted rounded-2xl shadow-sm mb-16">
              <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                  {/* Left: Text Section */}
                  <div className="text-center lg:text-left animate-fade-in">
                    <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                      Full Stack Development - MERN Stack
                    </h1>

                    <p className="text-xl text-muted-foreground mb-6">
                      Master modern web development with MongoDB, Express, React, and Node.js.
                      Learn how to design, build, and deploy scalable full-stack applications,
                      working on real-world projects from frontend to backend.
                    </p>

                    <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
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
                        src={mernStackImg}
                        alt="Full Stack Development - MERN Stack"
                        className="w-full h-full "
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <Card className="mb-8 animate-fade-in">
              <CardHeader>
                <CardTitle>Course Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Become a professional full stack developer with our comprehensive MERN stack course. Learn to build complete web applications from frontend to backend, including databases, APIs, and deployment. Master React for UI development, Node.js and Express for server-side logic, and MongoDB for data management.
                </p>
              </CardContent>
            </Card>

            <Card className="mb-8 animate-fade-in">
              <CardHeader>
                <CardTitle>What You'll Learn</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>HTML5, CSS3, JavaScript ES6+ Fundamentals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>React.js - Components, Hooks, State Management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Node.js and Express.js Backend Development</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>MongoDB Database Design and Operations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>RESTful API Development and Integration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Authentication and Authorization (JWT)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Version Control with Git and GitHub</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Deployment on Cloud Platforms (Heroku, AWS, Vercel)</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mb-8 animate-fade-in">
              <CardHeader>
                <CardTitle>Course Curriculum</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Module 1: Frontend Fundamentals</h3>
                  <p className="text-muted-foreground text-sm">HTML5, CSS3, responsive design, JavaScript basics</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 2: Advanced JavaScript</h3>
                  <p className="text-muted-foreground text-sm">ES6+, async programming, promises, fetch API</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 3: React.js Mastery</h3>
                  <p className="text-muted-foreground text-sm">Components, hooks, context, routing, state management</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 4: Node.js & Express</h3>
                  <p className="text-muted-foreground text-sm">Server setup, routing, middleware, error handling</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 5: MongoDB & Mongoose</h3>
                  <p className="text-muted-foreground text-sm">Database design, CRUD operations, relationships</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 6: Full Stack Integration</h3>
                  <p className="text-muted-foreground text-sm">API development, authentication, file uploads</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 7: Deployment & DevOps</h3>
                  <p className="text-muted-foreground text-sm">Git, CI/CD, cloud deployment, production best practices</p>
                </div>
              </CardContent>
            </Card>

            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>Who Should Enroll</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Beginners wanting to start a career in web development</li>
                  <li>• Frontend developers looking to become full stack</li>
                  <li>• Backend developers wanting to learn modern frontend</li>
                  <li>• Anyone interested in building complete web applications</li>
                </ul>
              </CardContent>
            </Card>
          {/* </div> */}
        </main>

      </div>

      <EnrollmentDialog
        open={enrollOpen}
        onOpenChange={setEnrollOpen}
        courseName="Full Stack Development - MERN Stack"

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

export default FullStackCourse;
