import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Clock, BookOpen, Users, Award, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import courseAws from "@/assets/course-aws.jpg";
import { Helmet } from "react-helmet";

const AwsCourse = () => {
  const highlights = [
    {
      title: "AWS Cloud Fundamentals",
      description: "Master core AWS services including EC2, S3, VPC, and IAM for building cloud infrastructure."
    },
    {
      title: "Architecture Design",
      description: "Learn to design scalable, reliable, and cost-effective architectures on AWS."
    },
    {
      title: "Security & Compliance",
      description: "Implement AWS security best practices and compliance frameworks for enterprise applications."
    },
    {
      title: "High Availability & Disaster Recovery",
      description: "Design fault-tolerant systems with auto-scaling and disaster recovery strategies."
    },
    {
      title: "Cloud Migration",
      description: "Plan and execute migrations from on-premises to AWS cloud infrastructure."
    },
    {
      title: "Cost Optimization",
      description: "Optimize AWS costs using best practices and cost management tools."
    }
  ];

  const outcomes = [
    "Design and deploy scalable AWS cloud solutions",
    "Implement security and compliance in AWS environments",
    "Architect highly available and fault-tolerant systems",
    "Prepare for AWS Solutions Architect certification",
    "Real-world cloud architecture projects"
  ];

  return (
    <>
      <Helmet>
        <title>AWS Solution Architect Course | Training Institute in Vijayawada - Sipnatech</title>
        <meta name="description" content="Master AWS cloud architecture with comprehensive training in Vijayawada. Learn to design scalable systems, security, and cloud migration strategies." />
      </Helmet>

      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-16 lg:py-24 bg-gradient-to-br from-primary/5 via-background to-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
                  <span className="text-primary font-semibold">Professional Certification</span>
                </div>
                <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  AWS Solution Architect
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Master AWS cloud services and solutions. Learn to design and deploy scalable, highly available, and fault-tolerant systems on AWS infrastructure.
                </p>
                
                <div className="flex flex-wrap gap-6 mb-8">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="text-foreground">10 Weeks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <span className="text-foreground">10 Lessons</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="text-foreground">276 Students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    <span className="text-foreground">All Levels</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-8">
                  <div>
                    <span className="text-3xl font-bold text-primary">₹14,999</span>
                    <span className="text-xl text-muted-foreground line-through ml-3">₹18,999</span>
                  </div>
                </div>

                <Button size="lg" className="text-lg px-8">
                  Enroll Now
                </Button>
              </div>

              <div className="relative">
                <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                  <img 
                    src={courseAws}
                    alt="AWS Course"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Course Highlights */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Course Highlights
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive training to become an AWS certified solutions architect
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {highlights.map((highlight, index) => (
                <Card key={index} className="border-border hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <CheckCircle className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">
                      {highlight.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {highlight.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Learning Outcomes */}
        <section className="py-16 lg:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8 text-center">
                Learning Outcomes
              </h2>
              
              <Card className="border-border">
                <CardContent className="p-8">
                  <p className="text-muted-foreground mb-6">
                    By completing the AWS Solution Architect program, you will gain:
                  </p>
                  
                  <div className="space-y-4">
                    {outcomes.map((outcome, index) => (
                      <div key={index} className="flex gap-3">
                        <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                        <p className="text-foreground">{outcome}</p>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-8" />

                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      Begin Your Cloud Career
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Master AWS and become a certified solutions architect
                    </p>
                    <Button size="lg" className="text-lg px-8">
                      Enroll Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default AwsCourse;
