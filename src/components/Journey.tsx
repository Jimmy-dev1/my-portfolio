import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Award, BookOpen } from "lucide-react";
import { Section, SectionHeading } from "@/components/Section";
import { glassCard, glassCardHover } from "@/lib/styles";
import { cn } from "@/lib/utils";

const Journey = () => {
  const journeySteps = [
    {
      year: "2025",
      title: "Cloud Computing Enthusiast",
      company: "Colab Innovation Campus",
      location: "Kaduna, Nigeria",
      description: "Started my journey in cloud computing and technology, gaining foundational knowledge and pursuing industry certifications.",
      achievements: [
        "Earned AWS Cloud Practitioner certification",
        "Completed Oracle Cloud Infrastructure certifications", 
        "Currently pursuing Google Cloud Associate Engineer certification"
      ],
      skills: ["AWS", "Oracle Cloud", "Cloud Fundamentals", "Frontend Development"]
    }
  ];

  const certifications = [
    { name: "AWS Cloud Practitioner", year: "2025", icon: Award },
    { name: "Oracle Cloud Infrastructure AI Foundation Associate", year: "2025", icon: Award },
    { name: "OCI Foundation Associate", year: "2025", icon: Award },
    { name: "Google Cloud Associate Engineer (In Progress)", year: "2025", icon: BookOpen }
  ];

  const quickStats = [
    { value: "2", label: "Months in Cloud", color: "text-primary" },
    { value: "3", label: "Certifications Earned", color: "text-tech-cloud" },
    { value: "1", label: "Organization", color: "text-tech-web3" }
  ];

  return (
    <Section id="journey">
      <SectionHeading
        title="My Journey"
        subtitle="From frontend development to cloud architecture, tracking my evolution in the tech landscape"
      />

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Timeline */}
        <div className="lg:col-span-2">
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-primary"></div>

            <div className="space-y-12">
              {journeySteps.map((step, index) => (
                <div key={index} className="relative flex items-start">
                  <div className="absolute left-0 w-8 h-8 bg-primary rounded-full border-4 border-background flex items-center justify-center">
                    <div className="w-2 h-2 bg-background rounded-full"></div>
                  </div>

                  <Card className={cn("ml-16", glassCardHover)}>
                    <CardHeader>
                      <div className="flex items-start justify-between flex-wrap gap-2">
                        <div>
                          <CardTitle className="text-xl">{step.title}</CardTitle>
                          <CardDescription className="text-primary font-medium">
                            {step.company}
                          </CardDescription>
                        </div>
                        <div className="flex flex-col items-end text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {step.year}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {step.location}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                      
                      <div>
                        <h4 className="font-semibold mb-2 text-sm">Key Achievements:</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          {step.achievements.map((achievement, achIndex) => (
                            <li key={achIndex} className="flex items-start gap-2">
                              <span className="text-primary mt-1.5">•</span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {step.skills.map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Certifications */}
          <Card className={glassCard}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Certifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {certifications.map((cert) => (
                <div key={cert.name} className="flex items-start gap-3">
                  <div className="text-primary mt-1">
                    <cert.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{cert.name}</div>
                    <div className="text-xs text-muted-foreground">{cert.year}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className={glassCard}>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {quickStats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className={cn("text-3xl font-bold", stat.color)}>{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </Section>
  );
};

export default Journey;