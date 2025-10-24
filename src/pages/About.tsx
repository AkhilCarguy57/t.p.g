import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import teamPhoto from "@/assets/team-photo.jpg";

const About = () => {
  const values = [
    {
      title: "Innovation",
      description: "We stay ahead of the curve, leveraging the latest technologies to deliver cutting-edge solutions.",
    },
    {
      title: "Integrity",
      description: "We build lasting relationships through transparency, honesty, and ethical business practices.",
    },
    {
      title: "Excellence",
      description: "We pursue perfection in every project, ensuring the highest quality in all our deliverables.",
    },
    {
      title: "Collaboration",
      description: "We work closely with our clients as partners to achieve shared success and growth.",
    },
  ];

  const caseStudies = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    title: `Case Study ${i + 1}`,
    client: `Client Name ${i + 1}`,
    description: "Transformative solution delivering measurable results and business growth.",
  }));

  return (
    <div className="min-h-screen pt-20">
      {/* Company Description */}
      <section className="py-16 md:py-24 bg-muted relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">About The Pert Group</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              We are a premier consulting firm specializing in AI integration and digital transformation.
              Our mission is to empower businesses with innovative technology solutions that drive growth,
              efficiency, and competitive advantage in today's rapidly evolving digital landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24 bg-background relative section-transition">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Founded with a vision to bridge the gap between traditional business operations and
                modern technology, The Pert Group has grown into a trusted partner for organizations
                seeking digital excellence.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Our team of experts combines deep industry knowledge with technical expertise to deliver
                solutions that are not just innovative, but also practical and results-driven.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">
                    150+ successful projects delivered across multiple industries
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">
                    Team of certified professionals with decades of combined experience
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">
                    Commitment to continuous innovation and client success
                  </p>
                </div>
              </div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <img
                src={teamPhoto}
                alt="The Pert Group Team"
                className="rounded-lg shadow-glow w-full h-auto transition-flow hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 md:py-24 bg-muted relative section-transition">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Case Studies</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore how we've helped businesses achieve their goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((study, index) => (
              <Card
                key={study.id}
                className="hover:shadow-glow transition-flow hover:-translate-y-2 animate-fade-in glow-border"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <CardContent className="p-6">
                  <div className="w-full h-40 bg-muted rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-muted-foreground text-sm">Project Image</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{study.title}</h3>
                  <p className="text-sm text-accent mb-3">{study.client}</p>
                  <p className="text-muted-foreground text-sm">{study.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-background relative section-transition">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <div
                key={index}
                className="gradient-card shadow-medium rounded-lg p-8 animate-fade-in glow-border hover:shadow-glow transition-flow hover:-translate-y-1"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-2xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
