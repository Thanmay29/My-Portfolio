import { motion } from "framer-motion";
import { Mail, Linkedin } from "lucide-react";
import { SiGithub, SiLeetcode } from "react-icons/si";

export default function Contact() {
  const socials = [
    {
      name: "Email",
      icon: <Mail size={24} />,
      href: "mailto:thanmaypatel.v29@gmail.com",
    },
    {
      name: "LinkedIn",
      icon: <Linkedin size={24} />,
      href: "https://linkedin.com/in/thanmay-patel-v",
    },
    {
      name: "GitHub",
      icon: <SiGithub size={24} />,
      href: "https://github.com/Thanmay29",
    },
    {
      name: "LeetCode",
      icon: <SiLeetcode size={24} />,
      href: "https://leetcode.com/u/thanmay29",
    }
  ];

  return (
    <section id="contact" className="py-32 px-6 md:px-12 bg-background relative flex flex-col items-center justify-center text-center min-h-[70vh]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        <p className="font-mono text-primary mb-4">05. What's Next?</p>
        <h2 className="text-4xl md:text-5xl font-bold font-mono mb-6 text-foreground">Get In Touch</h2>
        
        <p className="text-muted-foreground text-lg mb-12 max-w-lg mx-auto leading-relaxed">
          Open to Java backend SDE roles in Bangalore. Whether you have a question, an opportunity, or just want to say hi, I'll try my best to get back to you!
        </p>

        <a 
          href="mailto:thanmaypatel.v29@gmail.com"
          className="inline-block px-8 py-4 bg-transparent border border-primary text-primary font-mono rounded hover:bg-primary/10 transition-colors mb-16 shadow-[0_0_0_rgba(59,130,246,0)] hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
          data-testid="button-contact-email"
        >
          Say Hello
        </a>

        <div className="flex justify-center gap-6 mb-16">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] p-3 rounded-full bg-secondary border border-border"
              aria-label={social.name}
              data-testid={`link-social-${social.name.toLowerCase()}`}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 p-6 text-center text-sm font-mono text-muted-foreground border-t border-border/30">
        <p>© 2026 Thanmay Patel V. Built with React & ❤️</p>
      </div>
    </section>
  );
}
