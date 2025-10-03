import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Mail,
  MapPin,
  Phone,
  Github,
  Linkedin,
  Twitter,
  Send,
  Clock,
  MessageSquare,
} from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 gradient-text">
            Let's Work Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            I'm always interested in new opportunities and exciting projects.
            Whether you have a question or just want to say hi, feel free to
            reach out!
          </p>
          <div className="flex items-center justify-center gap-2 mt-4 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Usually responds within 24 hours</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="glass-effect">
            <CardContent className="p-8">
              <div className="flex items-center gap-2 mb-6">
                <MessageSquare className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-semibold">Send a Message</h3>
              </div>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      Name *
                    </label>
                    <Input id="name" placeholder="Your name" required />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      Email *
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium">
                    Subject *
                  </label>
                  <Input
                    id="subject"
                    placeholder="What's this about?"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell me about your project, timeline, and budget..."
                    rows={6}
                    required
                  />
                </div>
                <Button type="submit" className="w-full group">
                  <Send className="mr-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  Send Message
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  * Required fields. Your information is kept confidential.
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="glass-effect">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-6">Get in Touch</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">Email</div>
                      <div className="text-sm text-muted-foreground">
                        toba.noori11@example.com
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Preferred for project inquiries
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">Phone</div>
                      <div className="text-sm text-muted-foreground">
                        (+93)765593862
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Available Mon-Fri, 9AM-6PM
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">Location</div>
                      <div className="text-sm text-muted-foreground">
                        Kabul, Afghanistan
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Open to remote work worldwide
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-6">Connect & Follow</h3>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <Button
                    variant="outline"
                    className="flex-col h-auto p-4 hover:bg-primary hover:text-primary-foreground transition-colors bg-transparent"
                    asChild
                  >
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-6 w-6 mb-2" />
                      <span className="text-xs">GitHub</span>
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-col h-auto p-4 hover:bg-primary hover:text-primary-foreground transition-colors bg-transparent"
                    asChild
                  >
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="h-6 w-6 mb-2" />
                      <span className="text-xs">LinkedIn</span>
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-col h-auto p-4 hover:bg-primary hover:text-primary-foreground transition-colors bg-transparent"
                    asChild
                  >
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Twitter className="h-6 w-6 mb-2" />
                      <span className="text-xs">Twitter</span>
                    </a>
                  </Button>
                </div>
                <div className="pt-6 border-t border-border">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium text-green-600 dark:text-green-400">
                      Available for new projects
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Currently open to freelance opportunities, consulting work,
                    and full-time positions. Let's build something amazing
                    together!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
