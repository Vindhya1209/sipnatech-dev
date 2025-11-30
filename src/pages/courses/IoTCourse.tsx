import { useState , useEffect} from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Award, BookOpen, Users } from "lucide-react";
import heroImage from "@/assets/course-iot-hero.jpg";
import CourseNavigation from "@/components/CourseNavigation";

const IoTCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);
   const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
    const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);
  
    
    // ✅ Handle automatic download after popup closes
    useEffect(() => {
      if (!downloadDialogOpen && shouldDownloadAfterClose) {
        const link = document.createElement("a");
        //link.href = "/courses/datascience/datascience-curriculum.pdf";
        link.href = "/iot course syllabus.docx"; // ✅ Path from public folder
        link.download = "iot course syllabus.docx";
        link.click();
        setShouldDownloadAfterClose(false);
      }
    }, [downloadDialogOpen, shouldDownloadAfterClose]);

  const highlights = [
    "Learn IoT fundamentals and architecture",
    "Master ESP8266/ESP32 Wi-Fi modules",
    "Work with analog and digital sensors",
    "Control motors and actuators",
    "Cloud integration with ThingSpeak and Blynk",
    "HTTP and MQTT protocols",
    "Hands-on IoT projects",
    "Build real-world IoT applications"
  ];

  const modules = [
    {
      title: "IoT Fundamentals - Part 1",
      topics: ["Active & Passive Elements", "Transistors & Power Supply", "Different Types of Sensors", "Electronic Components"]
    },
    {
      title: "Sensors & Actuators",
      topics: ["Analog Sensors (LDR, Temperature)", "Digital Sensors (IR, Ultrasonic)", "Motors (DC, Servo, Stepper)", "Reading Sensor Data"]
    },
    {
      title: "IoT Fundamentals - Part 2",
      topics: ["Introduction to IoT Architecture", "ESP8266/ESP32 Wi-Fi Modules", "HTTP and MQTT Basics", "Connecting to Wi-Fi"]
    },
    {
      title: "Microcontroller Projects",
      topics: ["ESP8266 Node MCU Setup", "ESP32 Programming", "IoT Temperature Logger", "LED Control via Phone"]
    },
    {
      title: "ThingSpeak Cloud Platform",
      topics: ["ThingSpeak Introduction", "API Keys & Data Fields", "DHT11 Data to ThingSpeak", "Ultrasonic Distance Measure"]
    },
    {
      title: "Blynk Cloud Platform",
      topics: ["Blynk 2.0 Basics", "Virtual Pins & Mobile UI", "LDR with Blynk App", "LED Control & DHT11 Readout"]
    },
    {
      title: "Advanced Blynk Projects",
      topics: ["Blynk Notifications", "Button Control Systems", "Relay Control via Blynk", "Fan Control Application"]
    },
    {
      title: "Capstone Projects",
      topics: ["IoT Temperature Logger", "Obstacle Detection System", "Smart Home Automation", "Real-time Monitoring"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Best IoT Training in Vijayawada with 100% Placement & Certification</title>
        <meta name="description" 
        //content="Master Internet of Things with Arduino, Raspberry Pi, cloud platforms, and IoT protocols. Build real-world IoT applications." 
        content="Launch your career with the top IoT Certification Course in Vijayawada. Learn Embedded Systems, Python, and AWS/Azure IoT from industry experts."/>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <CourseNavigation courseName="IOT Course" />
        <WhatsAppButton />

        <section className="pt-16 pb-8 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl md:text-4xl font-bold mb-6 text-foreground">
                    IoT Course
                  </h1>
                  <p className="text-xl text-muted-foreground mb-8">
                    Learn IoT from basics to advanced with ESP8266/ESP32, sensors, cloud platforms like ThingSpeak & Blynk, and real-world projects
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
                    alt="IoT Technology" 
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
            <h2 className="text-3xl font-bold mb-4">Ready to Shape the Connected Future?</h2>
            <p className="text-xl mb-8 opacity-90">Join thousands building smart IoT solutions that change the world</p>
            <Button size="lg" variant="secondary" onClick={() => setEnrollmentOpen(true)}>
              Enroll Now
            </Button>
          </div>
        </section>

        <EnrollmentDialog 
          open={enrollmentOpen} 
          onOpenChange={setEnrollmentOpen}
          courseName="IoT Course"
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

export default IoTCourse;
