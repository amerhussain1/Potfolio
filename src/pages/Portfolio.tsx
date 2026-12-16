import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github } from "lucide-react";
import { projects, type Project } from "@/data/projects";

const filters = ["All", "Mobile App", "Web App", "Desktop / Console", "Design", "Open Source"] as const;
type Filter = (typeof filters)[number];

const Portfolio = () => {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            My <span className="gradient-text">Portfolio</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {projects.length} projects — mobile apps, web apps, design and open source.
            Tap any project to see its pictures and details.
          </p>
        </motion.div>

        {/* Category filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((item) => (
            <Button
              key={item}
              type="button"
              variant={filter === item ? "default" : "outline"}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
              <span className="ml-2 text-xs opacity-80">
                {item === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === item).length}
              </span>
            </Button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {visible.map((project: Project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(index, 6) * 0.05 }}
            >
              <Card className="card-hover bg-card/50 backdrop-blur-sm overflow-hidden group h-full flex flex-col">
                <Link
                  to={`/portfolio/${project.id}`}
                  aria-label={`View ${project.title} details`}
                  className="relative block overflow-hidden aspect-[3/4]"
                >
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 text-xs font-semibold px-2 py-1 rounded bg-background/85 text-foreground">
                    {project.category}
                  </span>
                </Link>
                <CardContent className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 text-sm flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-1 bg-primary/20 text-primary rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild className="flex-1">
                      <Link to={`/portfolio/${project.id}`}>
                        View Details <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    {project.github && (
                      <Button asChild variant="outline">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} on GitHub`}
                        >
                          <Github className="mr-2 h-4 w-4" /> GitHub
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="text-center text-muted-foreground mt-10">
            No projects in this category yet.
          </p>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
