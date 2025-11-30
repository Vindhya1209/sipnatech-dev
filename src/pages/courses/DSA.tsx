// DSA.tsx
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Users, Award, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import CourseNavigation from "@/components/CourseNavigation";
import EnrollmentDialog from "@/components/EnrollmentDialog";
import dsaImage from "@/assets/dsa-1.png";
import { Helmet } from "react-helmet";

/*
  Curriculum source: 30-Day Detailed DSA Syllabus (uploaded PDF).
  File reference: :contentReference[oaicite:1]{index=1}
*/

const DSA = () => {
  const [enrollDialogOpen, setEnrollDialogOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [shouldDownloadAfterClose, setShouldDownloadAfterClose] = useState(false);

  // Auto-download after dialog closes
  useEffect(() => {
    if (!downloadDialogOpen && shouldDownloadAfterClose) {
      const link = document.createElement("a");
      link.href = "/30_Day_DSA_Detailed_Syllabus.pdf";
      link.download = "SipnaTech-DSA-Syllabus.pdf";
      link.click();
      setShouldDownloadAfterClose(false);
    }
  }, [downloadDialogOpen, shouldDownloadAfterClose]);

  const highlights = [
    {
      title: "Master Data Structures",
      description: "Arrays, Linked Lists, Stacks, Queues, Trees, Graphs, Hashing & Maps."
    },
    {
      title: "Algorithmic Thinking",
      description: "Sorting, Searching, Recursion, Backtracking, Greedy, Dynamic Programming."
    },
    {
      title: "30-Day Structured Plan",
      description: "Topic-by-topic daily learning path for interviews and coding rounds."
    },
    {
      title: "Coding Interview Prep",
      description: "Solve real problems from LeetCode, GFG, InterviewBit & CodeStudio."
    },
    {
      title: "Time & Space Complexity",
      description: "Analyze efficiency using Big O notation—critical for placements."
    },
    {
      title: "DSA for Any Programming Language",
      description: "Works for Python, Java, C++, JavaScript learners."
    }
  ];

  const outcomes = [
    "Strong foundation in DSA required for top tech interviews",
    "Ability to solve easy → medium → hard problems efficiently",
    "Understand patterns like sliding window, two pointers, recursion & DP",
    "Master implementation & logic building for all major data structures",
    "Be interview-ready for product & service-based companies"
  ];

  // Curriculum extracted & structured from uploaded PDF :contentReference[oaicite:2]{index=2}
  const curriculum = [
    {
      title: "Week 1: Arrays, Sorting & Searching",
      topics: [
        "Introduction to DSA & Complexity (Big O, Ω, Θ)",
        "Arrays basics & memory layout",
        "Array operations: insert, delete, search",
        "Array problems: reverse, 2nd largest, count even/odd",
        "Two pointer technique problems",
        "Sorting basics: Bubble, Selection, Insertion",
        "Searching: Linear & Binary Search",
        "Practice Day + Revision"
      ]
    },
    {
      title: "Week 2: Recursion, Strings & Patterns",
      topics: [
        "Recursion basics & call stack",
        "Advanced recursion & Backtracking",
        "Subsets, permutations generation",
        "Strings basics & string problems",
        "Pattern printing & recursion patterns",
        "Practice Day + Revision"
      ]
    },
    {
      title: "Week 3: Linked List, Stack, Queue",
      topics: [
        "Singly Linked List basics & operations",
        "Reverse LL, detect loop, middle element",
        "Stack (array & LL), stack applications",
        "Queue & Circular Queue",
        "Stack & queue applications: postfix eval, infix→postfix",
        "Practice Day + Revision"
      ]
    },
    {
      title: "Week 4: Trees, Graphs, Advanced Topics",
      topics: [
        "Binary Tree basics, DFS & BFS",
        "Binary Search Tree operations",
        "Graphs basics, adjacency list/matrix",
        "Graph algorithms: BFS, DFS, cycle detection",
        "Advanced Sorting: Merge Sort, Quick Sort",
        "Hashing, HashMap, frequency maps",
        "Dynamic Programming basics & patterns",
        "Final Mock Test + Revision"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Data Structures & Algorithms (DSA) | Sipnatech</title>
        <meta name="description" content="Master DSA with Arrays, Linked Lists, Trees, Graphs, Recursion, Sorting, Searching, Dynamic Programming & 200+ practice problems." />
      </Helmet>

      <Navbar />
      <CourseNavigation courseName="Data Structures & Algorithms (DSA)" />

      <main>
        {/* Hero Section */}
        <section className="relative py-4 lg:py-8 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
                  <span className="text-primary font-semibold">Coding Interview Preparation</span>
                </div>

                <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                  Data Structures & Algorithms 
                </h1>

                <p className="text-lg text-muted-foreground mb-8">
                  Learn DSA from basics to advanced using a structured 30-day plan designed
                  for coding interviews and placements.
                </p>

                <div className="flex flex-wrap gap-6 mb-8">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="text-foreground">630+ Students</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    <span className="text-foreground">Beginner → Advanced</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Button size="lg" className="text-lg px-8" onClick={() => setEnrollDialogOpen(true)}>
                    Enroll Now
                  </Button>

                  <Button
                    size="lg"
                    className="text-lg px-8"
                    onClick={() => setDownloadDialogOpen(true)}
                  >
                    Download Curriculam
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                  <img
                    src={dsaImage}
                    alt="Data Structures and Algorithms"
                    className="w-full h-full "
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="py-8 lg:py-8 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Course Highlights
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Structured learning path designed for coding interviews and placement preparation.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {highlights.map((h, i) => (
                <Card key={i} className="border-border hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <CheckCircle className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{h.title}</h3>
                    <p className="text-muted-foreground">{h.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Curriculum */}
        <section className="py-8 lg:py-8 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Course Curriculum
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Complete 30-day structured DSA syllabus (from uploaded PDF).  
                
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
              {curriculum.map((mod, idx) => (
                <Card key={idx} className="border-border">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-4">{mod.title}</h3>

                    <ul className="space-y-2 text-muted-foreground">
                      {mod.topics.map((t, i) => (
                        <li key={i} className="flex gap-2">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Learning Outcomes */}
        <section className="py-8 lg:py-8 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8 text-center">
                Learning Outcomes
              </h2>

              <Card className="border-border">
                <CardContent className="p-8">
                  <p className="text-muted-foreground mb-6">
                    By the end of this program, you will be able to:
                  </p>

                  <div className="space-y-4">
                    {outcomes.map((o, i) => (
                      <div key={i} className="flex gap-3">
                        <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                        <p className="text-foreground">{o}</p>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-8" />

                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      Start Your DSA Journey
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Build strong logic, problem-solving skills and crack coding interviews.
                    </p>

                    <Button size="lg" className="text-lg px-8" onClick={() => setEnrollDialogOpen(true)}>
                      Enroll Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* Popups */}
      <EnrollmentDialog
        open={enrollDialogOpen}
        onOpenChange={setEnrollDialogOpen}
        courseName="Data Structures & Algorithms (DSA)"
      />

      <EnrollmentDialog
        open={downloadDialogOpen}
        onOpenChange={setDownloadDialogOpen}
        courseName="Data Structures & Algorithms"
        isDownloadMode={true}
        onDownloadSuccess={() => setShouldDownloadAfterClose(true)}
      />
    </>
  );
};

export default DSA;
