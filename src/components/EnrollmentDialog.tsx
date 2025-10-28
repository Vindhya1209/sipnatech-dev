import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, MessageSquare } from "lucide-react";
import { z } from "zod";

const enrollmentSchema = z.object({
  name: z.string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters" })
    .max(100, { message: "Name must be less than 100 characters" }),
  email: z.string()
    .trim()
    .email({ message: "Invalid email address" })
    .max(255, { message: "Email must be less than 255 characters" }),
  phone: z.string()
    .trim()
    .regex(/^[0-9]{10}$/, { message: "Phone must be a valid 10-digit number" }),
  message: z.string()
    .max(1000, { message: "Message must be less than 1000 characters" })
    .optional()
});

interface EnrollmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  courseName: string;
  coursePrice: string;
}

const EnrollmentDialog = ({ open, onOpenChange, courseName, coursePrice }: EnrollmentDialogProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const ownerEmail = "info@sipnatech.com";
  const ownerPhone = "919121114555";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate with Zod schema
    const result = enrollmentSchema.safeParse({
      name: formData.name,
      email: formData.email,
      phone: formData.phone.replace(/[\s-]/g, ''),
      message: formData.message
    });

    if (!result.success) {
      const firstError = result.error.errors[0];
      toast({
        title: "Validation Error",
        description: firstError.message,
        variant: "destructive"
      });
      return;
    }

    const emailBody = `New Course Enrollment Request

Course: ${courseName}
Price: ${coursePrice}

Student Details:
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Message: ${formData.message || 'N/A'}`;

    const whatsappMessage = `*New Enrollment Request*%0A%0A*Course:* ${encodeURIComponent(courseName)}%0A*Price:* ${encodeURIComponent(coursePrice)}%0A%0A*Student Details:*%0AName: ${encodeURIComponent(formData.name)}%0AEmail: ${encodeURIComponent(formData.email)}%0APhone: ${encodeURIComponent(formData.phone)}${formData.message ? `%0A%0AMessage: ${encodeURIComponent(formData.message)}` : ''}`;

    toast({
      title: "Enrollment Request Sent!",
      description: "We'll contact you shortly with course details.",
    });

    onOpenChange(false);
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleEmailClick = () => {
    // Validate with Zod schema
    const result = enrollmentSchema.safeParse({
      name: formData.name,
      email: formData.email,
      phone: formData.phone.replace(/[\s-]/g, ''),
      message: formData.message
    });

    if (!result.success) {
      const firstError = result.error.errors[0];
      toast({
        title: "Validation Error",
        description: firstError.message,
        variant: "destructive"
      });
      return;
    }

    const emailBody = `New Course Enrollment Request

Course: ${courseName}
Price: ${coursePrice}

Student Details:
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Message: ${formData.message || 'N/A'}`;

    // Use Gmail compose URL
    const subject = encodeURIComponent(`Enrollment Request - ${courseName}`);
    const body = encodeURIComponent(emailBody);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${ownerEmail}&su=${subject}&body=${body}`;
    window.open(gmailUrl, "_blank");

    toast({
      title: "Opening Gmail...",
      description: "Your Gmail compose window will open shortly.",
    });
  };

  const handleWhatsAppClick = () => {
    // Validate with Zod schema
    const result = enrollmentSchema.safeParse({
      name: formData.name,
      email: formData.email,
      phone: formData.phone.replace(/[\s-]/g, ''),
      message: formData.message
    });

    if (!result.success) {
      const firstError = result.error.errors[0];
      toast({
        title: "Validation Error",
        description: firstError.message,
        variant: "destructive"
      });
      return;
    }

    const whatsappMessage = `*New Enrollment Request*%0A%0A*Course:* ${courseName}%0A*Price:* ${coursePrice}%0A%0A*Student Details:*%0AName: ${formData.name}%0AEmail: ${formData.email}%0APhone: ${formData.phone}${formData.message ? `%0A%0AMessage: ${formData.message}` : ''}`;

    const whatsappUrl = `https://web.whatsapp.com/send?phone=${ownerPhone}&text=${whatsappMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Enroll in {courseName}</DialogTitle>
          <DialogDescription>
            Fill in your details and we'll contact you shortly to complete your enrollment
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              aria-required="true"
              aria-label="Full Name"
              maxLength={100}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              aria-required="true"
              aria-label="Email Address"
              maxLength={255}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="10-digit phone number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
              aria-required="true"
              aria-label="Phone Number"
              pattern="[0-9]{10}"
              maxLength={10}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Additional Message (Optional)</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Any questions or special requirements?"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={3}
              aria-label="Additional Message"
              maxLength={1000}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              onClick={handleEmailClick}
              variant="outline"
              className="flex-1"
              disabled={!formData.name || !formData.email || !formData.phone}
              aria-label="Send enrollment request via email"
            >
              <Mail className="w-4 h-4 mr-2" aria-hidden="true" />
              Send Email
            </Button>
            <Button
              type="button"
              onClick={handleWhatsAppClick}
              className="flex-1"
              disabled={!formData.name || !formData.email || !formData.phone}
              aria-label="Send enrollment request via WhatsApp"
            >
              <MessageSquare className="w-4 h-4 mr-2" aria-hidden="true" />
              WhatsApp
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EnrollmentDialog;
