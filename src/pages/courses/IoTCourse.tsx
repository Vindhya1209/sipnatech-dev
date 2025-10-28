import { useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Award, BookOpen } from "lucide-react";
import heroImage from "@/assets/course-iot-hero.jpg";

const IoTCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);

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
        <title>IoT Course | Internet of Things Training | Sipnatech</title>
        <meta name="description" content="Master Internet of Things with Arduino, Raspberry Pi, cloud platforms, and IoT protocols. Build real-world IoT applications." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <WhatsAppButton />

        <section className="pt-24 pb-12 bg-gradient-to-br from-primary/10 via-background to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                    IoT Course - Complete Hands-On Training
                  </h1>
                  <p className="text-xl text-muted-foreground mb-8">
                    Learn IoT from basics to advanced with ESP8266/ESP32, sensors, cloud platforms like ThingSpeak & Blynk, and real-world projects
                  </p>
                  <div className="flex flex-wrap gap-4 mb-8">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-5 h-5" />
                      <span>6 Months</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <BookOpen className="w-5 h-5" />
                      <span>Live Online Classes</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Award className="w-5 h-5" />
                      <span>Industry Certification</span>
                    </div>
                  </div>
                  <Button size="lg" onClick={() => setEnrollmentOpen(true)}>
                    Enroll Now
                  </Button>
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

        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Shape the Connected Future?</h2>
            <p className="text-xl mb-8 opacity-90">Join thousands building smart IoT solutions that change the world</p>
            <Button size="lg" variant="secondary" onClick={() => setEnrollmentOpen(true)}>
              Enroll Now
            </Button>
          </div>
        </section>

        <Footer />
        <EnrollmentDialog 
          open={enrollmentOpen} 
          onOpenChange={setEnrollmentOpen}
          courseName="IoT Course"
          coursePrice="Contact for pricing"
        />
      </div>
    </>
  );
};

export default IoTCourse;
