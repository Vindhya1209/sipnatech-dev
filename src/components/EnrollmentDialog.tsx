import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, MessageSquare } from "lucide-react";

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
    
    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address",
        variant: "destructive"
      });
      return;
    }

    // Phone validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phone.replace(/[\s-]/g, ''))) {
      toast({
        title: "Invalid Phone",
        description: "Please enter a valid 10-digit phone number",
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
    // Validate before sending
    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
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

    const mailtoLink = `mailto:${ownerEmail}?subject=${encodeURIComponent('Enrollment Request - ' + courseName)}&body=${encodeURIComponent(emailBody)}`;
    window.location.href = mailtoLink;
  };

  const handleWhatsAppClick = () => {
    // Validate before sending
    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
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
              placeholder="Enter your full name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="10-digit phone number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Additional Message (Optional)</Label>
            <Textarea
              id="message"
              placeholder="Any questions or special requirements?"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={3}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              onClick={handleEmailClick}
              variant="outline"
              className="flex-1"
              disabled={!formData.name || !formData.email || !formData.phone}
            >
              <Mail className="w-4 h-4 mr-2" />
              Send Email
            </Button>
            <Button
              type="button"
              onClick={handleWhatsAppClick}
              className="flex-1"
              disabled={!formData.name || !formData.email || !formData.phone}
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EnrollmentDialog;
