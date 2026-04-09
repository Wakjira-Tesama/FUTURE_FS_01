import { Download, Briefcase, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const experience = [
  {
    title: "Full Stack Web Developer Intern",
    org: "Tech Company",
    period: "2024 – Present",
    description: "Building and maintaining web applications using React.js, Node.js, and MongoDB. Collaborating with senior developers on scalable solutions.",
  },
  {
    title: "Freelance Web Developer",
    org: "Self-employed",
    period: "2023 – 2024",
    description: "Designed and developed responsive websites for small businesses, focusing on UI/UX and performance optimization.",
  },
];

const education = [
  {
    title: "Bachelor's in Computer Science",
    org: "University Name",
    period: "2020 – 2024",
    description: "Focused on software engineering, data structures, and web technologies. Graduated with honors.",
  },
  {
    title: "Full Stack Web Development Bootcamp",
    org: "Online Academy",
    period: "2023",
    description: "Intensive program covering React, Node.js, Express, MongoDB (MERN stack).",
  },
];

interface TimelineItemProps {
  title: string;
  org: string;
  period: string;
  description: string;
  isLast: boolean;
}

const TimelineItem = ({ title, org, period, description, isLast }: TimelineItemProps) => (
  <div className="relative pl-8">
    {!isLast && <div className="absolute left-[7px] top-6 bottom-0 w-px bg-border" />}
    <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-gradient-primary border-2 border-background" />
    <div className="pb-8">
      <span className="text-xs font-mono text-primary">{period}</span>
      <h4 className="text-foreground font-semibold mt-1">{title}</h4>
      <p className="text-sm text-muted-foreground">{org}</p>
      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{description}</p>
    </div>
  </div>
);

const ResumeSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="resume" className="py-24 bg-card/30">
      <div className="container mx-auto px-4 md:px-6" ref={ref}>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          My <span className="text-gradient">Resume</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-6">
          Experience and education
        </p>

        <div className="flex justify-center mb-16">
          <Button className="bg-gradient-primary text-primary-foreground hover:opacity-90 glow-primary" size="lg">
            <Download size={18} className="mr-2" /> Download Resume
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-8 flex items-center gap-2">
              <Briefcase size={20} className="text-primary" /> Experience
            </h3>
            {experience.map((item, i) => (
              <TimelineItem key={item.title} {...item} isLast={i === experience.length - 1} />
            ))}
          </div>

          <div>
            <h3 className="text-xl font-semibold text-foreground mb-8 flex items-center gap-2">
              <GraduationCap size={20} className="text-primary" /> Education
            </h3>
            {education.map((item, i) => (
              <TimelineItem key={item.title} {...item} isLast={i === education.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
