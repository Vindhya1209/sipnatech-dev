import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock, Award, Users } from "lucide-react";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { useState, useEffect } from "react";
import CourseNavigation from "@/components/CourseNavigation";
import softwareTestingImg from "@/assets/testing.webp"
const TestingCourse = () => {
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);


  // ✅ Handle automatic download after popup closes
  useEffect(() => {
    if (!downloadDialogOpen && shouldDownloadAfterClose) {
      const link = document.createElement("a");
      //link.href = "/courses/datascience/datascience-curriculum.pdf";
      link.href = "/softwaretesting.pdf"; // ✅ Path from public folder
      link.download = "Software-Testing-Curriculum.pdf";
      link.click();
      setShouldDownloadAfterClose(false);
    }
  }, [downloadDialogOpen, shouldDownloadAfterClose]);

  return (
    <>
      <Helmet>
        <title>Manual & Automation Testing Training in Vijayawada</title>
        <meta name="description" content="Master Manual & Automation Testing (Selenium, JIRA, ISTQB) in Vijayawada. Get 100% Job Placement assistance & real-time projects. Enroll now!" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10">
        <Navbar />
        <CourseNavigation courseName=" Testing – Manual/Automation" />
        <main className="container">


          {/* Hero / Header Section */}
          <section className="relative py-4 lg:py-8 ">
            <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-2 gap-12 items-center">

                {/* Left: Text Section */}
                <div className="text-center lg:text-left animate-fade-in">
                  <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                    Software Testing
                  </h1>

                  <p className="text-xl text-muted-foreground mb-6">
                    Master manual and automated testing with Selenium, JUnit, TestNG, and QA best practices.
                    Learn to design robust test cases, execute automation scripts, and ensure high-quality software delivery
                    across web and mobile platforms.
                  </p>

                  <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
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

                {/* Right: Image Section */}
                <div className="relative">
                  <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                    <img
                      src={softwareTestingImg}
                      alt="Software Testing Manual and Automation Course"
                      className="w-full h-full object-cover"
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
                Comprehensive software testing course covering both manual and automated testing techniques. Master Selenium WebDriver for automation, learn testing frameworks, and understand quality assurance processes. Gain hands-on experience with real-world testing scenarios and industry-standard tools.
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
                  <span>Software Testing Fundamentals and SDLC</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Manual Testing Techniques and Test Case Design</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Selenium WebDriver with Java/Python</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Test Automation Frameworks (TestNG, JUnit)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>API Testing with Postman and REST Assured</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Performance Testing with JMeter</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>CI/CD Integration and Jenkins</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Bug Tracking and Test Management Tools</span>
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
                <h3 className="font-semibold mb-2">Module 1: Testing Fundamentals</h3>
                <p className="text-muted-foreground text-sm">SDLC, STLC, testing types, defect life cycle</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Module 2: Manual Testing</h3>
                <p className="text-muted-foreground text-sm">Test case design, execution, reporting, tools</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Module 3: Selenium WebDriver</h3>
                <p className="text-muted-foreground text-sm">Locators, assertions, waits, page object model</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Module 4: Test Frameworks</h3>
                <p className="text-muted-foreground text-sm">TestNG, data-driven testing, parameterization</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Module 5: API Testing</h3>
                <p className="text-muted-foreground text-sm">REST API, Postman, REST Assured automation</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Module 6: Advanced Topics</h3>
                <p className="text-muted-foreground text-sm">BDD with Cucumber, mobile testing, performance testing</p>
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle>Who Should Enroll</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Aspiring QA Engineers and Test Automation Engineers</li>
                <li>• Manual testers wanting to learn automation</li>
                <li>• Developers interested in test automation</li>
                <li>• IT graduates seeking career in software testing</li>
              </ul>
            </CardContent>
          </Card>
        </main>

      </div>

      <EnrollmentDialog
        open={enrollOpen}
        onOpenChange={setEnrollOpen}
        courseName="Software Testing Automation"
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

export default TestingCourse;
