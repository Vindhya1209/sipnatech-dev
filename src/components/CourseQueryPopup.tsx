import { useEffect, useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import coursePopupImage from "@/assets/course-popup.png"; // rename your uploaded image here
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const CourseQueryPopup = () => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", mobile: "", message: "" });

  // Automatically open after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const { name, email, mobile, message } = form;
    if (!name || !email || !mobile) {
      alert("Please fill all fields!");
      return;
    }

    // WhatsApp message
    const whatsappNumber = "919121114555"; // Replace with client/CEO’s number
    const whatsappText = `Hello, I'm ${name}.\nEmail: ${email}\nMobile: ${mobile}\nMessage: ${message}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`, "_blank");

    // Email (opens Gmail compose)
    const subject = "New Course Inquiry from Sipnatech Website";
    const body = `Name: ${name}\nEmail: ${email}\nMobile: ${mobile}\nMessage: ${message}`;
    window.open(`mailto:info@sipnatech.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);

    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-md p-0 overflow-hidden rounded-xl">
        {/* Header Image */}
        <div className="relative">
          {/* <img src={coursePopupImage} alt="Sipnatech Course" className="w-full object-cover h-40" /> */}
          <h3 className="absolute bottom-2 left-1/2 -translate-x-1/2 text-lg font-semibold text-white bg-primary/70 px-4 py-1 rounded-full shadow-lg">
            Drop a Query
          </h3>
        </div>

        {/* Form Section */}
        <div className="p-6 space-y-4">
          <div>
            <Label>Name</Label>
            <Input name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" />
          </div>

          <div>
            <Label>Email</Label>
            <Input name="email" value={form.email} onChange={handleChange} placeholder="Enter your email" />
          </div>

          <div>
            <Label>Mobile</Label>
            <Input name="mobile" value={form.mobile} onChange={handleChange} placeholder="Enter your mobile number" />
          </div>

          <div>
            <Label>Message (Optional)</Label>
            <Input name="message" value={form.message} onChange={handleChange} placeholder="Type your query" />
          </div>

          {/* Buttons */}
          <div className="flex justify-between mt-6">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button className="bg-primary hover:bg-primary/90" onClick={handleSubmit}>
              Send
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CourseQueryPopup;
