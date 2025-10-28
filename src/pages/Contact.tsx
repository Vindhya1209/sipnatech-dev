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
  const yourEmail = "sipnatech@gmail.com";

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
      content: "# 40-7-12/A, 3rd Floor, Datta Lords House, Beside PVP Square Mall, Moghalrajpuram Road, Vijayawada - 520010.",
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
      content: "Monday - Friday: 09.00 - 20.00\nSunday & Saturday: 10.30 - 22.30",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="bg-muted py-16 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Contact</h1>
          <p className="text-muted-foreground">
            <Link to="/" className="text-primary hover:underline">Home</Link> » Contact
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="py-16 md:py-24">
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

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Contact;
