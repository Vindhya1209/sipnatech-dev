import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card, CardContent } from "@/components/ui/card";
import heroImage from "@/assets/ibm-certification-hero.jpg";

const IBMCertification = () => {
  const certificationImages = [
    {
      id: 1,
      url: "https://sipnatech.com/wp-content/uploads/2024/09/DOC-20240828-WA0000.-images-0-791x1024.jpg",
      alt: "IBM Certification Document 1"
    },
    {
      id: 2,
      url: "https://sipnatech.com/wp-content/uploads/2024/09/DOC-20240828-WA0000.-images-1-791x1024.jpg",
      alt: "IBM Certification Document 2"
    },
    {
      id: 3,
      url: "https://sipnatech.com/wp-content/uploads/2024/09/DOC-20240828-WA0000.-images-2-791x1024.jpg",
      alt: "IBM Certification Document 3"
    },
    {
      id: 4,
      url: "https://sipnatech.com/wp-content/uploads/2024/09/DOC-20240828-WA0000.-images-3-791x1024.jpg",
      alt: "IBM Certification Document 4"
    },
    {
      id: 5,
      url: "https://sipnatech.com/wp-content/uploads/2024/09/DOC-20240828-WA0000.-images-4-791x1024.jpg",
      alt: "IBM Certification Document 5"
    },
    {
      id: 6,
      url: "https://sipnatech.com/wp-content/uploads/2024/09/DOC-20240828-WA0000.-images-5-791x1024.jpg",
      alt: "IBM Certification Document 6"
    }
  ];

  const courseLogos = [
    { name: "C Programming", url: "https://sipnatech.com/wp-content/uploads/2024/09/C-e1650265205936-324x324-1.png" },
    { name: "C++", url: "https://sipnatech.com/wp-content/uploads/2024/09/cpp.jpg" },
    { name: "C Pro", url: "https://sipnatech.com/wp-content/uploads/2024/09/c-pro.jpg" },
    { name: "DevOps", url: "https://sipnatech.com/wp-content/uploads/2024/09/devops.png" },
    { name: "HTML", url: "https://sipnatech.com/wp-content/uploads/2024/09/html.png" },
    { name: "Java Fundamentals", url: "https://sipnatech.com/wp-content/uploads/2024/09/java-fund.png" },
    { name: "JavaScript", url: "https://sipnatech.com/wp-content/uploads/2024/09/js-s.png" },
    { name: "Node.js", url: "https://sipnatech.com/wp-content/uploads/2024/09/node-js-324x324-1.jpg" },
    { name: "Python", url: "https://sipnatech.com/wp-content/uploads/2024/09/python.png" },
    { name: "Scala", url: "https://sipnatech.com/wp-content/uploads/2024/09/scala.png" },
    { name: "SQL Database", url: "https://sipnatech.com/wp-content/uploads/2024/09/sql-database.jpg" }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-secondary/80"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">IBM Certification</h1>
          <nav className="text-sm">
            <span className="text-white/80">Home</span>
            <span className="mx-2">/</span>
            <span>IBM Certification</span>
          </nav>
        </div>
      </section>

      {/* Certification Gallery Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our IBM Certifications
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              View our students' IBM certification achievements and success stories
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificationImages.map((cert) => (
              <Card key={cert.id} className="group overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={cert.url}
                      alt={cert.alt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Course Logos Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Available Certification Courses
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose from our wide range of technology certification programs
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {courseLogos.map((course, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all hover:-translate-y-1">
                <CardContent className="p-4 flex flex-col items-center justify-center aspect-square">
                  <img
                    src={course.url}
                    alt={course.name}
                    className="w-20 h-20 object-contain mb-3 transition-transform group-hover:scale-110"
                    loading="lazy"
                  />
                  <p className="text-xs text-center font-medium text-foreground">
                    {course.name}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default IBMCertification;
