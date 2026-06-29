import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-background relative">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-mono">01. About Me</h2>
          <div className="h-[1px] bg-border flex-grow max-w-xs"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Terminal UI */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 rounded-lg overflow-hidden border border-border bg-card shadow-2xl"
          >
            {/* Terminal Header */}
            <div className="bg-secondary px-4 py-3 flex items-center gap-2 border-b border-border">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="flex-1 text-center flex justify-center items-center gap-2 text-xs font-mono text-muted-foreground">
                <Terminal size={14} />
                thanmay@accenture:~
              </div>
            </div>
            
            {/* Terminal Body */}
            <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto text-[#a8b2d1]">
              <div className="mb-4">
                <span className="text-accent font-semibold">$</span> <span className="text-primary">whoami</span>
                <div className="mt-1 ml-4 text-foreground">Thanmay Patel V</div>
              </div>
              
              <div className="mb-4">
                <span className="text-accent font-semibold">$</span> <span className="text-primary">cat education.txt</span>
                <div className="mt-1 ml-4 text-foreground">
                  <span className="text-muted-foreground">College:</span> Dayananda Sagar College of Engineering (DSCE)<br/>
                  <span className="text-muted-foreground">Degree:</span> B.E. in Information Science & Engineering<br/>
                  <span className="text-muted-foreground">CGPA:</span> 8.69 / 10.0<br/>
                  <span className="text-muted-foreground">Year:</span> 2022 – 2025
                </div>
              </div>

              <div className="mb-4">
                <span className="text-accent font-semibold">$</span> <span className="text-primary">cat location.txt</span>
                <div className="mt-1 ml-4 text-foreground">
                  <span className="text-muted-foreground">Current:</span> Mumbai, Maharashtra<br/>
                  <span className="text-muted-foreground">Home:</span> Bengaluru, Karnataka
                </div>
              </div>

              <div className="mb-4">
                <span className="text-accent font-semibold">$</span> <span className="text-primary">cat status.txt</span>
                <div className="mt-1 ml-4 text-accent font-medium">
                  Open to: Java Backend SDE roles in Bangalore
                </div>
              </div>
              
              <div className="flex">
                <span className="text-accent font-semibold">$</span> 
                <span className="ml-2 w-2 h-4 bg-primary blinking-cursor"></span>
              </div>
            </div>
          </motion.div>

          {/* Bio Text */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-6 font-sans text-muted-foreground text-lg leading-relaxed space-y-6"
          >
            <p>
              I'm a backend engineer passionate about building systems that scale. Currently at <span className="text-primary font-medium">Accenture</span>, I work on production analytics platforms for the banking sector — writing Java microservices, designing ETL pipelines, and making distributed systems more resilient.
            </p>
            <p>
              I believe great software isn't just about what it does, but how reliably it does it under pressure. My approach combines rigorous CS fundamentals with practical experience in high-throughput environments.
            </p>
            <p>
              When I'm not pushing <span className="text-accent">Kafka</span> messages or optimizing <span className="text-primary">SQL</span> queries, I'm exploring system design problems and contributing to open source.
            </p>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
