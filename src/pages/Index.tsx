import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import PopularCourses from "@/components/PopularCourses";
import CertificationSection from "@/components/CertificationSection";
import Accreditations from "@/components/Accreditations";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <>
      <SEO 
        title="Sipnatech - Leading Software Training Institute | IBM & Microsoft Partner"
        description="Expert courses in Data science with AI,  Data Analytics, Business Analytics,Gen AI, ChatGPT,Prommpt Engineering, Robotics with ML,Machine Learning, AWS, Data Science,  Digital Marketing,Azure Data Engineering, Azure Data Bricks, Azure DevOps, AWS solution Architect,C, C++, JAVA,Tally, Embedded Systems, PCB Designing. Official certificate partner with IBM and Microsoft. Learn from industry experts with flexible online training."
        keywords="software training in Vijayawada, AI courses, machine learning, AWS certification, data science, digital marketing, IBM certification, Microsoft certification, online training, programming courses"
      />
      <div className="min-h-screen">
        <Navbar />
        <Hero />
        {/* <Features /> */}
        <PopularCourses />
        <CertificationSection />
        <Accreditations />
        <Testimonials />
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
};

export default Index;
