import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Users } from "lucide-react";
import { Link } from "react-router-dom";
import courseAiMl from "@/assets/course-ai-ml.jpg";
import courseAws from "@/assets/course-aws.jpg";
import courseDataScience from "@/assets/course-data-science.jpg";
import courseDigitalMarketing from "@/assets/course-digital-marketing.jpg";

const PopularCourses = () => {
  const courses = [
    {
      image: courseAiMl,
      title: "AI & ML",
      description: "The AI & Machine Learning program is designed to provide a deep understanding of artificial intelligence and machine learning concepts.",
      price: "₹32,999",
      originalPrice: "₹39,999",
      lessons: 10,
      students: 483,
      link: "/courses/ai-ml",
    },
    {
      image: courseAws,
      title: "AWS Solution Architect",
      description: "This course covers learning in-depth about AWS cloud services and solutions. You will learn to design and deploy scalable systems.",
      price: "₹14,999",
      originalPrice: "₹18,999",
      lessons: 10,
      students: 276,
      link: "/courses/aws",
    },
    {
      image: courseDataScience,
      title: "Certified Data Science with AI",
      description: "The Certified Data Scientist with AI program goes beyond traditional data science by immersing you in advanced AI techniques.",
      price: "₹39,999",
      originalPrice: "₹49,999",
      lessons: 10,
      students: 527,
      link: "/courses/data-science",
    },
    {
      image: courseDigitalMarketing,
      title: "Digital Marketing With AI Tools",
      description: "Digital Marketing can be defined as a unique marketing strategy implemented in digital platforms through Internet technologies.",
      price: "₹14,999",
      originalPrice: "₹19,999",
      lessons: 10,
      students: 673,
      link: "/courses/digital-marketing",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-background" id="courses">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-muted-foreground mb-2 uppercase tracking-wide font-medium">
            Go at your own pace
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Our Popular Courses
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore all of our courses and pick your suitable ones to enroll and start learning with us! We ensure that you will never regret it!
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <Link key={index} to={course.link}>
              <Card 
                className="overflow-hidden hover:shadow-xl transition-all duration-300 border-border group h-full"
              >
                <CardHeader className="p-0 relative overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="absolute top-4 right-4 bg-card px-3 py-1 rounded-full shadow-lg">
                    <span className="text-primary font-bold">{course.price}</span>
                    <span className="text-muted-foreground line-through ml-2 text-sm">{course.originalPrice}</span>
                  </div>
                </CardHeader>
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-3">
                    {course.description}
                  </p>
                </CardContent>

                <CardFooter className="p-6 pt-0 flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    <span>{course.lessons} Lessons</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{course.students} Students</span>
                  </div>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularCourses;
