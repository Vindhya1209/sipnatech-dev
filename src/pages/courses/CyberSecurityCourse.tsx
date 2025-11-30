import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock, Award, Users } from "lucide-react";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { useState, useEffect } from "react";
import CourseNavigation from "@/components/CourseNavigation";
import cyberSecurityImg from "@/assets/Cyber-Security.jpeg"
const CyberSecurityCourse = () => {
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
  const coursePrice = "₹42,000";

  return (
    <>
      <Helmet>
        <title>Best CEH Training in Vijayawada with 100% Job Assistence</title>
        <meta name="description" content="Master Cyber Security & Ethical Hacking in Vijayawada. Get 100% Job Placement support, CEH certification training, and hands-on labs. Enroll today!" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10">
        <Navbar />
        <CourseNavigation courseName="Cyber Security & Ethical Hacking " />

        <main className="container mx-auto ">

          {/* Hero / Header Section */}
          <section className="bg-muted ">
            <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-2 gap-12 items-center">

                {/* Left: Text Section */}
                <div className="text-center lg:text-left animate-fade-in">
                  <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                    Cyber Security & Ethical Hacking
                  </h1>

                  <p className="text-xl text-muted-foreground mb-6">
                    Master ethical hacking, cybersecurity frameworks, and penetration testing techniques.
                    Learn how to secure systems, identify vulnerabilities, and defend against cyberattacks
                    through real-world labs and hands-on projects.
                  </p>

                  <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
                    <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <span>520+ Students</span>
          </div>
                    {/* <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <span>Online & Offline</span>
          </div> */}
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-primary" />
                      <span>Certificate</span>
                    </div>
                  </div>

                  {/* <Button
          size="lg"
          onClick={() => setEnrollOpen(true)}
          className="hover-scale text-lg px-8"
        >
          Enroll Now
        </Button> */}
                  <div className="flex flex-wrap items-center gap-4">
                    <Button
                      size="lg"
                      className="text-lg px-8"
                      onClick={() => setEnrollOpen(true)}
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

                {/* Right: Image Section */}
                <div className="relative">
                  <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                    <img
                      src={cyberSecurityImg}
                      alt="Cyber Security & Ethical Hacking Course"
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
                Comprehensive cyber security course covering ethical hacking, penetration testing, and security defense strategies. Learn to identify vulnerabilities, perform security assessments, and protect systems from cyber threats. Master industry-standard tools and techniques used by security professionals worldwide.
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
                  <span>Information Security Fundamentals and CIA Triad</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Footprinting and Reconnaissance Techniques</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Network Scanning and Enumeration</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Vulnerability Assessment and Penetration Testing</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Web Application Security and OWASP Top 10</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Wireless Network Security</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Social Engineering and Phishing</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Malware Analysis and Cryptography</span>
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
                <h3 className="font-semibold mb-2">Module 1: Security Fundamentals</h3>
                <p className="text-muted-foreground text-sm">Information security, types of attacks, security policies</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Module 2: Reconnaissance</h3>
                <p className="text-muted-foreground text-sm">Information gathering, OSINT, DNS enumeration</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Module 3: System Hacking</h3>
                <p className="text-muted-foreground text-sm">Password cracking, privilege escalation, covering tracks</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Module 4: Network Security</h3>
                <p className="text-muted-foreground text-sm">Sniffing, ARP poisoning, firewall evasion</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Module 5: Web Application Hacking</h3>
                <p className="text-muted-foreground text-sm">SQL injection, XSS, CSRF, security testing</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Module 6: Advanced Topics</h3>
                <p className="text-muted-foreground text-sm">Mobile security, IoT security, cloud security</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Module 7: Security Tools</h3>
                <p className="text-muted-foreground text-sm">Kali Linux, Metasploit, Burp Suite, Wireshark</p>
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle>Who Should Enroll</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Aspiring ethical hackers and security professionals</li>
                <li>• IT professionals wanting security expertise</li>
                <li>• Network administrators and system engineers</li>
                <li>• Anyone interested in cyber security career</li>
              </ul>
            </CardContent>
          </Card>

        </main>

      </div>

      <EnrollmentDialog
        open={enrollOpen}
        onOpenChange={setEnrollOpen}
        courseName="Cyber Security & Ethical Hacking"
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

export default CyberSecurityCourse;
