import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";
// ✅ Import images from src/assets/projects
import cardSaverImg from "@/assets/projects/card-saver-1.jpg";
import calculatorImg from "@/assets/projects/calculator-1.jpg";
import autofixiaImg1 from "@/assets/projects/autofixia-1.png";
import autofixiaImg2 from "@/assets/projects/autofixia-2.png";
import tinyTube1 from "@/assets/projects/tiny-tube-1.jpg";
import tinyTube2 from "@/assets/projects/tiny-tube-2.jpg";
import tinyTube3 from "@/assets/projects/tiny-tube-3.jpg";
import tinyTube4 from "@/assets/projects/tiny-tube-4.jpg";
import uag1 from "@/assets/projects/uag-1.png";
import uag2 from "@/assets/projects/uag-2.png";
import uag3 from "@/assets/projects/uag-3.png";
import uag4 from "@/assets/projects/uag-4.png";
import uag5 from "@/assets/projects/uag-5.png";
import uag6 from "@/assets/projects/uag-6.png";
import uag7 from "@/assets/projects/uag-7.png";
// ✅ New imports for School System (9 images)
import school1 from "@/assets/projects/school-app1.png";
import school2 from "@/assets/projects/school-app2.png";
import school3 from "@/assets/projects/school-app3.png";
import school4 from "@/assets/projects/school-app4.png";
import school5 from "@/assets/projects/school-app5.png";
import school6 from "@/assets/projects/school-app6.png";
import school7 from "@/assets/projects/school-app7.png";
import school8 from "@/assets/projects/school-app8.png";
import school9 from "@/assets/projects/school-app9.png";
// ✅ Define Project interface
interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  coverImage: string;
  gallery: string[];
}
const Portfolio = () => {
  const projects: Project[] = [
    {
      id: "uag-international",
      title: "UAG International",
      description:
        "Car services app with sales, repairs, gallery, transactions, and a built-in Language Converter (English → Arabic)",
      tech: [
        "Flutter",
        "Supabase",
        "Payment Integration",
        "Language Converter (English → Arabic)",
      ],
      coverImage: uag1,
      gallery: [uag1, uag2, uag3, uag4, uag5, uag6, uag7],
    },
    {
      id: "school-system",
      title: "School Management System",
      description:
        "A mobile app designed for parents to monitor their child’s academic journey. Parents can view attendance, exam marks, apply for leave, check the notice board, and access their child’s profile in one place.",
      tech: ["Flutter", "Supabase", "Authentication", "Parental Dashboard", "Language Converter (English → Urdu)",
      ],
      coverImage: school1,
      gallery: [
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
    },
    {
      id: "autofixia",
      title: "Autofixia",
      description: "Automobile management app with dashboards and user management",
      tech: ["React Native", "Firebase", "Charts"],
      coverImage: autofixiaImg1,
      gallery: [autofixiaImg1, autofixiaImg2],
    },
    {
      id: "tiny-tube",
      title: "Tiny Tube",
      description: "Kids' safety app with parental controls and content filtering",
      tech: ["Flutter", "Video APIs", "Security"],
      coverImage: tinyTube1,
      gallery: [tinyTube1, tinyTube2, tinyTube3, tinyTube4],
    },
    {
      id: "card-saver",
      title: "Card Saver",
      description: "A React Native app for viewing and managing discount cards",
      tech: ["React Native", "Firebase", "Redux"],
      coverImage: cardSaverImg,
      gallery: [cardSaverImg],
    },
    {
      id: "calculator",
      title: "Calculator App",
      description: "Simple and elegant calculator built with React Native",
      tech: ["React Native", "JavaScript"],
      coverImage: calculatorImg,
      gallery: [calculatorImg],
    },
  ];
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            My <span className="gradient-text">Portfolio</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A showcase of my mobile app development projects
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={`/portfolio/${project.id}`}>
                <Card className="card-hover bg-card/50 backdrop-blur-sm overflow-hidden group h-full">
                  <div className="relative overflow-hidden aspect-[3/4]">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                      <span className="text-primary flex items-center gap-2 font-semibold">
                        View Details <ExternalLink className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-muted-foreground mb-4 text-sm">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="text-xs px-2 py-1 bg-primary/20 text-primary rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Portfolio;