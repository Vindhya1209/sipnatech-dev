import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import DistanceLearning from "@/components/DistanceLearning";
import PopularCourses from "@/components/PopularCourses";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <DistanceLearning />
      <PopularCourses />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Index;
