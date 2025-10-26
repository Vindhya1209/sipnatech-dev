import { useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Award, BookOpen } from "lucide-react";

const EmbeddedSystemsCourse = () => {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);

  const highlights = [
    "Microcontroller and microprocessor fundamentals",
    "ARM Cortex architecture",
    "Embedded C programming",
    "RTOS (Real-Time Operating Systems)",
    "Device drivers and interfacing",
    "Debugging and testing techniques",
    "Industry-standard development tools",
    "Real-world embedded projects"
  ];

  const modules = [
    {
      title: "Embedded Systems Basics",
      topics: ["Introduction to Embedded", "Microcontroller Basics", "Architecture", "Memory Organization"]
    },
    {
      title: "Embedded C Programming",
      topics: ["C for Embedded", "Bit Manipulation", "Pointers & Structures", "Compiler Optimization"]
    },
    {
      title: "ARM Architecture",
      topics: ["ARM Cortex-M", "Instruction Set", "Registers", "Exception Handling"]
    },
    {
      title: "Peripherals & Interfacing",
      topics: ["GPIO", "Timers & Counters", "UART/SPI/I2C", "ADC/DAC"]
    },
    {
      title: "RTOS",
      topics: ["FreeRTOS", "Task Management", "Synchronization", "Inter-task Communication"]
    },
    {
      title: "Advanced Topics",
      topics: ["Device Drivers", "Bootloader", "Low Power Design", "Debugging Tools"]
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

        <section className="pt-24 pb-12 bg-gradient-to-br from-primary/10 via-background to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Embedded Systems Course
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Master microcontrollers, ARM architecture, RTOS, and embedded programming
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
            <h2 className="text-3xl font-bold mb-4">Ready to Master Embedded Systems?</h2>
            <p className="text-xl mb-8 opacity-90">Build cutting-edge embedded applications</p>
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
