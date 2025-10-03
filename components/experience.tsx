import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, Calendar, TrendingUp } from "lucide-react"

const experiences = [
  {
    period: "2023 — Present",
    title: "Senior Full-Stack Engineer",
    company: "TechCorp",
    type: "Full-time",
    description:
      "Lead development of core platform features serving 2M+ users. Built and maintained critical components using React, Node.js, and PostgreSQL. Collaborated with cross-functional teams to implement accessibility standards and performance optimizations.",
    achievements: [
      "Improved application performance by 40% through code optimization",
      "Led migration to TypeScript, reducing bugs by 60%",
      "Mentored 5 junior developers and established coding standards",
    ],
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    period: "2021 — 2023",
    title: "Full-Stack Developer",
    company: "StartupXYZ",
    type: "Full-time",
    description:
      "Developed MVP and scaled platform from 0 to 100k users. Built responsive web applications, RESTful APIs, and implemented CI/CD pipelines. Mentored junior developers and established coding standards.",
    achievements: [
      "Built MVP that secured $2M Series A funding",
      "Scaled platform to handle 100k+ concurrent users",
      "Implemented automated testing, reducing deployment issues by 80%",
    ],
    technologies: ["Next.js", "Python", "Django", "MongoDB", "Docker"],
  },
  {
    period: "2019 — 2021",
    title: "Frontend Developer",
    company: "DesignStudio",
    type: "Full-time",
    description:
      "Created pixel-perfect, responsive interfaces for client projects. Collaborated closely with designers to implement complex animations and interactions. Optimized applications for performance and accessibility.",
    achievements: [
      "Delivered 20+ client projects with 100% satisfaction rate",
      "Reduced page load times by 50% through optimization",
      "Established component library used across all projects",
    ],
    technologies: ["React", "Vue.js", "SCSS", "Figma", "Webpack"],
  },
  {
    period: "2018 — 2019",
    title: "Junior Developer",
    company: "WebAgency",
    type: "Full-time",
    description:
      "Built custom WordPress themes and plugins. Developed e-commerce solutions and integrated third-party APIs. Gained experience in full project lifecycle from requirements to deployment.",
    achievements: [
      "Developed 15+ custom WordPress solutions",
      "Integrated payment systems for e-commerce clients",
      "Maintained 99.9% uptime across all client websites",
    ],
    technologies: ["PHP", "WordPress", "MySQL", "jQuery", "Bootstrap"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 gradient-text">Professional Experience</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A journey through various roles and companies, building scalable solutions and leading teams
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="glass-effect group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-8">
                <div className="grid lg:grid-cols-4 gap-6">
                  <div className="lg:col-span-1 space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono">
                      <Calendar className="h-4 w-4" />
                      {exp.period}
                    </div>
                    <Badge variant="outline" className="w-fit">
                      {exp.type}
                    </Badge>
                  </div>

                  <div className="lg:col-span-3 space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{exp.title}</h3>
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-primary" />
                        <span className="text-primary font-semibold">{exp.company}</span>
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">{exp.description}</p>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        <span className="font-medium text-sm">Key Achievements</span>
                      </div>
                      <ul className="space-y-2 ml-6">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary mt-1.5 text-xs">▸</span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="font-mono text-xs hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
