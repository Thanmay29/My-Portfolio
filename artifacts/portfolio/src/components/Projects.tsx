import { motion } from "framer-motion";
import { FolderGit2, ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Bank of Baroda ACoE 2.0 – ETL Data Pipeline",
      description: "Production-grade ETL pipeline for real-time banking transactions from Finacle core banking system. Built Java ingestion services that publish to Kafka topics. Implemented Kafka consumers with Dead Letter Topic (DLT) fault-tolerant error handling for zero data loss. Spark processing across a Hadoop cluster with results written to HDFS.",
      stack: ["Java", "Kafka", "Spark", "Hadoop", "HDFS", "MySQL"],
      links: {
        github: null, // internal
        external: null
      }
    },
    {
      title: "Freelancer Platform",
      description: "Full backend platform connecting freelancers and clients. 20+ RESTful APIs with Spring Boot layered architecture (Controller → Service → Repository). JWT + Spring Security RBAC with three roles: Admin, Client, Freelancer. Normalized MySQL schema with 8+ tables, JPA/Hibernate ORM for clean data access.",
      stack: ["Java", "Spring Boot", "MySQL", "AWS", "JWT"],
      links: {
        github: "https://github.com/Thanmay29",
        external: null
      }
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-background/50 relative">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-mono">04. Selected Projects</h2>
          <div className="h-[1px] bg-border flex-grow max-w-xs"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-border rounded-lg p-8 flex flex-col h-full hover:border-primary/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-all duration-300 group"
              data-testid={`project-card-${index}`}
            >
              <div className="flex justify-between items-start mb-8">
                <FolderGit2 className="w-10 h-10 text-primary" />
                <div className="flex gap-4 items-center">
                  {project.links.github && (
                    <a 
                      href={project.links.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="GitHub Repository"
                    >
                      <Github size={20} />
                    </a>
                  )}
                  {project.links.external && (
                    <a 
                      href={project.links.external} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="External Link"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-bold font-sans text-foreground mb-4 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              
              <p className="text-muted-foreground font-sans text-sm leading-relaxed mb-8 flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mt-auto pt-4 border-t border-border/50">
                {project.stack.map((tech, i) => (
                  <span 
                    key={i} 
                    className="font-mono text-xs text-accent"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
