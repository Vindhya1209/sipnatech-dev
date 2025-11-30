import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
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
  isDownloadMode?: boolean;
  onDownloadSuccess?: () => void;
}

const EnrollmentDialog = ({
  open,
  onOpenChange,
  courseName,
  isDownloadMode = false,
  onDownloadSuccess
}: EnrollmentDialogProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const ownerEmail = "info@sipnatech.com";
  const ownerPhone = "919121114555";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = enrollmentSchema.safeParse({
      name: formData.name,
      email: formData.email,
      phone: formData.phone.replace(/[\s-]/g, ""),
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

    // ✅ Compose messages
    const emailBody = `New Course ${isDownloadMode ? "Download Request" : "Enrollment Request"}

Course: ${courseName}

Student Details:
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Message: ${formData.message || "N/A"}`;

    const subject = encodeURIComponent(
      `${isDownloadMode ? "Download Request" : "Enrollment Request"} - ${courseName}`
    );
    const body = encodeURIComponent(emailBody);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${ownerEmail}&su=${subject}&body=${body}`;
    const whatsappMessage = `*Sipnatech - New ${isDownloadMode ? "Download Request" : "Enrollment Request"}*%0A%0A*Course:* ${courseName}%0A%0A*Student Details:*%0AName: ${formData.name}%0AEmail: ${formData.email}%0APhone: ${formData.phone}${formData.message ? `%0A%0AMessage: ${formData.message}` : ""}`;
    const whatsappUrl = `https://wa.me/${ownerPhone}?text=${whatsappMessage}`;

    try {
      // ✅ Step 1: Open Gmail first
      window.open(gmailUrl, "_blank");

      // ✅ Step 2: Wait a bit to ensure Gmail loads
      await new Promise((resolve) => setTimeout(resolve, 800));

      // ✅ Step 3: Open WhatsApp after Gmail
      window.open(whatsappUrl, "_blank");

      // ✅ Step 4: Wait again before triggering download
      if (isDownloadMode && onDownloadSuccess) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        onDownloadSuccess();
      }

      // ✅ Step 5: Toast message
      toast({
        title: isDownloadMode ? "Download Request Sent!" : "Enrollment Submitted!",
        description: "Your message was sent via Gmail and WhatsApp successfully."
      });

      // ✅ Step 6: Reset & close
      onOpenChange(false);
      setFormData({ name: "", email: "", phone: "", message: "" });

    } catch (error) {
      console.error("Error sending enrollment:", error);
      toast({
        title: "Error",
        description: "Something went wrong while sending your request.",
        variant: "destructive"
      });
    }
  };

  const handleEmailClick = () => {
    const result = enrollmentSchema.safeParse({
      name: formData.name,
      email: formData.email,
      phone: formData.phone.replace(/[\s-]/g, ""),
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

Student Details:
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Message: ${formData.message || "N/A"}`;

    const subject = encodeURIComponent(`Enrollment Request - ${courseName}`);
    const body = encodeURIComponent(emailBody);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${ownerEmail}&su=${subject}&body=${body}`;
    window.open(gmailUrl, "_blank");

    toast({
      title: "Opening Gmail...",
      description: "Your Gmail compose window will open shortly."
    });
  };

  const handleWhatsAppClick = () => {
    const result = enrollmentSchema.safeParse({
      name: formData.name,
      email: formData.email,
      phone: formData.phone.replace(/[\s-]/g, ""),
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

    const whatsappMessage = `*New Enrollment Request*%0A%0A*Course:* ${courseName}%0A%0A*Student Details:*%0AName: ${formData.name}%0AEmail: ${formData.email}%0APhone: ${formData.phone}${formData.message ? `%0A%0AMessage: ${formData.message}` : ""}`;
    const whatsappUrl = `https://wa.me/${ownerPhone}?text=${whatsappMessage}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {isDownloadMode ? "Download Curriculum" : `Enroll in ${courseName}`}
          </DialogTitle>
          <DialogDescription>
            {isDownloadMode
              ? "Please enter your details to receive the curriculum."
              : "Fill in your details and we'll contact you shortly to complete your enrollment."}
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
              maxLength={10}
            />
          </div>

          {!isDownloadMode && (
            <div className="space-y-2">
              <Label htmlFor="message">Additional Message (Optional)</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Any questions or special requirements?"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                rows={3}
                maxLength={1000}
              />
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-4">
            {!isDownloadMode && (
              <>
                <Button
                  type="button"
                  onClick={handleWhatsAppClick}
                  className="flex-1"
                  disabled={!formData.name || !formData.email || !formData.phone}
                >
                  <MessageSquare className="w-4 h-4 mr-2" /> WhatsApp
                </Button>
              </>
            )}

            <Button type="submit" className="flex-1">
              {isDownloadMode ? "Submit & Download" : "Submit Enrollment"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EnrollmentDialog;
