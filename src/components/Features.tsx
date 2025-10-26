import iconSkills from "@/assets/icon-skills.png";
import iconPace from "@/assets/icon-pace.png";
import iconExperts from "@/assets/icon-experts.png";

const Features = () => {
  const features = [
    {
      icon: iconSkills,
      title: "Learn the latest skills",
      description: "Improve your career with Sipnatech online courses in programming, data science, artificial intelligence, digital marketing, and more. Built with industry leaders.",
    },
    {
      icon: iconPace,
      title: "Go at Your Own Pace",
      description: "Moving at your own pace makes you more intuitive, happier and more financially successful.",
    },
    {
      icon: iconExperts,
      title: "Learn From Industry Experts",
      description: "From our online learning platform. We offer live classes and online training courses with some of the best industry experts on the sipnatech online platform.",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-card p-8 rounded-lg border hover:shadow-lg transition-all duration-300 animate-fade-in hover-scale"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="mb-6">
                <img 
                  src={feature.icon} 
                  alt={feature.title}
                  className="w-20 h-20 object-contain"
                />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
