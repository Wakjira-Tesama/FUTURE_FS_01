import { useEffect, useState } from "react";
import { ArrowDown, Code2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const roles = [
  "Full Stack Web Developer",
  "React Enthusiast",
  "Node.js Developer",
  "Problem Solver",
];

const HeroSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = isDeleting ? 40 : 80;

    if (!isDeleting && text === current) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && text === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setText(
        isDeleting ? current.substring(0, text.length - 1) : current.substring(0, text.length + 1)
      );
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" style={{ animation: "float 6s ease-in-out infinite" }} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" style={{ animation: "float 8s ease-in-out infinite 1s" }} />

      <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
        <div className="animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary/50 mb-8">
            <Sparkles size={14} className="text-primary" />
            <span className="text-sm text-muted-foreground">Available for opportunities</span>
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-4 animate-fade-in-up" style={{ animationDelay: "0.1s", opacity: 0 }}>
          Hi, I'm <span className="text-gradient glow-text">Wakjira Tasama</span>
        </h1>

        <div className="h-10 md:h-12 flex items-center justify-center mb-6 animate-fade-in-up" style={{ animationDelay: "0.2s", opacity: 0 }}>
          <Code2 size={22} className="text-primary mr-2" />
          <span className="text-xl md:text-2xl font-mono text-muted-foreground">
            {text}
            <span className="border-r-2 border-primary ml-0.5 animate-pulse">&nbsp;</span>
          </span>
        </div>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.3s", opacity: 0 }}>
          Building modern and scalable web applications with clean code and great user experiences.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.4s", opacity: 0 }}>
          <Button asChild size="lg" className="bg-gradient-primary text-primary-foreground font-semibold px-8 glow-primary hover:opacity-90 transition-opacity">
            <a href="#projects">View Projects</a>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-border text-foreground hover:bg-secondary hover:text-foreground px-8">
            <a href="#contact">Contact Me</a>
          </Button>
        </div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground hover:text-primary transition-colors">
        <ArrowDown size={24} />
      </a>
    </section>
  );
};

export default HeroSection;
