import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock, Award, Users } from "lucide-react";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import { useState } from "react";
import CourseNavigation from "@/components/CourseNavigation";
const CyberSecurityCourse = () => {
  const [enrollOpen, setEnrollOpen] = useState(false);
  const coursePrice = "₹42,000";

  return (
    <>
      <Helmet>
        <title>Cyber Security & Ethical Hacking Course | Sipnatech</title>
        <meta name="description" content="Master cyber security and ethical hacking. Learn penetration testing, network security, vulnerability assessment, and security best practices." />
      </Helmet>
      
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10">
         <Navbar />
        <CourseNavigation courseName="Cyber Security & Ethical Hacking " />
        
        <main className="container mx-auto px-4 py-24">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Cyber Security & Ethical Hacking
              </h1>
              <p className="text-xl text-muted-foreground mb-6">
                Master ethical hacking and penetration testing techniques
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
                Enroll Now 
              </Button>
            </div>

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
          </div>
        </main>

        <Footer />
      </div>

      <EnrollmentDialog 
        open={enrollOpen}
        onOpenChange={setEnrollOpen}
        courseName="Cyber Security & Ethical Hacking"
      />
    </>
  );
};

export default CyberSecurityCourse;
