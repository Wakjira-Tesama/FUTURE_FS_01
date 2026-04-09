import { Target, Users, Zap, BookOpen } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const strengths = [
  { icon: Zap, title: "Problem Solver", description: "Analytical thinker who loves tackling complex challenges." },
  { icon: Users, title: "Team Player", description: "Strong communicator and collaborator in cross-functional teams." },
  { icon: BookOpen, title: "Fast Learner", description: "Quickly adapts to new technologies and frameworks." },
  { icon: Target, title: "Detail Oriented", description: "Ensures pixel-perfect designs and clean, maintainable code." },
];

const AboutSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6" ref={ref}>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          About <span className="text-gradient">Me</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
          Get to know the developer behind the code
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <p className="text-foreground/90 leading-relaxed text-lg">
              I'm a passionate Full Stack Web Developer currently working as an intern, dedicated to creating impactful
              digital experiences. With a strong foundation in both frontend and backend technologies, I bring ideas to
              life through clean, efficient code.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              My goal is to grow into a senior developer who builds products that make a difference. I'm driven by
              curiosity and a desire to continuously learn and improve. Every project I take on is an opportunity to
              push boundaries and deliver exceptional results.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects,
              or reading about software architecture and best practices.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {strengths.map((s, i) => (
              <div
                key={s.title}
                className="p-5 rounded-lg bg-card border border-border card-hover"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-10 h-10 rounded-md bg-gradient-primary flex items-center justify-center mb-3">
                  <s.icon size={20} className="text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
