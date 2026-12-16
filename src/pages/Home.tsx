import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github } from "lucide-react";
import { projects } from "@/data/projects";
import profileImage from "@/assets/profile.jpg";
import heroBg from "@/assets/hero-bg.jpg";
const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
        </div>
        <div className="container mx-auto px-4 z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex-1 text-center lg:text-left"
            >
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                Hi, I'm{" "}
                <span className="gradient-text">Amer Hussain</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8">
                React Native & Flutter app developer building AI-powered mobile apps — currently working on NutriFit, my final-year project at UCP.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <Button asChild size="lg" className="hero-gradient glow-effect">
                  <Link to="/portfolio">
                    View My Work
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/contact">Contact Me</Link>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <a href="https://github.com/amerhussain1" target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-5 w-5" /> GitHub
                  </a>
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 flex justify-center"
            >
              <div className="relative">
                <div className="absolute inset-0 hero-gradient rounded-full blur-3xl opacity-30 animate-pulse" />
                <img
                  src={profileImage}
                  alt="Amer Hussain"
                  className="relative w-64 h-64 md:w-96 md:h-96 rounded-full object-cover border-4 border-primary glow-effect"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Quick Stats */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: `${projects.length}`, label: "Projects in Portfolio" },
              { number: "2", label: "Mobile Frameworks (RN + Flutter)" },
              { number: "2026", label: "FYP — NutriFit" },
              { number: "UCP", label: "BSCS Student" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h3 className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.number}
                </h3>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
export default Home;