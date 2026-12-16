import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, Github, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getProject, projects } from "@/data/projects";

const ProjectDetail = () => {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const project = getProject(id);

  // Start at the first picture whenever a different project opens.
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <p className="text-muted-foreground mb-6">
            This project does not exist. Choose one from the portfolio instead.
          </p>
          <Button asChild>
            <Link to="/portfolio">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const nextImage = () =>
    setCurrentImageIndex((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
  const prevImage = () =>
    setCurrentImageIndex((prev) => (prev === 0 ? project.images.length - 1 : prev - 1));

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <Button asChild variant="ghost" className="mb-8">
          <Link to="/portfolio">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Portfolio
          </Link>
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl mx-auto"
        >
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{project.title}</h1>
            <p className="text-xl text-muted-foreground mb-6">{project.description}</p>
            <div className="flex flex-wrap gap-3 text-sm mb-6">
              <div className="px-4 py-2 bg-primary/20 rounded-lg">
                <span className="text-muted-foreground">Category: </span>
                <span className="font-semibold">{project.category}</span>
              </div>
              <div className="px-4 py-2 bg-primary/20 rounded-lg">
                <span className="text-muted-foreground">Duration: </span>
                <span className="font-semibold">{project.duration}</span>
              </div>
              <div className="px-4 py-2 bg-primary/20 rounded-lg">
                <span className="text-muted-foreground">Role: </span>
                <span className="font-semibold">{project.role}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {project.github ? (
                <Button asChild size="lg">
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-5 w-5" /> View Code on GitHub
                  </a>
                </Button>
              ) : (
                <Button asChild size="lg">
                  <Link to="/contact">
                    <Mail className="mr-2 h-5 w-5" /> Ask Me About This Project
                  </Link>
                </Button>
              )}
              <Button asChild size="lg" variant="outline">
                <Link to={`/portfolio/${nextProject.id}`}>
                  Next Project: {nextProject.title}
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Image Gallery */}
          <Card className="mb-6 overflow-hidden bg-card/50 backdrop-blur-sm">
            <CardContent className="p-0">
              <div className="relative aspect-[3/4] md:aspect-video">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${project.id}-${currentImageIndex}`}
                    src={project.images[currentImageIndex]}
                    alt={`${project.title} picture ${currentImageIndex + 1} of ${project.images.length}`}
                    className="w-full h-full object-contain bg-muted"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                  />
                </AnimatePresence>
                {project.images.length > 1 && (
                  <>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label="Previous picture"
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                      onClick={prevImage}
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label="Next picture"
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                      onClick={nextImage}
                    >
                      <ChevronRight className="h-6 w-6" />
                    </Button>
                    <span className="absolute bottom-4 right-4 text-xs font-semibold px-2 py-1 rounded bg-background/85">
                      {currentImageIndex + 1} / {project.images.length}
                    </span>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Thumbnails */}
          {project.images.length > 1 && (
            <div className="flex flex-wrap gap-3 mb-12">
              {project.images.map((image, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrentImageIndex(index)}
                  aria-label={`Show picture ${index + 1}`}
                  aria-pressed={index === currentImageIndex}
                  className={`w-16 h-20 md:w-20 md:h-24 overflow-hidden rounded-lg border-2 transition ${
                    index === currentImageIndex
                      ? "border-primary"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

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
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start text-muted-foreground">
                      <span className="w-2 h-2 bg-primary rounded-full mr-3 mt-2 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Technologies */}
          <Card className="bg-card/50 backdrop-blur-sm mb-12">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4">Technologies Used</h2>
              <div className="flex flex-wrap gap-3">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-primary/20 text-primary rounded-lg font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <Link to="/portfolio">
                <ArrowLeft className="mr-2 h-4 w-4" /> All Projects
              </Link>
            </Button>
            <Button asChild>
              <Link to="/contact">
                <Mail className="mr-2 h-4 w-4" /> Contact Me
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectDetail;
