// src/components/ChairmanDesk.tsx
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import ceoImage from "@/assets/chairman_cropped.png";

const ChairmanDesk = () => {
  const [openMessage, setOpenMessage] = useState(false);
  const experiences = [
    { logo: "/assets/ibm.png", company: "IBM India Pvt Ltd", role: "Senior Technical Support Executive", years: "2011–2012" },
    { logo: "/assets/ey.png", company: "Ernst & Young", role: "Technical Support Engineer", years: "2012–2015" },
    { logo: "/assets/capgemini.png", company: "Capgemini India", role: "Lotus Domino Administrator", years: "2009–2011" },
    { logo: "/assets/vyapthi.png", company: "Vyapthi Technologies", role: "Network Administrator", years: "2005–2009" },
    { logo: "/assets/excelr.png", company: "ExcelR / 360DigiTMG", role: "Business Partner", years: "2018–2021" },
    { logo: "/assets/sipnatech.png", company: "Sipnatech IT Trainings & Solutions", role: "Founder & Chairman", years: "2018–Present" },
  ];

  return (
    <section className="relative py-4 md:py-6 bg-gradient-to-b from-muted/50 via-background to-muted/40">
      <div className="absolute -z-10 top-10 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/10 blur-3xl rounded-full animate-pulse-slow"></div>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-card rounded-2xl shadow-[var(--card-shadow-hover)] overflow-hidden p-8 md:p-12 animate-fade-in text-center">
          
          <div className="flex justify-center mb-8">
            <img
              src={ceoImage}
              alt="Mr. G. Kishore – Chairman, Sipnatech"
              className="rounded-xl shadow-lg w-64 md:w-72 hover:scale-105 transition-transform duration-500"
            />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">From the Chairman’s Desk</h2>
          <h3 className="text-2xl font-semibold text-primary mb-2">Mr. G. Kishore</h3>
          <p className="text-muted-foreground italic mb-6">
            Chairman – Sipnatech | Former Technical Consultant at IBM, Capgemini & Ernst & Young
          </p>

          <p className="text-muted-foreground text-left mb-8">
            With an illustrious career spanning <strong>18+ years</strong> across global enterprises,
            Mr. Kishore has bridged the gap between technology and transformation...
          </p>

          {/* Timeline */} <div className="text-left"> 
            <h4 className="font-semibold text-foreground mb-3 text-center md:text-left"> Career Journey: </h4> 
            <ul className="relative border-l-2 border-primary/40 ml-6 space-y-4">
             {[ { company: "IBM India Pvt Ltd", role: "Senior Technical Support Executive", years: "2011–2012" }, 
                { company: "Ernst & Young", role: "Technical Support Engineer", years: "2012–2015" }, 
                { company: "Capgemini India", role: "Lotus Domino Administrator", years: "2009–2011" },
                 { company: "Vyapthi Technologies", role: "Network Administrator", years: "2005–2009" }, { company: "ExcelR / 360DigiTMG", role: "Business Partner", years: "2018–2021" }, { company: "Sipnatech IT Trainings & Solutions", role: "Founder & Chairman", years: "2018–Present" }, ].map((exp, i) => ( <li key={i} className="ml-6 relative group"> <div className="absolute -left-3 top-1.5 w-3 h-3 bg-primary rounded-full group-hover:scale-125 transition-transform"></div> <p className="text-foreground font-semibold">{exp.company}</p> <p className="text-sm text-muted-foreground">{exp.role} <span className="text-xs">({exp.years})</span></p> </li> ))} </ul> </div>

          <blockquote className="border-l-4 border-primary pl-4 text-muted-foreground italic mt-8 text-left">
        “True leadership lies in inspiring people to discover their full potential through
        innovation, mentorship, and integrity. At Sipnatech, we aim to shape future-ready
        professionals who redefine success in technology.”
      </blockquote>
          
          <Button
            variant="outline"
            size="lg"
            onClick={() => setOpenMessage(true)}
            className="mt-10 text-primary border-primary hover:bg-primary/10 transition"
          >
            Read Message from the Chairman
          </Button>

          <Dialog open={openMessage} onOpenChange={setOpenMessage}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl font-semibold text-foreground">Message from the Chairman</DialogTitle>
                <DialogDescription className="text-muted-foreground mt-4 leading-relaxed">
                  “At Sipnatech, we don’t just teach — we empower...”
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
};

export default ChairmanDesk;
