import { motion } from "framer-motion";
import { Smartphone, Palette, Database, Zap, Shield, LineChart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    {
      icon: Smartphone,
      title: "Cross-Platform App Development",
      description:
        "Build beautiful, high-performance mobile applications for both iOS and Android using React Native and Flutter, ensuring consistency across platforms.",
      features: [
        "React Native Development",
        "Flutter Development",
        "Native Features Integration",
        "App Store Deployment",
      ],
    },
    {
      icon: Palette,
      title: "UI/UX Implementation",
      description:
        "Transform designs into pixel-perfect, responsive interfaces with smooth animations and intuitive user experiences.",
      features: [
        "Responsive Design",
        "Custom Animations",
        "Design System Implementation",
        "Accessibility Features",
      ],
    },
    {
      icon: Database,
      title: "Backend Integration",
      description:
        "Connect your app to powerful backend services, databases, and APIs for data persistence and real-time updates.",
      features: [
        "Supabase + Firebase Integration",
        "Gemini AI Features",
        "REST API Integration",
        "Database Setup",
        "Real-time Data Sync",
      ],
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description:
        "Ensure your app runs smoothly with optimized code, efficient state management, and fast loading times.",
      features: [
        "Code Optimization",
        "Memory Management",
        "Loading Speed Enhancement",
        "Bundle Size Reduction",
      ],
    },
    {
      icon: Shield,
      title: "App Security",
      description:
        "Implement robust security measures to protect user data and ensure safe authentication processes.",
      features: [
        "Secure Authentication",
        "Data Encryption",
        "API Security",
        "Privacy Compliance",
      ],
    },
    {
      icon: LineChart,
      title: "Business Solutions",
      description:
        "Custom app features tailored to your business needs, including dashboards, analytics, and user management systems.",
      features: [
        "Custom Dashboards",
        "Analytics Integration",
        "User Management",
        "Business Logic Implementation",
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
            My <span className="gradient-text">Services</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive mobile app development solutions to bring your ideas to
            life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="mb-4 p-3 bg-primary/20 rounded-lg w-fit group-hover:bg-primary/30 transition-colors">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-4">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-center text-sm text-muted-foreground"
                        >
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <Card className="max-w-3xl mx-auto bg-gradient-to-r from-primary/20 to-purple-500/20 border-primary/50">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-4">
                Ready to Build Something Amazing?
              </h2>
              <p className="text-muted-foreground mb-6">
                Let's discuss how I can help bring your app idea to life with
                cutting-edge technology and exceptional user experience.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button asChild size="lg">
                  <Link to="/contact">Get In Touch</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/portfolio">See Examples of My Work</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
