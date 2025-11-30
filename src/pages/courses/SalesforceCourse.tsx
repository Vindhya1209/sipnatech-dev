import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock, Award, Users } from "lucide-react";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { useState, useEffect } from "react";
import CourseNavigation from "@/components/CourseNavigation";
import salesforceImg from "@/assets/salesforce.jpg"
const SalesforceCourse = () => {
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);


  // ✅ Handle automatic download after popup closes
  useEffect(() => {
    if (!downloadDialogOpen && shouldDownloadAfterClose) {
      const link = document.createElement("a");
      //link.href = "/courses/datascience/datascience-curriculum.pdf";
      link.href = "/salesforce.pdf"; // ✅ Path from public folder
      link.download = "salesforce.pdf";
      link.click();
      setShouldDownloadAfterClose(false);
    }
  }, [downloadDialogOpen, shouldDownloadAfterClose]);

  return (
    <>
      <Helmet>
        <title>Best Salesforce Training in Vijayawada | Sipnatech</title>
        <meta name="description" content="et Job Oriented Salesforce Admin & Developer Training in Vijayawada. 100% Placement Assistance, Real-Time Projects, and Certification Support. Enroll for a free demo!" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10">
        <Navbar />
        <CourseNavigation courseName="Salesforce  " />
        <main className="container">
         
            {/* Hero / Header Section */}
            <section className="relative py-4 lg:py-8 ">
              <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                  {/* Left: Text Section */}
                  <div className="text-center lg:text-left animate-fade-in">
                    <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                      Salesforce 
                    </h1>

                    <p className="text-xl text-muted-foreground mb-6">
                      Master Salesforce CRM and become a certified Salesforce Administrator , Developer and Lightening.<br/>
                      Learn to customize, automate, and build powerful CRM applications that help organizations
                      streamline sales, service, and marketing processes.
                    </p>

                    <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        <span>350 Students</span>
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
                        src={salesforceImg}
                        alt="Salesforce Administrator and Developer Course"
                        className="w-full h-full"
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
                  Comprehensive Salesforce training covering both administrator and developer tracks. Learn to configure, customize, and develop on the world's #1 CRM platform. Master Salesforce fundamentals, automation, security, and development with hands-on projects preparing you for Salesforce certification.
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
                    <span>Salesforce Platform Fundamentals and Navigation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Data Model, Objects, and Relationships</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Security Model, Profiles, and Permission Sets</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Process Automation (Flows, Process Builder)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Apex Programming Language</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Visualforce and Lightning Web Components</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Integration and APIs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Reports, Dashboards, and Analytics</span>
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
                  <h3 className="font-semibold mb-2">Module 1: Salesforce Basics</h3>
                  <p className="text-muted-foreground text-sm">Platform overview, navigation, standard objects</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 2: Administration</h3>
                  <p className="text-muted-foreground text-sm">Data model, security, user management, customization</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 3: Automation</h3>
                  <p className="text-muted-foreground text-sm">Workflows, flows, approval processes, validation rules</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 4: Apex Development</h3>
                  <p className="text-muted-foreground text-sm">Apex syntax, triggers, classes, testing</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 5: UI Development</h3>
                  <p className="text-muted-foreground text-sm">Lightning components, Visualforce pages</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 6: Integration</h3>
                  <p className="text-muted-foreground text-sm">REST/SOAP APIs, third-party integrations</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 7: Analytics</h3>
                  <p className="text-muted-foreground text-sm">Reports, dashboards, Einstein Analytics</p>
                </div>
              </CardContent>
            </Card>

            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>Who Should Enroll</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• IT professionals seeking Salesforce expertise</li>
                  <li>• Business analysts and CRM specialists</li>
                  <li>• Developers wanting to learn Salesforce platform</li>
                  <li>• Anyone preparing for Salesforce certification</li>
                </ul>
              </CardContent>
            </Card>
          
        </main>

      </div>

      <EnrollmentDialog
        open={enrollOpen}
        onOpenChange={setEnrollOpen}
        courseName="Salesforce Administrator & Developer"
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

export default SalesforceCourse;
