import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Download, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-chart-2/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-fade-in">
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Available for work
              </div>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold gradient-text leading-tight">
              Toba Noori
            </h1>
            <h2 className="text-xl lg:text-2xl text-muted-foreground font-mono tracking-wide">
              Senior Full Stack Developer
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              I craft exceptional digital experiences through scalable web
              applications and robust backend systems. Passionate about clean
              code, modern architecture, and delivering solutions that make a
              difference.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Button size="lg" className="group" asChild>
              <a href="#contact">
                Get In Touch
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#projects">View Projects</a>
            </Button>
            <Button variant="ghost" size="lg" asChild>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <Download className="mr-2 h-4 w-4" />
                Resume
              </a>
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground mr-2">Connect:</span>
            <Button
              variant="ghost"
              size="icon"
              className="hover:text-primary hover:bg-primary/10"
              asChild
            >
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hover:text-primary hover:bg-primary/10"
              asChild
            >
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hover:text-primary hover:bg-primary/10"
              asChild
            >
              <a href="mailto:toba@example.com">
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </a>
            </Button>
          </div>
        </div>

        <div
          className="relative animate-slide-up"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="relative aspect-square">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-chart-2/20 to-primary/10 rounded-3xl rotate-6 scale-105" />
            <div className="absolute inset-0 glass-effect rounded-3xl flex items-center justify-center">
              {/* Code symbol with animation */}
              <div className="text-8xl font-mono text-primary/80 select-none">
                {"{ }"}
              </div>
              {/* Floating elements */}
              <div className="absolute top-8 right-8 w-3 h-3 bg-primary rounded-full animate-pulse" />
              <div
                className="absolute bottom-12 left-8 w-2 h-2 bg-chart-2 rounded-full animate-pulse"
                style={{ animationDelay: "1s" }}
              />
              <div
                className="absolute top-1/2 left-4 w-1 h-1 bg-primary rounded-full animate-pulse"
                style={{ animationDelay: "2s" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
