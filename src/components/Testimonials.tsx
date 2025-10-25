import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sangeetha S",
      role: "Student",
      content: "Very great experience to be in this Training. The faculty has touch-based the complex topics with simple day to day example to make it PMP look simple and easy to digest. I highly recommend them and strongly stand with their contributions.",
    },
    {
      name: "Rockwell K",
      role: "Student",
      content: "First-time online training was great. There was not much difference between the classroom training and online as the trainer was very clear in explaining the topics and actively interacted and ensured students understand the topic thoroughly.",
    },
    {
      name: "Priya M",
      role: "Student",
      content: "Outstanding learning experience! The course materials were comprehensive and the instructors were always available to help. I've gained practical skills that I can apply directly to my career.",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            What Our Students Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear from our successful students about their learning experience
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Quote className="w-10 h-10 text-primary mb-4 opacity-50" />
                <p className="text-muted-foreground mb-6 italic leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-bold text-lg">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
