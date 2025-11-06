import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock, Award, Users } from "lucide-react";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { useState } from "react";
import CourseNavigation from "@/components/CourseNavigation";
const SalesforceCourse = () => {
  const [enrollOpen, setEnrollOpen] = useState(false);

  return (
    <>
      <Helmet>
        <title>Salesforce Administrator & Developer Course | Sipnatech</title>
        <meta name="description" content="Become a certified Salesforce administrator and developer. Master CRM, automation, workflows, and Salesforce development." />
      </Helmet>
      
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10">
        <Navbar />
        <CourseNavigation courseName="Salesforce Administrator & Developer " />
        <main className="container mx-auto px-4 py-24">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-4xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Salesforce Administrator & Developer
              </h1>
              <p className="text-xl text-muted-foreground mb-6">
                Master Salesforce CRM and become a certified professional
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span>100 Hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span>Online & Offline</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  <span>Certificate</span>
                </div>
              </div>
              <Button size="lg" onClick={() => setEnrollOpen(true)} className="hover-scale">
                Enroll Now 
              </Button>
            </div>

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
          </div>
        </main>

        <Footer />
      </div>

      <EnrollmentDialog 
        open={enrollOpen}
        onOpenChange={setEnrollOpen}
        courseName="Salesforce Administrator & Developer"
      />
    </>
  );
};

export default SalesforceCourse;
