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
      image: courseDataScience,
      title: "Data Science with AI",
      description: "The Certified Data Scientist with AI program goes beyond traditional data science by immersing you in advanced AI techniques.",
      price: "₹39,999",
      originalPrice: "₹49,999",
      lessons: 10,
      students: 527,
      link: "/courses/data-science",
    },
    {
      image: courseAiMl,
      title: "Prompt Engineering",
      description: "Master the art of crafting effective prompts for AI systems. Learn techniques to get the best results from ChatGPT and other AI tools.",
      price: "₹12,999",
      originalPrice: "₹16,999",
      lessons: 8,
      students: 342,
      link: "/courses/prompt-engineering",
    },
    {
      image: courseDigitalMarketing,
      title: "ChatGPT Mastery",
      description: "Comprehensive course on leveraging ChatGPT for business automation, content creation, and productivity enhancement.",
      price: "₹9,999",
      originalPrice: "₹14,999",
      lessons: 6,
      students: 489,
      link: "/courses/chatgpt",
    },
    {
      image: courseAws,
      title: "Master of Data Analytics",
      description: "Advanced data analytics program covering statistical analysis, data visualization, and business intelligence techniques.",
      price: "₹34,999",
      originalPrice: "₹44,999",
      lessons: 12,
      students: 398,
      link: "/courses/data-analytics",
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
