import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Section, SectionHeading } from "@/components/Section";
import { contactMethods, socialLinks } from "@/data/profile";
import { glassCard, iconTile, primaryGradientButton } from "@/lib/styles";
import { cn } from "@/lib/utils";

const Contact = () => {
  const availability = [
    { label: "Full-time opportunities", dot: "bg-green-400" },
    { label: "Consulting projects", dot: "bg-green-400" },
    { label: "Technical mentoring", dot: "bg-green-400" },
    { label: "Speaking engagements", dot: "bg-yellow-400" },
  ];

  return (
    <Section id="contact" className="bg-gradient-subtle">
      <SectionHeading
        gradient="secondary"
        title="Let's Connect"
        subtitle="Passionate about cloud technologies and eager to collaborate on exciting projects. Let's connect and explore opportunities together."
      />

      <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Contact Form */}
        <Card className={glassCard}>
          <CardHeader>
            <CardTitle className="text-2xl">Send a Message</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">First Name</label>
                <Input placeholder="John" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Last Name</label>
                <Input placeholder="Doe" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input type="email" placeholder="john@example.com" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Subject</label>
              <Input placeholder="Project collaboration opportunity" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Message</label>
              <Textarea 
                placeholder="Tell me about your project, timeline, and how I can help..."
                className="min-h-[120px]"
              />
            </div>
            
            <Button className={cn("w-full", primaryGradientButton)}>
              Send Message
            </Button>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <div className="space-y-8">
          <Card className={glassCard}>
            <CardHeader>
              <CardTitle className="text-xl">Get In Touch</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {contactMethods.map((item) => (
                <a
                  key={item.title}
                  href={item.link}
                  className="flex items-center gap-4 p-4 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors group"
                >
                  <div className="text-primary group-hover:text-primary/80 transition-colors">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium">{item.title}</div>
                    <div className="text-sm text-muted-foreground">{item.value}</div>
                  </div>
                </a>
              ))}
            </CardContent>
          </Card>

          <Card className={glassCard}>
            <CardHeader>
              <CardTitle className="text-xl">Follow Me</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    className={cn(
                      iconTile,
                      "text-muted-foreground transition-all duration-300 hover:scale-110",
                      social.color
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                  >
                    <social.icon className="h-6 w-6" />
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-primary p-1 rounded-lg">
            <div className="bg-card/95 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">Available for</h3>
              <ul className="space-y-2 text-sm">
                {availability.map((item) => (
                  <li key={item.label} className="flex items-center gap-2">
                    <span className={cn("w-2 h-2 rounded-full", item.dot)}></span>
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
