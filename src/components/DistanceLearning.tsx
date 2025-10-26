import { Button } from "@/components/ui/button";

const DistanceLearning = () => {
  return (
    <section className="py-16 lg:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center animate-fade-in">
          <p className="text-primary font-semibold mb-2 uppercase tracking-wide">Distance Learning</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
            Build Your Skills Online, Anytime
          </h2>
          <p className="text-muted-foreground text-lg mb-4">
            Want to learn and earn PDUs or CEUs on your schedule — anytime, anywhere? Or, pick up a new skill quickly like, project team leadership or agile? Browse our most popular online courses.
          </p>
          <p className="text-foreground font-semibold mb-8">
            Grow your knowledge and your opportunities with thought leadership, training and tools.
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground hover-scale">
            View All Courses
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DistanceLearning;
