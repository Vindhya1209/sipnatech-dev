import { useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Award, BookOpen } from "lucide-react";
import heroImage from "@/assets/course-embedded-hero.jpg";

const EmbeddedSystemsCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);

  const highlights = [
    "Master ARM Cortex-M and Cortex-A architectures",
    "Advanced embedded C/C++ and assembly programming",
    "FreeRTOS, Zephyr, and real-time Linux systems",
    "Design automotive and aerospace-grade embedded systems",
    "Low-power IoT device development",
    "Device driver development for Linux and bare-metal",
    "Industry tools: Keil, IAR, GDB, JTAG, Oscilloscopes",
    "Capstone: Build automotive ECU, drone controller, or robotics system"
  ];

  const modules = [
    {
      title: "Embedded Foundations",
      topics: ["Embedded vs General Computing", "Harvard & Von Neumann", "MCU vs MPU", "System Design"]
    },
    {
      title: "ARM Architecture Mastery",
      topics: ["Cortex-M0 to M7", "Cortex-A Series", "ARM Assembly", "CMSIS Standards"]
    },
    {
      title: "Advanced C/C++ Programming",
      topics: ["Embedded C Best Practices", "C++ for Embedded", "Memory Management", "Optimization Techniques"]
    },
    {
      title: "Hardware Interfacing",
      topics: ["GPIO & Interrupts", "PWM & Timers", "Communication Protocols", "Motor & Sensor Control"]
    },
    {
      title: "Real-Time Operating Systems",
      topics: ["FreeRTOS Deep Dive", "Zephyr RTOS", "Task Scheduling", "Priority Inversion Solutions"]
    },
    {
      title: "Device Drivers & BSP",
      topics: ["Linux Device Drivers", "Bare-Metal Drivers", "DMA & Interrupts", "Board Support Package"]
    },
    {
      title: "Advanced Topics",
      topics: ["Bootloader Development", "Power Management", "Wireless Protocols", "Security & Encryption"]
    },
    {
      title: "Industry Projects",
      topics: ["Automotive ECU", "Drone Flight Controller", "Medical Devices", "Industrial Automation"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Embedded Systems Course | Embedded Training | Sipnatech</title>
        <meta name="description" content="Master Embedded Systems with ARM, RTOS, Embedded C, and device drivers. Build real-world embedded applications." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <WhatsAppButton />

        <section className="relative pt-24 pb-12 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={heroImage} 
              alt="Embedded Systems" 
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-background/80 to-background/90" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Embedded Systems Engineering Masterclass
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Power the next generation of smart devices - master ARM Cortex, RTOS, device drivers, and real-time embedded systems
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
            <h2 className="text-3xl font-bold mb-4">Ready to Engineer the Future?</h2>
            <p className="text-xl mb-8 opacity-90">Build the intelligent systems powering automotive, aerospace, and robotics</p>
            <Button size="lg" variant="secondary" onClick={() => setEnrollmentOpen(true)}>
              Enroll Now
            </Button>
          </div>
        </section>

        <Footer />
        <EnrollmentDialog 
          open={enrollmentOpen} 
          onOpenChange={setEnrollmentOpen}
          courseName="Embedded Systems Course"
          coursePrice="Contact for pricing"
        />
      </div>
    </>
  );
};

export default EmbeddedSystemsCourse;
