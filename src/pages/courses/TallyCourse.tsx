import { useState , useEffect} from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Award, BookOpen, Users } from "lucide-react";
import heroImage from "@/assets/course-tally-hero.jpg";
import CourseNavigation from "@/components/CourseNavigation";

const TallyCourse = () => {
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
    "Master Tally ERP 9 and Tally Prime",
    "Accounting fundamentals and GST",
    "Inventory management and billing",
    "Banking and reconciliation",
    "Payroll and statutory compliance",
    "TDS, TCS, and tax filing",
    "Financial statements and reports",
    "Industry-recognized certification"
  ];

  const modules = [
    {
      title: "Tally Fundamentals",
      topics: ["Introduction to Tally", "Company Creation", "Accounts Setup", "Masters Configuration"]
    },
    {
      title: "Accounting & Vouchers",
      topics: ["Voucher Entry", "Payment & Receipt", "Journal Entries", "Sales & Purchase"]
    },
    {
      title: "GST Implementation",
      topics: ["GST Configuration", "GST Invoicing", "GST Returns", "Input Tax Credit"]
    },
    {
      title: "Inventory Management",
      topics: ["Stock Items", "Stock Groups", "Godowns", "Stock Transfers"]
    },
    {
      title: "Banking & Payroll",
      topics: ["Banking Operations", "Reconciliation", "Payroll Processing", "Attendance Management"]
    },
    {
      title: "Reports & Compliance",
      topics: ["Financial Reports", "Balance Sheet", "P&L Statement", "TDS & Statutory Reports"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Advanced Tally Prime Course in Vijayawada</title>
        <meta name="description"
        // content="Master Tally ERP 9 and Tally Prime with GST, accounting, inventory management, and financial reporting. Get industry-ready certification."
         content="Learn Advanced Tally Prime, Financial Accounting, and GST at Vijayawada's top-rated institute. Hands-on projects and globally recognized certification."
         />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <CourseNavigation courseName=" Tally ERP" />
        <WhatsAppButton />

        <section className="pt-8 pb-4 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                    Tally ERP 
                  </h1>
                  <p className="text-xl text-muted-foreground mb-8">
                    Master Tally ERP 9 and Tally Prime for accounting, GST, inventory management, and financial reporting
                  </p>
                  <div className="flex flex-wrap gap-4 mb-8">
                    {/* <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-5 h-5" />
                      <span>3 Months</span>
                    </div> */}
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="w-5 h-5" />
                      <span>320+ Students</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Award className="w-5 h-5" />
                      <span>Industry Certification</span>
                    </div>
                  </div>
                  {/* <Button size="lg" onClick={() => setEnrollmentOpen(true)}>
                    Enroll Now
                  </Button> */}
                  <div className="flex flex-wrap items-center gap-4">
                  <Button
                    size="lg"
                    className="text-lg px-8"
                    onClick={() => setEnrollmentOpen(true)}
                  >
                    Enroll Now
                  </Button>

                  {/* <Button
                    size="lg"
                    // variant="outline"
                    className="text-lg px-8"
                    onClick={() => setDownloadDialogOpen(true)}
                  >
                    Download Curriculum
                  </Button> */}
                </div>
                </div>
                <div className="relative">
                  <img 
                    src={heroImage} 
                    alt="Tally ERP" 
                    className="w-full h-auto rounded-lg shadow-lg"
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
            <h2 className="text-3xl font-bold mb-4">Ready to Master Tally?</h2>
            <p className="text-xl mb-8 opacity-90">Become a certified Tally professional</p>
            <Button size="lg" variant="secondary" onClick={() => setEnrollmentOpen(true)}>
              Enroll Now
            </Button>
          </div>
        </section>

        <EnrollmentDialog 
          open={enrollmentOpen} 
          onOpenChange={setEnrollmentOpen}
          courseName="Tally Course"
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

export default TallyCourse;
