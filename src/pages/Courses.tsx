import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { GraduationCap, Users, Clock, Star } from "lucide-react";

const Courses = () => {
  const coursesData = {
    dataScience: {
      title: "Data Science",
      courses: [
        {
          name: "Certified Data Science",
          duration: "120 Hours",
          students: "500+",
          rating: 4.8,
          description: "Master data science fundamentals and become a certified data scientist",
          link: "/courses/data-science"
        },
        {
          name: "Certified Data Science with AI",
          duration: "8 months",
          students: "450+",
          rating: 4.9,
          description: "Advanced data science with artificial intelligence integration",
          link: "/courses/data-science-ai"
        },
        {
          name: "AI & ML",
          duration: "6 months",
          students: "483+",
          rating: 4.9,
          description: "Deep dive into Artificial Intelligence and Machine Learning",
          link: "/courses/ai-ml"
        },
        {
          name: "Data Analytics",
          duration: "4 months",
          students: "400+",
          rating: 4.7,
          description: "Learn to analyze and visualize data effectively",
          link: "/courses/data-analytics"
        }
      ]
    },
    dataScienceTools: {
      title: "Data Science Tools",
      courses: [
        {
          name: "Power BI",
          duration: "2 months",
          students: "300+",
          rating: 4.6,
          description: "Master Microsoft Power BI for business intelligence",
          link: "/courses/power-bi"
        },
        {
          name: "Tableau",
          duration: "2 months",
          students: "280+",
          rating: 4.7,
          description: "Create stunning data visualizations with Tableau",
          link: "/courses/tableau"
        }
      ]
    },
    // python: {
    //   title: "Python Courses",
    //   courses: [
    //     {
    //       name: "Python Foundations",
    //       duration: "3 months",
    //       students: "800+",
    //       rating: 4.8,
    //       description: "Learn Python programming from scratch",
    //       link: "/courses/python-foundations"
    //     },
    //     {
    //       name: "ML with Python",
    //       duration: "5 months",
    //       students: "550+",
    //       rating: 4.9,
    //       description: "Implement machine learning algorithms using Python",
    //       link: "/courses/ml-python"
    //     },
    //     {
    //       name: "Advanced Python",
    //       duration: "4 months",
    //       students: "350+",
    //       rating: 4.8,
    //       description: "Master advanced Python concepts and frameworks",
    //       link: "/courses/advanced-python"
    //     }
    //   ]
    // },
    business: {
      title: "Business Courses",
      courses: [
        {
          name: "Business Analytics",
          duration: "4 months",
          students: "320+",
          rating: 4.7,
          description: "Learn business intelligence and analytics",
          link: "/courses/business-analytics"
        },
        // {
        //   name: "Project Management",
        //   duration: "3 months",
        //   students: "400+",
        //   rating: 4.6,
        //   description: "Master project management methodologies",
        //   link: "/courses/project-management"
        // }
      ]
    },
     pmp: {
      title: "Project Management",
      courses: [
        {
          name: "Project Management",
          duration: "3 months",
          students: "400+",
          rating: 4.6,
          description: "Master project management methodologies",
          link: "/courses/project-management"
        }
      ]
    },
    aws: {
      title: "AWS",
      courses: [
        {
          name: "AWS Solution Architect",
          duration: "6 months",
          students: "276+",
          rating: 4.9,
          description: "Become an AWS certified solution architect",
          link: "/courses/aws"
        },
        {
          name: "AWS DevOps Engineer",
          duration: "5 months",
          students: "648+",
          rating: 4.8,
          description: "Master AWS DevOps practices and tools",
          link: "/courses/aws-devOps"
        }
      ]
    },
    azure: {
      title: "Azure Courses",
      courses: [
        {
          name: "Azure DataEngineer ",
          duration: "4 months",
          students: "380+",
          rating: 4.7,
          description: "Learn Azure cloud platform basics",
          link: "/courses/azure"
        },
         {
          name: "Azure Data Bricks",
          duration: "5 months",
          students: "320+",
          rating: 4.8,
          description: "Master Azure DevOps and CI/CD",
          link: "/courses/azure-bricks"
        },
        {
          name: "Azure DevOps Engineer",
          duration: "5 months",
          students: "320+",
          rating: 4.8,
          description: "Master Azure DevOps and CI/CD",
          link: "/courses/azure-devOps"
        }
      ]
    },
    fullStack: {
      title: "Full Stack Courses",
      courses: [
        {
          name: "Full Stack Python",
          duration: "8 months",
          students: "650+",
          rating: 4.9,
          description: "Become a full stack python developer with modern frameworks",
          link: "/courses/full-stack-python"
        },
        {
          name: "Full Stack Web Development",
          duration: "8 months",
          students: "650+",
          rating: 4.9,
          description: "Become a full stack web developer with modern frameworks",
          link: "/courses/full-stack-web"
        },
        // {
        //   name: "MERN Stack Development",
        //   duration: "6 months",
        //   students: "520+",
        //   rating: 4.8,
        //   description: "Master MongoDB, Express, React, and Node.js",
        //   link: "/courses/full-stack-mern"
        // },
        {
          name: "Full Stack JAVA",
          duration: "8 months",
          students: "650+",
          rating: 4.9,
          description: "Become a full stack java developer with modern frameworks",
          link: "/courses/full-stack-java"
        },
      ]
    },
    DSA: {
      title: "Data Structures Algorithms ",
      courses: [
       
        {
          name: "Data Structures Algorithms ",
          duration: "3 months",
          students: "380+",
          rating: 4.6,
          description: "Data Structures Algorithms  techniques",
          link: "/courses/dsa"
        }
      ]
    },
    testing: {
      title: "Testing Automation/Manual",
      courses: [
        // {
        //   name: "Selenium Testing",
        //   duration: "4 months",
        //   students: "420+",
        //   rating: 4.7,
        //   description: "Automated testing with Selenium",
        //   link: "/courses/testing"
        // },
        {
          name: "Testing – Manual/Automation",
          duration: "3 months",
          students: "380+",
          rating: 4.6,
          description: "Comprehensive manual testing techniques",
          link: "/courses/testing"
        }
      ]
    },
    salesforce: {
      title: "Salesforce",
      courses: [
        {
          name: "Salesforce",
          duration: "4 months",
          students: "350+",
          rating: 4.7,
          description: "Become a certified Master in Salesforce ",
          link: "/courses/salesforce"
        },
        // {
        //   name: "Salesforce Developer",
        //   duration: "6 months",
        //   students: "280+",
        //   rating: 4.8,
        //   description: "Master Salesforce development",
        //   link: "/courses/salesforce"
        // }
      ]
    },
    marketing: {
      title: "Digital Marketing with AI Tools",
      courses: [
        {
          name: "Digital Marketing with AI Tools",
          duration: "5 months",
          students: "450+",
          rating: 4.8,
          description: "Modern digital marketing strategies with AI integration",
          link: "/courses/digital-marketing"
        },
        // {
        //   name: "SEO & Content Marketing",
        //   duration: "3 months",
        //   students: "390+",
        //   rating: 4.7,
        //   description: "Master SEO and content marketing strategies",
        //   link: "/courses/digital-marketing"
        // }
      ]
    },
    programming: {
      title: "C, C++, and Java Programming Mastery",
      courses: [
        {
          name: "C Programming",
          duration: "3 months",
          students: "480+",
          rating: 4.6,
          description: "Learn C programming from basics to advanced",
          link: "/courses/c-programming"
        },
        {
          name: "C++ Programming",
          duration: "4 months",
          students: "420+",
          rating: 4.7,
          description: "Master object-oriented programming with C++",
          link: "/courses/cpp-programming"
        },
        {
          name: "Java Programming",
         // duration: "5 months",
          students: "650+",
          rating: 4.8,
          description: "Complete Java development course",
          link: "/courses/java-programming"
        }
      ]
    },
    cybersecurity: {
      title: "Cyber Security & Ethical Hacking",
      courses: [
        {
          name: "Cyber Security & Ethical Hacking",
          duration: "6 months",
          students: "520+",
          rating: 4.9,
          description: "Learn ethical hacking and penetration testing",
          link: "/courses/cyber-security"
        },
        // {
        //   name: "Cyber Security Fundamentals",
        //   duration: "5 months",
        //   students: "480+",
        //   rating: 4.8,
        //   description: "Master cybersecurity principles and practices",
        //   link: "/courses/cyber-security"
        // }
      ]
    },
    sixSigma: {
      title: "Six Sigma",
      courses: [
        {
          name: "Six Sigma Green Belt",
          duration: "12 weeks",
          students: "88+",
          rating: 4.8,
          description: "Master DMAIC methodology and Minitab for process improvement",
          link: "/courses/six-sigma-green-belt"
        },
        {
          name: "Six Sigma Black Belt",
          duration: "12 weeks",
          students: "78+",
          rating: 4.9,
          description: "Advanced Six Sigma with DMAIC and DFSS methodologies",
          link: "/courses/six-sigma-black-belt"
        }
      ]
    },
    medical: {
      title: "Medical Courses",
      courses: [
        {
          name: "CPC Medical Coding",
          duration: "6 months",
          students: "350+",
          rating: 4.8,
          description: "Certified Professional Coder certification preparation",
          link: "/courses/cpc-medical-coding"
        },
        {
          name: "SAS Clinical Trials",
          duration: "6 months",
          students: "280+",
          rating: 4.9,
          description: "SAS programming for clinical research and pharmaceutical data",
          link: "/courses/sas-clinical"
        }
      ]
    },
    artificialIntelligence: {
      title: "Artificial Intelligence",
      courses: [
        // {
        //   name: "AI",
        //   duration: "6 months",
        //   students: "520+",
        //   rating: 4.9,
        //   description: "Master AI fundamentals, Machine Learning, and Deep Learning",
        //   link: "/courses/ai"
        // },
        {
          name: "Gen AI",
          duration: "4 months",
          students: "480+",
          rating: 4.9,
          description: "Master LLMs, GPT models, and build cutting-edge AI applications",
          link: "/courses/gen-ai"
        },
        {
          name: "Prompt Engineering",
          duration: "2 months",
          students: "390+",
          rating: 4.8,
          description: "Master the art of crafting effective prompts for AI models",
          link: "/courses/prompt-engineering"
        },
        {
          name: "ChatGPT",
          duration: "2 months",
          students: "450+",
          rating: 4.8,
          description: "Master ChatGPT for business automation and content creation",
          link: "/courses/chatgpt"
        }
      ]
    },
    masterDataAnalytics: {
      title: "Master Data Analytics",
      courses: [
        // {
        //   name: "Data Analytics",
        //   duration: "4 months",
        //   students: "420+",
        //   rating: 4.8,
        //   description: "Master data analysis, visualization, and statistical techniques",
        //   link: "/courses/data-analytics"
        // },
        {
          name: "Business Intelligence",
          duration: "5 months",
          students: "380+",
          rating: 4.9,
          description: "Transform data into strategic insights with BI tools",
          link: "/courses/business-intelligence"
        },
        {
          name: "Business Analysis",
          duration: "4 months",
          students: "350+",
          rating: 4.7,
          description: "Bridge business needs and technology solutions",
          link: "/courses/business-analysis"
        }
      ]
    },
    individualCourses: {
      title: "Specialized Courses",
      courses: [
        {
          name: "Tally",
          duration: "3 months",
          students: "320+",
          rating: 4.7,
          description: "Master Tally ERP for accounting, GST, and financial reporting",
          link: "/courses/tally"
        },
        {
          name: "MATLAB",
          duration: "4 months",
          students: "280+",
          rating: 4.8,
          description: "Scientific computing and signal processing with MATLAB",
          link: "/courses/matlab"
        },
        {
          name: "IoT",
          duration: "5 months",
          students: "350+",
          rating: 4.8,
          description: "Build smart IoT solutions with Arduino and Raspberry Pi",
          link: "/courses/iot"
        },
        {
          name: "PCB Designing",
          duration: "4 months",
          students: "220+",
          rating: 4.7,
          description: "Professional PCB design with Altium and Eagle CAD",
          link: "/courses/pcb-design"
        },
        {
          name: "Embedded Systems",
          duration: "6 months",
          students: "300+",
          rating: 4.9,
          description: "Master microcontrollers, ARM, and RTOS",
          link: "/courses/embedded-systems"
        },
        {
          name: "Robotics with ML",
          duration: "6 months",
          students: "260+",
          rating: 4.9,
          description: "Build intelligent autonomous robots with ROS and ML",
          link: "/courses/robotics-ml"
        }
      ]
    }
  };

  const renderCourseCards = (courses: typeof coursesData.dataScience.courses) => (
    <div className="grid md:grid-cols-2 gap-4 pt-4">
      {courses.map((course, index) => (
        <Card key={index} className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg">{course.name}</CardTitle>
            <CardDescription>{course.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm text-muted-foreground mb-4">
              {/* <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {course.duration}
              </div> */}
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                {course.students} students
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                {course.rating}
              </div>
            </div>
            <Button asChild className="w-full">
              <Link to={course.link}>Learn More</Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-muted text-center ">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Explore Our Courses
              </h1>
              <p className="text-lg text-muted-white">
                Discover a wide range of professional courses designed to boost your career. 
                Expand the categories below to explore all our offerings.
              </p>
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <Accordion type="multiple" className="max-w-5xl mx-auto space-y-4">
              {/* Data Science */}
              <AccordionItem value="data-science" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.dataScience.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.dataScience.courses)}
                </AccordionContent>
              </AccordionItem>

              {/* Data Science Tools */}
              <AccordionItem value="data-science-tools" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.dataScienceTools.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.dataScienceTools.courses)}
                </AccordionContent>
              </AccordionItem>

              {/* Python Courses */}
              {/* <AccordionItem value="python" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.python.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.python.courses)}
                </AccordionContent>
              </AccordionItem> */}

              {/* Business Courses */}
              <AccordionItem value="business" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.business.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.business.courses)}
                </AccordionContent>
              </AccordionItem>

              {/* PMP Courses */}
              <AccordionItem value="pmp" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.pmp.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.pmp.courses)}
                </AccordionContent>
              </AccordionItem>


              {/* AWS */}
              <AccordionItem value="aws" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.aws.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.aws.courses)}
                </AccordionContent>
              </AccordionItem>

              {/* Azure Courses */}
              <AccordionItem value="azure" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.azure.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.azure.courses)}
                </AccordionContent>
              </AccordionItem>

              {/* Full Stack Courses */}
              <AccordionItem value="fullstack" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.fullStack.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.fullStack.courses)}
                </AccordionContent>
              </AccordionItem>
              {/* DSA */}
              <AccordionItem value="DSA" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.DSA.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.DSA.courses)}
                </AccordionContent>
              </AccordionItem>
              {/* Testing Automation/Manual */}
              <AccordionItem value="testing" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.testing.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.testing.courses)}
                </AccordionContent>
              </AccordionItem>

              {/* Salesforce */}
              <AccordionItem value="salesforce" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.salesforce.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.salesforce.courses)}
                </AccordionContent>
              </AccordionItem>

              {/* Digital Marketing with AI Tools */}
              <AccordionItem value="marketing" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.marketing.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.marketing.courses)}
                </AccordionContent>
              </AccordionItem>

              {/* C, C++, and Java Programming Mastery */}
              <AccordionItem value="programming" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.programming.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.programming.courses)}
                </AccordionContent>
              </AccordionItem>

              {/* Cyber Security & Ethical Hacking */}
              <AccordionItem value="cybersecurity" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.cybersecurity.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.cybersecurity.courses)}
                </AccordionContent>
              </AccordionItem>

              {/* Six Sigma */}
              <AccordionItem value="sixsigma" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.sixSigma.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.sixSigma.courses)}
                </AccordionContent>
              </AccordionItem>

              {/* Master Data Analytics */}
              <AccordionItem value="master-data-analytics" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.masterDataAnalytics.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.masterDataAnalytics.courses)}
                </AccordionContent>
              </AccordionItem>

              {/* Medical Courses */}
              <AccordionItem value="medical" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.medical.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.medical.courses)}
                </AccordionContent>
              </AccordionItem>

              {/* Artificial Intelligence */}
              <AccordionItem value="artificial-intelligence" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.artificialIntelligence.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.artificialIntelligence.courses)}
                </AccordionContent>
              </AccordionItem>

              {/* Individual Courses */}
              <AccordionItem value="individual-courses" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.individualCourses.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {renderCourseCards(coursesData.individualCourses.courses)}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Courses;
