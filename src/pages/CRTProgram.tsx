import { useState } from "react";
import { Helmet } from "react-helmet";
import { CheckCircle, Users, BookOpen, Award, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseNavigation from "@/components/CourseNavigation";
import PopularCourses from "@/components/PopularCourses";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import crtHero from "@/assets/crt1.png";
import crtTraining from "@/assets/crt2.jpg";
import crtInterview from "@/assets/crt3.jpg";

const CRTProgram: React.FC = () => {
  const [enrollDialogOpen, setEnrollDialogOpen] = useState(false);

  const modules = [
    {
      title: "Aptitude & Logical Reasoning",
      description:
        "Strengthen quantitative, analytical, and reasoning skills through intensive practice sessions and problem-solving workshops.",
    },
    {
      title: "Verbal & Communication Skills",
      description:
        "Enhance grammar, vocabulary, listening, and speaking skills through mock group discussions, essay writing, and personal interviews.",
    },
    {
      title: "Technical Training",
      description:
        "Learn domain-specific skills like C, C++, Python, SQL, Data Structures, and Object-Oriented Programming for placement readiness.",
    },
    {
      title: "Mock Tests & Interviews",
      description:
        "Simulated tests and interview practice sessions to improve speed, accuracy, and confidence during actual recruitment drives.",
    },
  ];

  const benefits = [
    "Improved aptitude, reasoning, and communication skills.",
    "Hands-on technical exposure aligned with top IT company requirements.",
    "Confidence-building through mock interviews and feedback sessions.",
    "End-to-end preparation for campus placement success.",
  ];

  return (
    <>
      <Helmet>
        <title>CRT Program | Campus Recruitment Training - Sipnatech</title>
        <meta
          name="description"
          content="Prepare for campus placements with Sipnatech's CRT Program. Learn aptitude, reasoning, communication, and technical skills with mock tests & interviews."
        />
      </Helmet>

      <Navbar />
      <CourseNavigation courseName="CRT Program" />

      <main>
        {/* Hero Section */}
        <section className="relative py-8 lg:py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
                  <span className="text-primary font-semibold">
                    Career Development
                  </span>
                </div>
                <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  Campus Recruitment Training (CRT) Program
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  The CRT program is designed to prepare students for placement
                  drives conducted by leading companies. Our structured training
                  modules focus on Aptitude, Communication, Technical Skills,
                  and Interview Readiness to help you stand out in campus
                  recruitment drives.
                </p>

                <div className="flex flex-wrap gap-6 mb-8">
                  {/* <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <span className="text-foreground">6 Weeks Intensive</span>
                  </div> */}
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="text-foreground">1000+ Students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    <span className="text-foreground">Placement Focused</span>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="text-lg px-8"
                  onClick={() => setEnrollDialogOpen(true)}
                >
                  Enroll Now
                </Button>
              </div>

              <div className="relative">
                <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                  <img
                    src={crtHero}
                    alt="Campus Recruitment Training"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Training Modules */}
        <section className="py-8 lg:py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Training Modules
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Each module is tailored to meet corporate placement expectations
                and build holistic skill sets.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {modules.map((mod, index) => (
                <Card
                  key={index}
                  className="border-border hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">
                      {mod.title}
                    </h3>
                    <p className="text-muted-foreground">{mod.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Sipnatech CRT */}
        <section className="py-8 lg:py-16 bg-muted/30">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
                <img
                  src={crtTraining}
                  alt="Sipnatech CRT Training"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Why Choose Sipnatech CRT Program?
              </h2>
              <p className="text-muted-foreground mb-6">
                Our CRT program blends aptitude, technical, and soft skills
                training designed by industry experts. It ensures you are ready
                for the competitive placement drives of top IT and core
                companies.
              </p>

              <ul className="space-y-3">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <p className="text-muted-foreground">{benefit}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Career Outcome Section */}
        <section className="py-8 lg:py-16 bg-background">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Placement Readiness Guaranteed
              </h2>
              <p className="text-muted-foreground mb-6">
                By the end of the CRT Program, students will gain:
              </p>

              <ul className="space-y-3">
                <li className="flex gap-2">
                  <Briefcase className="w-5 h-5 text-primary flex-shrink-0" />
                  <p className="text-muted-foreground">
                    Confidence to face campus interviews and group discussions.
                  </p>
                </li>
                <li className="flex gap-2">
                  <Briefcase className="w-5 h-5 text-primary flex-shrink-0" />
                  <p className="text-muted-foreground">
                    Strong technical, analytical, and interpersonal skills for
                    industry success.
                  </p>
                </li>
                <li className="flex gap-2">
                  <Briefcase className="w-5 h-5 text-primary flex-shrink-0" />
                  <p className="text-muted-foreground">
                    Edge over peers through hands-on placement training and
                    expert guidance.
                  </p>
                </li>
              </ul>

              <Button
                size="lg"
                className="text-lg px-8 mt-8"
                onClick={() => setEnrollDialogOpen(true)}
              >
                Join the CRT Program
              </Button>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
                <img
                  src={crtInterview}
                  alt="CRT Interview Preparation"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

       
      </main>

      <Footer />

      <EnrollmentDialog
        open={enrollDialogOpen}
        onOpenChange={setEnrollDialogOpen}
        courseName="Campus Recruitment Training (CRT) Program"
      />
    </>
  );
};

export default CRTProgram;
