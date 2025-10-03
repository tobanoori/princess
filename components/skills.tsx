import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Code, Database, Cloud, Wrench } from "lucide-react"

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Code,
    color: "text-blue-500",
    skills: [
      { name: "React", level: 95, years: "4+ years" },
      { name: "TypeScript", level: 90, years: "3+ years" },
      { name: "Next.js", level: 88, years: "3+ years" },
      { name: "Vue.js", level: 75, years: "2+ years" },
      { name: "Tailwind CSS", level: 92, years: "3+ years" },
      { name: "SCSS/Sass", level: 85, years: "4+ years" },
    ],
  },
  {
    title: "Backend Development",
    icon: Database,
    color: "text-green-500",
    skills: [
      { name: "Node.js", level: 90, years: "4+ years" },
      { name: "Python", level: 85, years: "3+ years" },
      { name: "Express.js", level: 88, years: "4+ years" },
      { name: "Django", level: 80, years: "2+ years" },
      { name: "GraphQL", level: 75, years: "2+ years" },
      { name: "REST APIs", level: 95, years: "5+ years" },
    ],
  },
  {
    title: "Database & Cloud",
    icon: Cloud,
    color: "text-purple-500",
    skills: [
      { name: "PostgreSQL", level: 85, years: "3+ years" },
      { name: "MongoDB", level: 80, years: "3+ years" },
      { name: "Redis", level: 75, years: "2+ years" },
      { name: "Docker", level: 82, years: "3+ years" },
      { name: "AWS", level: 78, years: "2+ years" },
      { name: "Git", level: 95, years: "5+ years" },
    ],
  },
]

const certifications = [
  "AWS Certified Developer",
  "Google Cloud Professional",
  "MongoDB Certified Developer",
  "React Advanced Patterns",
]

export function Skills() {
  return (
    <section id="skills" className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 gradient-text">Skills & Expertise</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency levels
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <Card key={index} className="glass-effect group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2 rounded-lg bg-background ${category.color}`}>
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                      {category.title}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {category.skills.map((skill) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">{skill.years}</span>
                            <span className="text-xs text-muted-foreground font-mono">{skill.level}%</span>
                          </div>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <Card className="glass-effect">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Wrench className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold">Certifications</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {certifications.map((cert) => (
                  <Badge key={cert} variant="outline" className="justify-center p-2 text-xs">
                    {cert}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">Additional Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "React Native",
                  "Flutter",
                  "Figma",
                  "Adobe XD",
                  "Webpack",
                  "Vite",
                  "Jest",
                  "Cypress",
                  "Storybook",
                  "Firebase",
                  "Supabase",
                  "Vercel",
                  "Netlify",
                  "GitHub Actions",
                  "Jenkins",
                  "Kubernetes",
                ].map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="text-xs font-mono hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
