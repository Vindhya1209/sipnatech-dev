import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
          name: "Certified Data Scientist",
          duration: "6 months",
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
          link: "/courses/data-science"
        },
        {
          name: "AI & ML",
          duration: "6 months",
          students: "600+",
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
          link: "/courses/data-science"
        }
      ],
      subCategories: {
        dataScienceTools: {
          title: "Data Science Tools",
          courses: [
            {
              name: "Power BI",
              duration: "2 months",
              students: "300+",
              rating: 4.6,
              description: "Master Microsoft Power BI for business intelligence",
              link: "/courses/data-science"
            },
            {
              name: "Tableau",
              duration: "2 months",
              students: "280+",
              rating: 4.7,
              description: "Create stunning data visualizations with Tableau",
              link: "/courses/data-science"
            }
          ]
        }
      }
    },
    python: {
      title: "Python Courses",
      courses: [
        {
          name: "Python Foundations",
          duration: "3 months",
          students: "800+",
          rating: 4.8,
          description: "Learn Python programming from scratch",
          link: "/courses/ai-ml"
        },
        {
          name: "ML with Python",
          duration: "5 months",
          students: "550+",
          rating: 4.9,
          description: "Implement machine learning algorithms using Python",
          link: "/courses/ai-ml"
        },
        {
          name: "Advanced Python",
          duration: "4 months",
          students: "350+",
          rating: 4.8,
          description: "Master advanced Python concepts and frameworks",
          link: "/courses/ai-ml"
        }
      ]
    },
    cloud: {
      title: "Cloud Computing",
      courses: [
        {
          name: "AWS Solution Architect",
          duration: "6 months",
          students: "700+",
          rating: 4.9,
          description: "Become an AWS certified solution architect",
          link: "/courses/aws"
        }
      ]
    },
    marketing: {
      title: "Digital Marketing",
      courses: [
        {
          name: "Digital Marketing with AI Tools",
          duration: "5 months",
          students: "450+",
          rating: 4.8,
          description: "Modern digital marketing strategies with AI integration",
          link: "/courses/digital-marketing"
        }
      ]
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Explore Our Courses
              </h1>
              <p className="text-lg text-muted-foreground">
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
              {/* Data Science Category */}
              <AccordionItem value="data-science" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.dataScience.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid md:grid-cols-2 gap-4 pt-4">
                    {coursesData.dataScience.courses.map((course, index) => (
                      <Card key={index} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <CardTitle className="text-lg">{course.name}</CardTitle>
                          <CardDescription>{course.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2 text-sm text-muted-foreground mb-4">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              {course.duration}
                            </div>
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

                  {/* Nested Accordion for Data Science Tools */}
                  <Accordion type="multiple" className="mt-4">
                    <AccordionItem value="tools" className="border-l-4 border-primary/30 pl-4">
                      <AccordionTrigger className="text-lg font-medium">
                        {coursesData.dataScience.subCategories.dataScienceTools.title}
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="grid md:grid-cols-2 gap-4 pt-4">
                          {coursesData.dataScience.subCategories.dataScienceTools.courses.map((course, index) => (
                            <Card key={index} className="hover:shadow-lg transition-shadow">
                              <CardHeader>
                                <CardTitle className="text-lg">{course.name}</CardTitle>
                                <CardDescription>{course.description}</CardDescription>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-2 text-sm text-muted-foreground mb-4">
                                  <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4" />
                                    {course.duration}
                                  </div>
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
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </AccordionContent>
              </AccordionItem>

              {/* Python Category */}
              <AccordionItem value="python" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.python.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid md:grid-cols-2 gap-4 pt-4">
                    {coursesData.python.courses.map((course, index) => (
                      <Card key={index} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <CardTitle className="text-lg">{course.name}</CardTitle>
                          <CardDescription>{course.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2 text-sm text-muted-foreground mb-4">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              {course.duration}
                            </div>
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
                </AccordionContent>
              </AccordionItem>

              {/* Cloud Computing Category */}
              <AccordionItem value="cloud" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.cloud.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid md:grid-cols-2 gap-4 pt-4">
                    {coursesData.cloud.courses.map((course, index) => (
                      <Card key={index} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <CardTitle className="text-lg">{course.name}</CardTitle>
                          <CardDescription>{course.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2 text-sm text-muted-foreground mb-4">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              {course.duration}
                            </div>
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
                </AccordionContent>
              </AccordionItem>

              {/* Digital Marketing Category */}
              <AccordionItem value="marketing" className="border rounded-lg px-6">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {coursesData.marketing.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid md:grid-cols-2 gap-4 pt-4">
                    {coursesData.marketing.courses.map((course, index) => (
                      <Card key={index} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <CardTitle className="text-lg">{course.name}</CardTitle>
                          <CardDescription>{course.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2 text-sm text-muted-foreground mb-4">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              {course.duration}
                            </div>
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
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Courses;
