import { motion } from "framer-motion";
import { GraduationCap, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import profileImage from "@/assets/profile.jpg";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const About = () => {
  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "University of Central Punjab",
      period: "Present",
      status: "In Progress",
    },
    {
      degree: "Intermediate (I.C.S)",
      institution: "City College",
      period: "2022 - 2023",
      status: "Completed",
    },
  ];

  const experience = [
    {
      role: "App Developer",
      company: "Adroit Spark Software LLC",
      period: "Current (5 months)",
      description:
        "Developing cross-platform mobile applications using React Native and Flutter, implementing complex features and UI components.",
    },
    {
      role: "App Development Intern",
      company: "Adroit Spark Software LLC",
      period: "3 months",
      description:
        "Learned mobile app development fundamentals, worked on real projects, and contributed to team deliverables.",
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
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Passionate app developer with a focus on creating exceptional mobile
            experiences
          </p>
        </motion.div>

        {/* Bio Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto mb-20"
        >
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <img
                  src={profileImage}
                  alt="Amer Hussain"
                  className="w-48 h-48 rounded-lg object-cover border-2 border-primary"
                />
                <div>
                  <h2 className="text-2xl font-bold mb-4">Who I Am</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    I'm Amer Hussain, an App Developer currently working at Adroit
                    Spark Software LLC and pursuing my Bachelor's degree in Computer
                    Science at the University of Central Punjab.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    My journey in software development started with a passion for
                    creating intuitive and efficient mobile applications. I
                    specialize in React Native and Flutter, building cross-platform
                    apps that deliver seamless user experiences. Right now I am
                    working on NutriFit, my final-year project — a budget-aware
                    diet planner for Pakistan — and I also contribute to SkillSwap
                    and Drop4Life, two AI-powered apps built with React Native,
                    TypeScript, Supabase and Gemini.
                  </p>
                  <div className="flex flex-wrap gap-3 mt-6">
                    <Button asChild>
                      <Link to="/portfolio">See My Projects</Link>
                    </Button>
                    <Button asChild variant="outline">
                      <a href="https://github.com/amerhussain1" target="_blank" rel="noopener noreferrer">
                        My GitHub
                      </a>
                    </Button>
                    <Button asChild variant="ghost">
                      <Link to="/contact">Contact Me</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Education Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            <GraduationCap className="inline-block mr-2 h-8 w-8 text-primary" />
            Education
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="card-hover bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-semibold">{edu.degree}</h3>
                      <span className="text-sm px-3 py-1 bg-primary/20 text-primary rounded-full">
                        {edu.status}
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-1">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-muted-foreground">{edu.period}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Work Experience */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            <Briefcase className="inline-block mr-2 h-8 w-8 text-primary" />
            Work Experience
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="card-hover bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-1">{exp.role}</h3>
                    <p className="text-primary mb-2">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mb-3">
                      {exp.period}
                    </p>
                    <p className="text-muted-foreground">{exp.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
