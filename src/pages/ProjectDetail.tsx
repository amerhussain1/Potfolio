import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
// ✅ Define Project interface
interface Project {
  title: string;
  description: string;
  fullDescription: string;
  tech: string[];
  features: string[];
  images: string[];
  duration: string;
  role: string;
}
// ✅ Import images at the top
import cardSaverImg1 from "@/assets/projects/card-saver-1.jpg";
import calculatorImg1 from "@/assets/projects/calculator-1.jpg";
import autofixiaImg1 from "@/assets/projects/autofixia-1.png";
import autofixiaImg2 from "@/assets/projects/autofixia-2.png";
import tinyTubeImg1 from "@/assets/projects/tiny-tube-1.jpg";
import tinyTubeImg2 from "@/assets/projects/tiny-tube-2.jpg";
import tinyTubeImg3 from "@/assets/projects/tiny-tube-3.jpg";
import tinyTubeImg4 from "@/assets/projects/tiny-tube-4.jpg";
import uagImg1 from "@/assets/projects/uag-1.png";
import uagImg2 from "@/assets/projects/uag-2.png";
import uagImg3 from "@/assets/projects/uag-3.png";
import uagImg4 from "@/assets/projects/uag-4.png";
import uagImg5 from "@/assets/projects/uag-5.png";
import uagImg6 from "@/assets/projects/uag-6.png";
import uagImg7 from "@/assets/projects/uag-7.png";
import school1 from "@/assets/projects/school-app1.png";
import school2 from "@/assets/projects/school-app2.png";
import school3 from "@/assets/projects/school-app3.png";
import school4 from "@/assets/projects/school-app4.png";
import school5 from "@/assets/projects/school-app5.png";
import school6 from "@/assets/projects/school-app6.png";
import school7 from "@/assets/projects/school-app7.png";
import school8 from "@/assets/projects/school-app8.png";
import school9 from "@/assets/projects/school-app9.png";
// ✅ Project data typed with Record<string, Project>
const projectsData: Record<string, Project> = {
  "card-saver": {
    title: "Card Saver",
    description: "Card Saver is a discount card management app.",
    fullDescription: "Users can store and manage discount cards digitally.",
    tech: ["React Native", "Firebase", "Redux"],
    features: ["Digital card storage", "Barcode scanning", "Cloud sync"],
    images: [cardSaverImg1],
    duration: "1 months",
    role: "Lead Developer",
  },
  calculator: {
    title: "Calculator App",
    description: "A modern and elegant calculator app.",
    fullDescription: "Supports both basic and scientific calculations.",
    tech: ["React Native", "JavaScript"],
    features: ["Arithmetic operations", "Scientific calculations"],
    images: [calculatorImg1],
    duration: "3 weeks",
    role: "Solo Developer",
  },
  autofixia: {
    title: "Autofixia",
    description: "Automobile management app with dashboards.",
    fullDescription: "Tracks maintenance, repairs, and service history.",
    tech: ["React Native", "Firebase", "Charts"],
    features: ["Maintenance scheduling", "Cost analytics", "Multi-user support"],
    images: [autofixiaImg1, autofixiaImg2],
    duration: "2 months",
    role: "Lead Developer",
  },
  "tiny-tube": {
    title: "Tiny Tube",
    description: "Kid-safe video streaming app.",
    fullDescription: "Includes parental controls and content filtering.",
    tech: ["React Native", "Video APIs"],
    features: ["Parental controls", "Easy to use", "Safe browsing"],
    images: [tinyTubeImg1, tinyTubeImg2, tinyTubeImg3, tinyTubeImg4],
    duration: "1 months",
    role: "Lead Developer",
  },
  "uag-international": {
    title: "UAG International",
    description: "Car services app with gallery and payments.",
    fullDescription: "Includes vehicle listings, service booking, and payments.",
    tech: ["Flutter", "Supa base", "Payment Integration"],
    features: ["Vehicle listings", "Payment integration", "Transaction history"],
    images: [uagImg1, uagImg2, uagImg3, uagImg4, uagImg5, uagImg6, uagImg7
    ],
    duration: "Continue",
    role: "Lead Developer",
  },
  "school-system": {
    title: "School Management System",
    description:
      "A mobile app designed for parents to monitor their child’s academic journey.",
    fullDescription:
      "This app is built specifically for parents. They can view attendance, exam marks, apply for leave, check the notice board, and access their child’s profile. It also supports an English → Urdu language converter for accessibility.",
    tech: [
      "Flutter",
      "Supabase",
      "Authentication",
      "Parental Dashboard",
      "Language Converter (English → Urdu)",
    ],
    features: [
      "View student attendance",
      "Check exam marks",
      "Apply for leave",
      "Notice board for updates",
      "Child profile management",
      "Multi-language support (English → Urdu)",
    ],
    images: [
      school1,
      school2,
      school3,
      school4,
      school5,
      school6,
      school7,
      school8,
      school9,
    ],
    duration: "Ongoing",
    role: "Lead Developer",
  },
};
// ✅ Rest of your ProjectDetail component (unchanged)
const ProjectDetail = () => {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const project = id ? projectsData[id] : null;
  if (!project) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link to="/portfolio">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Button>
          </Link>
        </div>
      </div>
    );
  }
  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === project.images.length - 1 ? 0 : prev + 1
    );
  };
  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? project.images.length - 1 : prev - 1
    );
  };
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <Link to="/portfolio">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Portfolio
          </Button>
        </Link>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl mx-auto"
        >
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              {project.title}
            </h1>
            <p className="text-xl text-muted-foreground mb-6">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="px-4 py-2 bg-primary/20 rounded-lg">
                <span className="text-muted-foreground">Duration: </span>
                <span className="font-semibold">{project.duration}</span>
              </div>
              <div className="px-4 py-2 bg-primary/20 rounded-lg">
                <span className="text-muted-foreground">Role: </span>
                <span className="font-semibold">{project.role}</span>
              </div>
            </div>
          </div>
          {/* Image Gallery */}
          <Card className="mb-12 overflow-hidden bg-card/50 backdrop-blur-sm">
            <CardContent className="p-0">
              <div className="relative aspect-[3/4] md:aspect-video">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    src={project.images[currentImageIndex]}
                    alt={`${project.title} screenshot ${currentImageIndex + 1
                      }`}
                    className="w-full h-full object-contain bg-muted"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  />
                </AnimatePresence>
                {project.images.length > 1 && (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                      onClick={prevImage}
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                      onClick={nextImage}
                    >
                      <ChevronRight className="h-6 w-6" />
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
          {/* Project Details */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">About the Project</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {project.fullDescription}
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Key Features</h2>
                <ul className="space-y-2">
                  {project.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-center text-muted-foreground"
                    >
                      <span className="w-2 h-2 bg-primary rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          {/* Technologies */}
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4">Technologies Used</h2>
              <div className="flex flex-wrap gap-3">
                {project.tech.map((tech, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-primary/20 text-primary rounded-lg font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};
export default ProjectDetail;