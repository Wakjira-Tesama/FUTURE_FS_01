import { useScrollReveal } from "@/hooks/useScrollReveal";

interface SkillItem {
  name: string;
}

interface SkillCategory {
  title: string;
  color: string;
  skills: SkillItem[];
}

const categories: SkillCategory[] = [
  {
    title: "Frontend",
    color: "from-primary to-primary/60",
    skills: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "React.js" },
      { name: "Redux" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    title: "Backend",
    color: "from-accent to-accent/60",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "MongoDB" },
      { name: "Prisma" },
    ],
  },
  {
    title: "Tools & DevOps",
    color: "from-primary to-accent",
    skills: [
      { name: "Git & GitHub" },
      { name: "Docker" },
      { name: "Figma" },
      { name: "VS Code" },
    ],
  },
];

const SkillsSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="skills" className="py-24 bg-card/30">
      <div className="container mx-auto px-4 md:px-6" ref={ref}>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          My <span className="text-gradient">Skills</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
          Technologies and tools I work with
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {categories.map((cat) => (
            <div key={cat.title} className="p-6 rounded-lg bg-card border border-border card-hover">
              <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${cat.color}`} />
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {cat.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="px-4 py-2 rounded-full bg-secondary text-sm font-medium text-foreground border border-border hover:border-primary hover:text-primary transition-colors cursor-default"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
