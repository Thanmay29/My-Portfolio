import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Associate Software Engineer",
      company: "Accenture",
      location: "Mumbai, India",
      period: "Feb 2026 – Present",
      bullets: [
        "Worked on Bank of Baroda ACoE 2.0, a production analytics platform for the BFSI sector",
        "Built scalable Java microservices for high-throughput financial data processing",
        "Contributed to ETL pipelines, REST APIs, and internal tools across microservices architecture",
        "Operated in DC–DR high availability infrastructure within Agile/Scrum sprints"
      ],
      isActive: true
    },
    {
      role: "Associate Software Engineer Trainee",
      company: "Accenture",
      location: "Bengaluru, India",
      period: "Nov 2025 – Feb 2026",
      bullets: [
        "Developed 20+ RESTful APIs using Spring Boot and MySQL with JWT auth and Spring Security",
        "Deployed applications on AWS (EC2, S3, RDS), used Git and CI/CD pipelines for collaboration",
        "Improved database query performance using JPA/Hibernate optimizations"
      ],
      isActive: false
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 md:px-12 bg-background relative">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-mono">03. Experience</h2>
          <div className="h-[1px] bg-border flex-grow max-w-xs"></div>
        </motion.div>

        <div className="relative pl-8 md:pl-0">
          {/* Vertical timeline line */}
          <div className="absolute left-[11px] md:left-1/2 md:-translate-x-[1px] top-2 bottom-2 w-[2px] bg-border">
            <div className="absolute top-0 w-full h-1/3 bg-gradient-to-b from-primary via-primary/50 to-transparent"></div>
          </div>

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                } justify-between items-start md:items-center w-full group`}
              >
                {/* Timeline Dot */}
                <div 
                  className={`absolute left-[-33px] md:left-1/2 md:-translate-x-1/2 mt-1.5 md:mt-0 w-6 h-6 rounded-full border-4 flex items-center justify-center z-10 transition-colors duration-300 ${
                    exp.isActive 
                      ? "border-primary bg-background shadow-[0_0_10px_rgba(59,130,246,0.8)]" 
                      : "border-border bg-background group-hover:border-primary/50"
                  }`}
                >
                  {exp.isActive && <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>}
                </div>

                {/* Content Card */}
                <div className={`w-full md:w-[45%] bg-card border border-border p-6 rounded-lg hover:border-primary/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-all duration-300 relative`}>
                  {/* Small arrow pointing to timeline on desktop */}
                  <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-card border-border border-t border-l transform ${
                    index % 2 === 0 
                      ? "-left-[9px] -rotate-45" 
                      : "-right-[9px] rotate-[135deg]"
                  }`}></div>
                  
                  {/* Small arrow for mobile */}
                  <div className="md:hidden absolute top-6 -left-[9px] w-4 h-4 bg-card border-border border-b border-l transform rotate-45"></div>

                  <h3 className="text-xl font-bold font-sans text-foreground">{exp.role}</h3>
                  
                  <div className="flex items-center gap-2 mt-2 mb-4 text-sm font-mono text-muted-foreground">
                    <Briefcase size={14} className="text-primary" />
                    <span className="text-primary">{exp.company}</span>
                    <span>•</span>
                    <span>{exp.location}</span>
                  </div>
                  
                  <div className="inline-block px-3 py-1 mb-6 text-xs font-mono rounded-full bg-secondary border border-border text-foreground">
                    {exp.period}
                  </div>

                  <ul className="space-y-3">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i} className="text-muted-foreground font-sans text-sm leading-relaxed flex items-start gap-2">
                        <span className="text-accent mt-1 text-xs">▹</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
