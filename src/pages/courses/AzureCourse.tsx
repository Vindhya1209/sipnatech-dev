import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock, Award, Users } from "lucide-react";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { useState } from "react";

const AzureCourse = () => {
  const [enrollOpen, setEnrollOpen] = useState(false);
  const coursePrice = "₹35,000";

  return (
    <>
      <Helmet>
        <title>Microsoft Azure Cloud Platform Course | Sipnatech</title>
        <meta name="description" content="Master Microsoft Azure cloud platform. Learn Azure fundamentals, compute, storage, networking, and DevOps with hands-on projects." />
      </Helmet>
      
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10">
        <Navbar />
        
        <main className="container mx-auto px-4 py-24">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Microsoft Azure Cloud Platform
              </h1>
              <p className="text-xl text-muted-foreground mb-6">
                Master cloud computing with Microsoft Azure
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span>120 Hours</span>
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
                Enroll Now - {coursePrice}
              </Button>
            </div>

            <Card className="mb-8 animate-fade-in">
              <CardHeader>
                <CardTitle>Course Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Learn Microsoft Azure cloud platform from fundamentals to advanced concepts. Master Azure services including compute, storage, networking, databases, and DevOps. Get hands-on experience with real-world cloud solutions and prepare for Azure certification.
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
                    <span>Azure Fundamentals and Cloud Computing Concepts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Virtual Machines, App Services, and Container Services</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Azure Storage Solutions (Blob, File, Queue, Table)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Azure Networking and Virtual Networks (VNet)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Azure SQL Database and Cosmos DB</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Identity Management with Azure Active Directory</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Azure DevOps and CI/CD Pipelines</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Monitoring and Security Best Practices</span>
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
                  <h3 className="font-semibold mb-2">Module 1: Azure Fundamentals</h3>
                  <p className="text-muted-foreground text-sm">Cloud concepts, Azure architecture, resource management</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 2: Compute Services</h3>
                  <p className="text-muted-foreground text-sm">Virtual machines, scale sets, app services, containers</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 3: Storage Solutions</h3>
                  <p className="text-muted-foreground text-sm">Blob storage, file shares, data lakes, backup solutions</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 4: Networking</h3>
                  <p className="text-muted-foreground text-sm">VNets, load balancers, VPN gateway, application gateway</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 5: Database Services</h3>
                  <p className="text-muted-foreground text-sm">Azure SQL, Cosmos DB, database migration</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 6: Security & Identity</h3>
                  <p className="text-muted-foreground text-sm">Azure AD, RBAC, Key Vault, security center</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Module 7: Azure DevOps</h3>
                  <p className="text-muted-foreground text-sm">CI/CD pipelines, repos, boards, automation</p>
                </div>
              </CardContent>
            </Card>

            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>Who Should Enroll</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• IT Professionals seeking cloud expertise</li>
                  <li>• System Administrators and DevOps Engineers</li>
                  <li>• Developers building cloud applications</li>
                  <li>• Anyone preparing for Azure certification</li>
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
        courseName="Microsoft Azure Cloud Platform"
        coursePrice={coursePrice}
      />
    </>
  );
};

export default AzureCourse;
