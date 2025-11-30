import { useState } from "react";
import { z, ZodError } from "zod";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { MapPin, Mail, Phone, Clock } from "lucide-react";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  subject: z.string().trim().min(1, "Subject is required").max(200),
  message: z.string().trim().min(1, "Message is required").max(1000),
  acceptTerms: z.boolean().refine((val) => val === true, "You must accept the terms and privacy policy"),
});

type ContactFormData = z.infer<typeof contactSchema>;
type FieldErrors = Record<string, string>;

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
    acceptTerms: false,
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Your static email
  const yourEmail = "info@sipnatech.com"//"sipnatech@gmail.com";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setIsSubmitting(true);

    try {
      const validated = contactSchema.parse(formData);

      // Encode parameters
      const subject = encodeURIComponent(validated.subject);
      const body = encodeURIComponent(
        `Hello, my name is ${validated.name} (${validated.email}).\n\n${validated.message}`
      );

      // ✅ Try to open Gmail compose (works even without local mail client)
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${yourEmail}&su=${subject}&body=${body}`;
      window.open(gmailUrl, "_blank");

      toast({
        title: "Opening Gmail...",
        description: "Your Gmail compose window will open shortly.",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        acceptTerms: false,
      });
    } catch (error) {
      if (error instanceof ZodError) {
        const fieldErrors: FieldErrors = {};
        error.errors.forEach((err) => {
          if (err.path.length > 0) fieldErrors[err.path[0].toString()] = err.message;
        });
        setErrors(fieldErrors);
      } else {
        console.error(error);
        toast({
          title: "Error",
          description: "Something went wrong. Please try again.",
          variant: "destructive",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Our Address",
      content: "# 40-7-12/A, 2rd Floor, Datta Lords House, Beside PVP Square Mall, Moghalrajpuram Road, Vijayawada - 520010.",
    },
    {
      icon: Mail,
      title: "E-mail",
      content: yourEmail,
    },
    {
      icon: Phone,
      title: "Contact",
      content: "Mobile: +91 9121114555",
    },
    {
      icon: Clock,
      title: "Hours of Operation",
      content: "Monday - Friday: 09:00 - 20:00\nSaturday: 09:00 -  14:00",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="bg-muted py-8 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Contact</h1>
          <p className="text-muted-foreground">
            <Link to="/" className="text-primary hover:underline">Home</Link> » Contact
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="py-8 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">

            {/* Left Info */}
            <div>
              <p className="text-primary font-semibold mb-4 uppercase tracking-wide">CONTACT DETAILS</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Get in Touch</h2>

              <div className="space-y-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <info.icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-2">{info.title}</h3>
                      <p className="text-muted-foreground whitespace-pre-line">{info.content}</p>
                    </div>
                  </div>
                ))}

                {/* --- Social Media Links (Aligned with Contact Info) --- */}
                <div className="pt-1 pl-[3.5rem]"> {/* aligns perfectly with icons above */}
                  <h3 className="font-bold text-foreground mb-3">Follow Us</h3>
                  <div className="flex gap-3">
                    <a
                      href="https://www.facebook.com/sipnatech"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center transition-colors"
                      aria-label="Visit our Facebook page"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-9 h-6" fill="red" viewBox="0 0 24 24">
                        <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.2 3-3.2.9 0 1.8.2 1.8.2v2h-1c-1 0-1.3.6-1.3 1.2V12h2.5l-.4 3h-2.1v7A10 10 0 0022 12z" />
                      </svg>
                    </a>

                    <a
                      href="https://twitter.com/sipnatech"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 bg-primary/10  rounded-full flex items-center justify-center transition-colors"
                      aria-label="Visit our Twitter profile"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-9 h-6" fill="red" viewBox="0 0 24 24">
                        <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0012 7.5v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                      </svg>
                    </a>

                    <a
                      href="https://www.linkedin.com/company/sipnatech"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 bg-primary/10  rounded-full flex items-center justify-center transition-colors"
                      aria-label="Visit our LinkedIn page"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-9 h-6" fill="red" viewBox="0 0 24 24">
                        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </a>

                    <a
                      href="https://www.instagram.com/sipnatech"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 bg-primary/10  rounded-full flex items-center justify-center transition-colors"
                      aria-label="Visit our Instagram profile"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-9 h-6" fill="red" viewBox="0 0 24 24">
                        <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 2a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3h10zm-5 3.5A4.5 4.5 0 1016.5 12 4.5 4.5 0 0012 7.5zm0 7A2.5 2.5 0 1114.5 12 2.5 2.5 0 0112 14.5zm4.8-8.3a1 1 0 11-1.3 1.5 1 1 0 011.3-1.5z" />
                      </svg>
                    </a>
                  </div>
                </div>

              </div>

            </div>

            {/* Right Form */}
            <Card className="shadow-[var(--card-shadow-hover)]">
              <CardContent className="p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Ready to Get Started?</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Your email address will not be published. Required fields are marked *
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Input
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={errors.name ? "border-destructive" : ""}
                    />
                    {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <Input
                      type="email"
                      placeholder="Your email address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={errors.email ? "border-destructive" : ""}
                    />
                    {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <Input
                      placeholder="Your subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className={errors.subject ? "border-destructive" : ""}
                    />
                    {errors.subject && <p className="text-destructive text-sm mt-1">{errors.subject}</p>}
                  </div>

                  <div>
                    <Textarea
                      placeholder="Write your message..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={errors.message ? "border-destructive" : ""}
                    />
                    {errors.message && <p className="text-destructive text-sm mt-1">{errors.message}</p>}
                  </div>

                  <div className="flex items-start gap-2">
                    <Checkbox
                      id="terms"
                      checked={formData.acceptTerms}
                      onCheckedChange={(checked) =>
                        setFormData({ ...formData, acceptTerms: checked as boolean })
                      }
                    />
                    <label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
                      Accept terms and privacy policy.
                    </label>
                  </div>
                  {errors.acceptTerms && <p className="text-destructive text-sm">{errors.acceptTerms}</p>}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Opening Gmail..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* Google Maps Section */}
      <section className="w-full h-[200px] md:h-[500px]">
        <iframe
          title="Sipnatech Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3826.308304988278!2d80.64738087468443!3d16.515093029701233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35effbd55eabdb%3A0x86a0639b10b7a3b0!2sPVP%20Square%20Mall!5e0!3m2!1sen!2sin!4v1708232709001!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="rounded-lg shadow-lg"
        ></iframe>
      </section>


      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Contact;
