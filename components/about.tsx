import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code2, Lightbulb, Users, Award } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-6 gradient-text">About Me</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p className="text-lg">
                  I'm a developer passionate about crafting accessible, pixel-perfect user interfaces that blend
                  thoughtful design with robust engineering. My favorite work lies at the intersection of design and
                  development, creating experiences that not only look great but are meticulously built for performance
                  and usability.
                </p>
                <p>
                  Currently, I'm a Senior Full-Stack Engineer at{" "}
                  <span className="text-primary font-semibold">TechCorp</span>, specializing in modern web technologies.
                  I contribute to the creation and maintenance of scalable applications that serve millions of users,
                  ensuring our platform meets web accessibility standards and best practices.
                </p>
                <p>
                  In the past, I've had the opportunity to develop software across a variety of settings — from{" "}
                  <span className="text-primary font-semibold">startups</span> and{" "}
                  <span className="text-primary font-semibold">large corporations</span> to{" "}
                  <span className="text-primary font-semibold">freelance projects</span> and
                  <span className="text-primary font-semibold"> open source contributions</span>. Additionally, I also
                  released a comprehensive
                  <span className="text-primary font-semibold"> video course</span> a few years ago, guiding learners
                  through building a full-stack application with modern technologies.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card className="glass-effect">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary">5+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </CardContent>
              </Card>
              <Card className="glass-effect">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary">50+</div>
                  <div className="text-sm text-muted-foreground">Projects Completed</div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-8">
            <Card className="glass-effect">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Code2 className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-semibold">Current Focus</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { icon: "🚀", text: "Building scalable React applications" },
                    { icon: "🏗️", text: "Designing robust API architectures" },
                    { icon: "🤖", text: "Exploring AI/ML integration in web apps" },
                    { icon: "🌟", text: "Contributing to open source projects" },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <span className="text-lg">{item.icon}</span>
                      <span className="text-sm text-muted-foreground">{item.text}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-semibold">Core Values</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Users className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-sm">User-Centric Design</div>
                      <div className="text-xs text-muted-foreground">Every decision prioritizes user experience</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-sm">Quality & Performance</div>
                      <div className="text-xs text-muted-foreground">Clean code that scales and performs</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">When I'm not coding</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  In my spare time, I'm usually hiking, reading tech blogs, experimenting with new frameworks, or
                  contributing to the developer community through writing and mentoring.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Hiking", "Tech Writing", "Mentoring", "Open Source", "Photography"].map((interest) => (
                    <Badge key={interest} variant="secondary" className="text-xs">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
