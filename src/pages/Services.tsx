import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";

const Services = () => {
  const servicePackages = [
    {
      name: "AI Integration & Automation",
      description:
        "Transform your operations with intelligent automation and AI-powered solutions.",
      benefits: [
        "AI strategy development and roadmap",
        "Custom AI model development",
        "Process automation implementation",
        "AI chatbots and virtual assistants",
      ],
      icon: "🤖",
    },
    {
      name: "Digital Transformation",
      description:
        "Modernize your business with comprehensive digital transformation strategies.",
      benefits: [
        "Digital strategy consulting",
        "Cloud migration and optimization",
        "Legacy system modernization",
        "Digital workflow optimization",
      ],
      icon: "🚀",
      featured: true,
    },
    {
      name: "Business Solutions & Consulting",
      description:
        "Comprehensive consulting services to drive growth and operational excellence.",
      benefits: [
        "Business process optimization",
        "Data analytics and insights",
        "Change management support",
        "Technology training and enablement",
      ],
      icon: "💼",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-16 md:py-24 gradient-hero relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in">
            Our Services
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto animate-fade-in">
            Comprehensive solutions designed to drive innovation, efficiency, and growth
          </p>
        </div>
      </section>

      {/* Service Packages */}
      <section className="py-16 md:py-24 bg-background relative">
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary via-primary/50 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {servicePackages.map((service, index) => (
              <Card
                key={index}
                className={`relative hover:shadow-glow transition-flow hover:-translate-y-2 animate-fade-in glow-border ${
                  service.featured ? "border-accent border-2 shadow-glow-soft" : ""
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {service.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-accent text-accent-foreground text-sm font-semibold px-4 py-1 rounded-full shadow-gold">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader className="text-center pb-8 pt-10">
                  <div className="text-5xl mb-4">{service.icon}</div>
                  <CardTitle className="text-2xl mb-3">{service.name}</CardTitle>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    asChild
                    className="w-full mt-6 shadow-gold hover:shadow-glow transition-flow hover:scale-105"
                    variant={service.featured ? "default" : "outline"}
                  >
                    <Link to="/contact">
                      Learn More <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 md:py-24 bg-muted relative section-transition">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Additional Capabilities</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We offer a comprehensive suite of services to meet all your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Strategic Planning",
              "Technology Assessment",
              "Software Development",
              "System Integration",
              "Data Management",
              "Cybersecurity",
              "Training & Support",
              "Ongoing Optimization",
            ].map((service, index) => (
              <div
                key={index}
                className="gradient-card shadow-soft rounded-lg p-6 text-center hover:shadow-glow transition-flow hover:-translate-y-1 animate-fade-in glow-border"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <p className="font-medium text-foreground">{service}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 gradient-hero relative">
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-muted via-muted/50 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss how we can help transform your business
          </p>
          <Button asChild size="lg" className="shadow-glow bg-accent hover:bg-accent/90 transition-flow hover:scale-105">
            <Link to="/contact">
              Schedule a Consultation <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Services;
