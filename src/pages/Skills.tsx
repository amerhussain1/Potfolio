import { motion } from "framer-motion";
import { Code2, Smartphone, Database, GitBranch } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
const Skills = () => {
  const skillCategories = [
    {
      category: "Mobile Development",
      icon: Smartphone,
      skills: [
        { name: "React Native (CLI + TypeScript)" },
        { name: "Flutter" },
        { name: "React Navigation" },
        { name: "Redux Toolkit / TanStack Query" },
      ],
    },
    {
      category: "Programming Languages",
      icon: Code2,
      skills: [
        { name: "JavaScript/TypeScript" },
        { name: "C++" },
        { name: "Dart" },
      ],
    },
    {
      category: "Backend & Database",
      icon: Database,
      skills: [
        { name: "Supabase (Postgres, Auth, RLS, Edge Functions)" },
        { name: "Firebase" },
        { name: "Gemini AI Integration" },
        { name: "REST APIs" },
        { name: "SQL / PostGIS" },
      ],
    },
    {
      category: "Tools & Technologies",
      icon: GitBranch,
      skills: [
        { name: "Git & GitHub" },
        { name: "VS Code" },
        { name: "React + Vite + Tailwind CSS" },
        { name: "Figma" },
      ],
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
            My <span className="gradient-text">Skills</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, categoryIndex) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1 }}
              >
                <Card className="card-hover bg-card/50 backdrop-blur-sm h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 bg-primary/20 rounded-lg">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <h2 className="text-2xl font-bold">{category.category}</h2>
                    </div>
                    <div className="space-y-3">
                      {category.skills.map((skill, skillIndex) => (
                        <motion.div
                          key={skillIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            delay: categoryIndex * 0.1 + skillIndex * 0.1,
                          }}
                          className="font-medium border-b border-border pb-2"
                        >
                          {skill.name}
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
        {/* Additional Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-center">
                Other Competencies
              </h2>
              <div className="flex flex-wrap gap-3 justify-center">
                {[
                  "Responsive Design",
                  "UI/UX Implementation",
                  "State Management",
                  "API Integration",
                  "App Deployment",
                  "Performance Optimization",
                  "Cross-platform Development",
                  "Agile Methodology",
                  "Problem Solving",
                  "Team Collaboration",
                ].map((skill, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium hover:bg-primary/30 transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};
export default Skills;