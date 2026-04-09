import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const projects = [
  {
    title: "E-Learning Platform",
    description:
      "E-Learning website is one of the modern learning platforms used by students world-wide and allows users to access high-quality courses in interactive and various digital formats.",
    tech: ["React", "Node.js", "Tailwind CSS"],
    github: "#",
    live: "#",
  },
  {
    title: "Oromia Tourism",
    description:
      "Oromia Tourism is one of the emerging tourism platforms used by travelers world-wide and allows users to explore high-quality cultural, historical, and natural attractions in various digital formats.",
    tech: ["React", "Rapid API", "Tailwind CSS"],
    github: "#",
    live: "#",
  },
  {
    title: "Job Finder",
    description:
      "Job Finder is one of the modern employment platforms used by job seekers world-wide and allows users to discover high-quality job opportunities in various industries and digital formats.",
    tech: ["React", "Node.js", "SCSS"],
    github: "#",
    live: "#",
  },
  {
    title: "StreamHub",
    description:
      "A modern video streaming platform where users can explore trending videos, upload content, and discover the latest uploads across various categories.",
    tech: ["React", "Node.js", "MongoDB"],
    github: "#",
    live: "#",
  },
  {
    title: "ODA Special Boarding School",
    description:
      "A professional school website designed to empower students for success, featuring information about programs, admissions, and campus life.",
    tech: ["React", "Tailwind CSS", "TypeScript"],
    github: "#",
    live: "#",
  },
  {
    title: "Farmer with Market",
    description:
      "A platform connecting farmers directly to the market, enabling them to sell produce, access market prices, and reach buyers without intermediaries.",
    tech: ["React", "Node.js", "Express.js"],
    github: "#",
    live: "#",
  },
];

const ProjectsSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6" ref={ref}>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          My <span className="text-gradient">Projects</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
          A selection of projects I've worked on
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className="group rounded-lg bg-card border border-border overflow-hidden card-hover flex flex-col"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Color accent bar */}
              <div className="h-1 bg-gradient-primary" />

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-semibold text-foreground mb-3">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                  {p.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs font-mono px-2.5 py-1 rounded-full bg-secondary text-primary">
                      #{t.toLowerCase().replace(/[\s.]/g, "")}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button asChild variant="outline" size="sm" className="flex-1 border-border text-foreground hover:bg-secondary">
                    <a href={p.github} target="_blank" rel="noopener noreferrer">
                      <Github size={16} className="mr-1.5" /> Code
                    </a>
                  </Button>
                  <Button asChild size="sm" className="flex-1 bg-gradient-primary text-primary-foreground hover:opacity-90">
                    <a href={p.live} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={16} className="mr-1.5" /> Demo
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
