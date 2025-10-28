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
    "Build smart home automation systems from scratch",
    "Master ESP32, ESP8266, Arduino, and Raspberry Pi",
    "Design industrial IoT solutions for Industry 4.0",
    "Cloud integration with AWS IoT, Azure, and Google Cloud",
    "Real-time data analytics and visualization",
    "Implement MQTT, CoAP, LoRaWAN, and 5G protocols",
    "IoT security best practices and encryption",
    "Hands-on projects: Smart agriculture, healthcare IoT, wearables"
  ];

  const modules = [
    {
      title: "IoT Foundations & Architecture",
      topics: ["IoT Evolution & Trends", "Edge-Cloud Architecture", "IoT Protocol Stack", "Network Topologies"]
    },
    {
      title: "Hardware & Microcontrollers",
      topics: ["ESP32/ESP8266 Deep Dive", "Arduino Ecosystem", "Raspberry Pi 4/5", "STM32 & Nordic nRF"]
    },
    {
      title: "Sensors & Actuators",
      topics: ["Temperature/Humidity Sensors", "Motion & Proximity", "Cameras & Vision", "Motor Control & Relays"]
    },
    {
      title: "Wireless Protocols",
      topics: ["WiFi 6 & Mesh Networks", "Bluetooth Low Energy", "LoRaWAN & Zigbee", "5G & NB-IoT"]
    },
    {
      title: "Cloud Platforms",
      topics: ["AWS IoT Core & Greengrass", "Azure IoT Suite", "Google Cloud IoT", "ThingSpeak & Blynk"]
    },
    {
      title: "Data Management",
      topics: ["Time-Series Databases", "Real-Time Analytics", "Data Visualization", "Edge AI & Processing"]
    },
    {
      title: "IoT Security",
      topics: ["Authentication & Encryption", "Device Security", "Network Protection", "Compliance Standards"]
    },
    {
      title: "Capstone Projects",
      topics: ["Smart Home Automation", "Industrial Monitoring", "Healthcare Wearables", "Smart Agriculture"]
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

        <section className="relative pt-24 pb-12 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={heroImage} 
              alt="IoT Technology" 
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-background/80 to-background/90" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Internet of Things (IoT) Mastery
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Build the future with connected devices - from smart homes to Industry 4.0 solutions using ESP32, Raspberry Pi, and cutting-edge cloud platforms
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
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
