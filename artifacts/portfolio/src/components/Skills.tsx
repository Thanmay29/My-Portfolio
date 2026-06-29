import { motion } from "framer-motion";
import { 
  SiSpring, SiSpringboot, SiSpringsecurity, 
  SiApachekafka, SiApachehadoop, SiApachespark,
  SiMysql, SiDocker, SiJenkins, SiGithub 
} from "react-icons/si";
import { Database, Server, Code, GitBranch, Layers, LayoutTemplate, Workflow, Cloud, Coffee } from "lucide-react";

export default function Skills() {
  const skillGroups = [
    {
      title: "Backend Development",
      icon: <Server className="text-primary w-5 h-5" />,
      skills: [
        { name: "Java", icon: <Coffee /> },
        { name: "Spring Boot", icon: <SiSpringboot /> },
        { name: "Spring MVC", icon: <SiSpring /> },
        { name: "Spring Security", icon: <SiSpringsecurity /> },
        { name: "RESTful APIs", icon: <LayoutTemplate /> },
        { name: "JPA/Hibernate", icon: <Layers /> },
      ]
    },
    {
      title: "Data Engineering",
      icon: <Workflow className="text-accent w-5 h-5" />,
      skills: [
        { name: "Apache Kafka", icon: <SiApachekafka /> },
        { name: "Hadoop", icon: <SiApachehadoop /> },
        { name: "Apache Spark", icon: <SiApachespark /> },
        { name: "Informatica", icon: <Database /> },
        { name: "HDFS", icon: <Server /> },
      ]
    },
    {
      title: "Databases",
      icon: <Database className="text-primary w-5 h-5" />,
      skills: [
        { name: "MySQL", icon: <SiMysql /> },
        { name: "Query Optimization", icon: <Code /> },
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: <GitBranch className="text-accent w-5 h-5" />,
      skills: [
        { name: "AWS (EC2, S3, RDS)", icon: <Cloud /> },
        { name: "Docker", icon: <SiDocker /> },
        { name: "Jenkins", icon: <SiJenkins /> },
        { name: "CI/CD", icon: <Workflow /> },
        { name: "GitHub", icon: <SiGithub /> },
      ]
    },
    {
      title: "CS Fundamentals",
      icon: <Code className="text-primary w-5 h-5" />,
      skills: [
        { name: "Data Structures & Algorithms", icon: <Code /> },
        { name: "OOP", icon: <Layers /> },
        { name: "SOLID Principles", icon: <LayoutTemplate /> },
        { name: "Design Patterns", icon: <LayoutTemplate /> },
        { name: "Agile/Scrum", icon: <Workflow /> },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 md:px-12 bg-background/50 relative">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-mono">02. Technical Arsenal</h2>
          <div className="h-[1px] bg-border flex-grow max-w-xs"></div>
        </motion.div>

        <div className="space-y-12">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              className="bg-card border border-border rounded-lg p-6 md:p-8 hover:border-primary/30 transition-colors duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                {group.icon}
                <h3 className="text-xl font-mono font-semibold text-foreground">{group.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-3 md:gap-4">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 bg-secondary border border-border px-4 py-2 rounded-md hover:border-primary hover:shadow-[0_0_10px_rgba(59,130,246,0.2)] transition-all duration-300 group"
                    data-testid={`skill-chip-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  >
                    <span className="text-muted-foreground group-hover:text-primary transition-colors">
                      {skill.icon}
                    </span>
                    <span className="font-sans text-sm font-medium text-foreground">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
