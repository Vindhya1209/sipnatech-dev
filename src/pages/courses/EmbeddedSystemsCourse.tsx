import { useState , useEffect} from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Award, BookOpen, Users } from "lucide-react";
import heroImage from "@/assets/course-embedded-hero.jpg";
import CourseNavigation from "@/components/CourseNavigation";

const EmbeddedSystemsCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);
   const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
    const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);
  
    
    // ✅ Handle automatic download after popup closes
    useEffect(() => {
      if (!downloadDialogOpen && shouldDownloadAfterClose) {
        const link = document.createElement("a");
        //link.href = "/courses/datascience/datascience-curriculum.pdf";
        link.href = "/embedded course syllabus.docx"; // ✅ Path from public folder
        link.download = "embedded course syllabus.docx";
        link.click();
        setShouldDownloadAfterClose(false);
      }
    }, [downloadDialogOpen, shouldDownloadAfterClose]);

  const highlights = [
    "Understand embedded systems fundamentals",
    "Master microcontroller programming with C",
    "Work with Arduino, ESP32, and ESP8266",
    "GPIO, Timers, Interrupts, and PWM",
    "Interface with sensors and actuators",
    "Control motors (DC, Servo, Stepper)",
    "Hands-on projects with WOKWI simulator",
    "Build real embedded applications"
  ];

  const modules = [
    {
      title: "Embedded Systems Foundations",
      topics: ["Introduction to Embedded Systems", "Microcontroller vs Microprocessor", "C for Embedded Programming", "Development Tools"]
    },
    {
      title: "Microcontroller Programming",
      topics: ["Arduino Introduction", "ESP32/ESP8266 Basics", "GPIOs & Digital I/O", "Analog Input/Output"]
    },
    {
      title: "Advanced Features",
      topics: ["Timers & Counters", "Interrupts Handling", "PWM Generation", "WOKWI Simulator"]
    },
    {
      title: "Basic Electronics",
      topics: ["Active & Passive Elements (R,L,C)", "Transistors & Power Supply", "Different Types of Sensors", "Circuit Fundamentals"]
    },
    {
      title: "Sensors & Actuators",
      topics: ["Analog Sensors (LDR, Temperature)", "Digital Sensors (IR, Ultrasonic)", "Motors (DC, Servo, Stepper)", "Sensor Data Reading"]
    },
    {
      title: "Hands-on Projects - Arduino",
      topics: ["Blinking LED (GPIO)", "Button-controlled LED", "PWM LED Brightness Control", "Arduino Applications"]
    },
    {
      title: "Hands-on Projects - ESP8266",
      topics: ["ESP8266 Setup", "Wi-Fi Integration", "Sensor Projects", "IoT Applications"]
    },
    {
      title: "Hands-on Projects - ESP32",
      topics: ["ESP32 Programming", "Advanced Projects", "Bluetooth & Wi-Fi", "Real-world Applications"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Embedded Systems Training - Microcontroller & IoT Course VJA</title>
        <meta name="description" //content="Master Embedded Systems with ARM, RTOS, Embedded C, and device drivers. Build real-world embedded applications." />
      content="Top-rated Embedded Systems Institute in Vijayawada. Get certified in Microcontrollers, Embedded Linux, and Real-Time Projects. Free demo class available." />
      </Helmet>

      <div className="min-h-screen bg-background">
       <Navbar />
        <CourseNavigation courseName="Embedded Systems Course " />
        <WhatsAppButton />

        <section className="pt-16 pb-8 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl md:text-4xl font-bold mb-6 text-foreground">
                    Embedded Systems Course 
                  </h1>
                  <p className="text-xl text-muted-foreground mb-8">
                    Master embedded systems programming with Arduino, ESP32/ESP8266, sensors, actuators, and hands-on projects
                  </p>
                  <div className="flex flex-wrap gap-4 mb-8">
                    {/* <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-5 h-5" />
                      <span>6 Months</span>
                    </div> */}
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="w-5 h-5" />
                      <span>350+ Students</span>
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

                  <Button
                    size="lg"
                    // variant="outline"
                    className="text-lg px-8"
                    onClick={() => setDownloadDialogOpen(true)}
                  >
                    Download Curriculum
                  </Button>
                </div>
                </div>
                <div className="relative">
                  <img 
                    src={heroImage} 
                    alt="Embedded Systems" 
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
            <h2 className="text-3xl font-bold mb-4">Ready to Engineer the Future?</h2>
            <p className="text-xl mb-8 opacity-90">Build the intelligent systems powering automotive, aerospace, and robotics</p>
            <Button size="lg" variant="secondary" onClick={() => setEnrollmentOpen(true)}>
              Enroll Now
            </Button>
          </div>
        </section>

        <EnrollmentDialog 
          open={enrollmentOpen} 
          onOpenChange={setEnrollmentOpen}
          courseName="Embedded Systems Course"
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

export default EmbeddedSystemsCourse;
