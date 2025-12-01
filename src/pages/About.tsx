import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { CheckCircle2, Linkedin, Mail, ExternalLink } from "lucide-react";
import { useEffect } from "react";

const About = () => {
  useEffect(() => {
    document.title = "About Us - The Pert Group";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Learn about The Pert Group - a premier consulting firm specializing in AI integration and digital transformation. Meet our team and discover our mission to empower businesses.');
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', 'About Us - The Pert Group');
    }
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', 'Learn about The Pert Group - a premier consulting firm specializing in AI integration and digital transformation. Meet our team and discover our mission to empower businesses.');
    }
  }, []);
  const teamMembers = [
    {
      name: "Cohen Pert",
      title: "CEO & Founder",
      description: "",
      image: "/cohen.webp",
      linkedin: "https://www.linkedin.com/in/cohen-pert-a4bb51300/",
      email: "cohen@the-pert-group.com"
    },
    {
      name: "Ashton Pert",
      title: "Sales Manager",
      description: "",
      image: "/1763035970679.jpg",
      linkedin: "https://www.linkedin.com/in/ashton-pert-43634b388/",
      email: "team@the-pert-group.com"
    },
    {
      name: "Nishant Garikota",
      title: "Automation Developer",
      description: "",
      image: "/nishant.webp",
      linkedin: "https://www.linkedin.com/in/nishant-garikota-07035335b/",
      email: "team@the-pert-group.com"
    }
  ];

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

  const caseStudies = [
    {
      id: 1,
      title: "Mikey's Pizzaria",
      client: "Kissimmee, FL",
      description: "Mikey's Pizzaria in Kissimmee, FL, offers authentic, freshly made New York-style pizzas, along with pastas, subs, and salads. Known for its quality and friendly service having been open for almost 30 years, it's a go-to spot for everyone.",
      solution: "Our team at The Pert Group provided Mikey's with a growth strategy for 2025 as well as the business process improvements needed to be brought fourth. We are working with them to double their revenue for fiscal year 2025, and grow the company to achieve new heights.",
      website: "https://www.mikeys-pizza.com/",
      image: "/mikeys.webp"
    },
    {
      id: 2,
      title: "Citrus State Holdings",
      client: "Orlando, FL",
      description: "Citrus State Holdings is an excavation and wrecking company based in Orlando, FL. They have projects all across Central Florida from demolitions of world-class resorts to dangerous hurricane restoration projects.",
      solution: "Our team at The Pert Group gave Citrus State the resources needed for them to accomplish growth in their back office systems, providing our Data Organization service to them. We received all qualitative and quantitative data from Citrus State to convert into a company wide financial dashboard.",
      website: "https://citrusstate1.com/lander",
      image: "/citrus state.webp"
    },
    {
      id: 3,
      title: "B&B Pressure Washing",
      client: "Suwanee, GA",
      description: "B&B Pressure Washing is a pressure washing service based in Suwanee, GA. They provide commercial and residential washing services to their clients all across North Georgia, both for the cleanliness of homes and businesses alike.",
      solution: "Our team at The Pert Group provided B&B with a complete website enhancement and redesign so their online presence would be more visible to potential clients. We provided B&B with our Business Infrastructure service, to accomplish the task at hand for them and improve their business operations.",
      website: "https://bagscommercial.com/",
      image: "/bandb.webp"
    },
    {
      id: 4,
      title: "King of Pops",
      client: "Atlanta, GA",
      description: "King of Pops is a popsicle franchise company based in Atlanta, GA, The Lively Group is a franchise entity of King of Pops that we provided our services to. They sell popsicles at events, venues, gatherings, offices, etc.",
      solution: "Our team at The Pert Group provided our Business Infrastructure service in order to build up online profiles and basic back office operations for their franchise brand. We created documents for back office processes, and developed their social media profiles to reach a larger audience.",
      website: "https://www.kingofpops.com/",
      image: "/kingofpops.webp"
    },
    {
      id: 5,
      title: "Wellspring Financial",
      client: "Suwanee, GA",
      description: "Wellspring Financial is a small business financial consulting firm based in Suwanee, GA. They provide their clients with bookkeeping, financial advisory, and tax accounting services to enhance their clients' financial operations.",
      solution: "Our team at The Pert Group provides Wellspring with our Operations Management service, optimizing their back office functions and managing administrative tasks to save them time so that they can focus on growing their business.",
      website: "https://wellspring-fin.com/",
      image: "/wellpsrings.webp"
    },
    {
      id: 6,
      title: "Experior Financial",
      client: "National",
      description: "Experior Financial is a national financial services firm serving families across North America. They provide insurance, investment, and financial education through a team of licensed representatives and financial advisors.",
      solution: "Our team at The Pert Group built a custom project management system for Experior to streamline internal operations, automate task and client tracking, and help their financial self defense program manage workflows more efficiently.",
      website: "https://experiorfinancial.com/",
      image: "/experior.webp"
    },
    {
      id: 7,
      title: "",
      client: "",
      description: "",
      solution: "",
      website: "#",
      image: ""
    },
    {
      id: 8,
      title: "",
      client: "",
      description: "",
      solution: "",
      website: "#",
      image: ""
    },
    {
      id: 9,
      title: "",
      client: "",
      description: "",
      solution: "",
      website: "#",
      image: ""
    },
    {
      id: 10,
      title: "",
      client: "",
      description: "",
      solution: "",
      website: "#",
      image: ""
    },
    {
      id: 11,
      title: "",
      client: "",
      description: "",
      solution: "",
      website: "#",
      image: ""
    },
    {
      id: 12,
      title: "",
      client: "",
      description: "",
      solution: "",
      website: "#",
      image: ""
    }
  ];

  const faqs = [
    {
      question: "What services does The Pert Group offer?",
      answer: "The Pert Group offers strategic planning, process improvement, and operational efficiency solutions to enhance overall business performance. Our comprehensive suite of services includes AI integration, digital transformation, and custom automation solutions designed to drive sustainable growth.",
    },
    {
      question: "How can The Pert Group help improve operational efficiency?",
      answer: "We analyze current processes and implement tailored strategies to streamline operations, reduce costs, and improve productivity. Through advanced AI-powered tools and proven methodologies, we identify bottlenecks and optimize workflows to maximize your team's effectiveness.",
    },
    {
      question: "Does The Pert Group provide customized consulting solutions?",
      answer: "Yes, we design personalized consulting plans that cater to the specific needs and objectives of each client. Every engagement begins with a thorough assessment of your unique business challenges, ensuring our recommendations align perfectly with your goals and industry requirements.",
    },
    {
      question: "What industries does The Pert Group specialize in?",
      answer: "We specialize in a wide range of industries including manufacturing, healthcare, technology, and financial services. Our adaptable approach allows us to deliver value across diverse sectors by understanding each industry's specific operational dynamics and regulatory considerations.",
    },
    {
      question: "How does The Pert Group measure the success of its consulting projects?",
      answer: "We use key performance indicators and regular assessments to ensure our strategies deliver measurable improvements in business operations. Our success metrics include quantifiable outcomes such as cost reduction percentages, efficiency gains, revenue increases, and client satisfaction scores.",
    },
    {
      question: "What is the typical duration of a consulting project with The Pert Group?",
      answer: "Project durations vary based on client needs but typically range from a few weeks to several months for comprehensive solutions. We work flexibly to accommodate your timeline while ensuring thorough implementation and sustainable results that continue to deliver value long after project completion.",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Company Description */}
      <section className="py-16 md:py-24 bg-muted relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About <span className="text-shine">The Pert Group</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              We are a premier consulting firm specializing in AI integration and digital transformation.
              Our mission is to empower businesses with innovative technology solutions that drive growth,
              efficiency, and competitive advantage in today's rapidly evolving digital landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Empowering Businesses to Thrive */}
      <section className="py-16 md:py-24 bg-background relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Empowering Businesses to Thrive</h2>
              <p className="text-lg text-muted-foreground mb-6">
              Cohen Pert is the founder of The Pert Group, a business consulting firm dedicated to helping small businesses streamline their operations and leverage AI-powered solutions. With a focus on automation and efficiency, Cohen launched The Pert Group to provide business owners with the tools and strategies they need to save time, reduce manual work, and drive growth. As a young entrepreneur with a clear vision, he has built a reputation for delivering practical, scalable solutions that simplify processes and boost profitability.

</p>
              <p className="text-lg text-muted-foreground mb-6">
              Beyond The Pert Group, Cohen's experience spans a wide range of business disciplines. He is the President of the Lambert Investment Club, where he leads a team of students in exploring financial markets and investment strategies. He is also an active member of the Future Business Leaders of America (FBLA) and the Young Men's Service League (YMSL), gaining leadership experience and a deep understanding of business principles. From his early experience working in business administration to his current role building automated systems for clients, Cohen has consistently demonstrated a commitment to innovation, leadership, and entrepreneurial excellence.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">
                    15+ successful projects delivered across multiple industries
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
                src="/cohen.webp"
                alt="Cohen Pert - CEO & Founder of The Pert Group"
                className="rounded-lg shadow-glow w-full h-auto transition-flow hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Hero Section */}
      <section className="py-16 md:py-24 bg-background relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The brilliant minds behind our innovative solutions and client success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className="hover:shadow-elegant transition-flow hover:-translate-y-2 animate-fade-in glow-border-enhanced glossy hover-lift sparkle group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="text-center pb-4">
                  <div className="relative mx-auto mb-4">
                    <div className="absolute inset-0 rounded-full shadow-shimmer opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full object-cover mx-auto border-2 border-accent/20 group-hover:border-accent/40 transition-colors relative z-10"
                    />
                  </div>
                  <CardTitle className="text-xl mb-1">{member.name}</CardTitle>
                  <CardDescription className="text-accent font-medium">
                    {member.title}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  {member.description && (
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      {member.description}
                    </p>
                  )}
                  <div className="flex justify-center space-x-3">
                    <a
                      href={member.linkedin}
                      className="p-2 rounded-full bg-muted hover:bg-accent/10 transition-colors group-hover:scale-110"
                      aria-label={`${member.name} LinkedIn`}
                    >
                      <Linkedin className="w-4 h-4 text-muted-foreground group-hover:text-accent" />
                    </a>
                    <Popover>
                      <PopoverTrigger asChild>
                        <button
                          className="p-2 rounded-full bg-muted hover:bg-accent/10 transition-colors group-hover:scale-110 cursor-pointer"
                          aria-label={`Email ${member.name}`}
                        >
                          <Mail className="w-4 h-4 text-muted-foreground group-hover:text-accent" />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-3">
                        <p className="text-sm font-medium">{member.email}</p>
                      </PopoverContent>
                    </Popover>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 md:py-24 gradient-hero text-primary-foreground relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-primary-foreground">Case Studies</h2>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Explore how we've helped businesses achieve their goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((study, index) => (
              <Card
                key={study.id}
                className="hover:shadow-elegant transition-flow hover:-translate-y-2 animate-fade-in glow-border-enhanced glossy hover-lift flex flex-col relative"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <CardContent className="p-6 flex flex-col flex-grow relative z-10">
                  <div className="w-full h-40 bg-muted rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                    {study.image ? (
                      <img 
                        src={study.image} 
                        alt={study.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-muted-foreground text-sm font-semibold">{study.title || "Coming Soon"}</span>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{study.title || "Case Study"}</h3>
                  <p className="text-sm text-accent mb-3">{study.client || "Client"}</p>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{study.description || "Description coming soon."}</p>
                  <div className="mt-auto pt-4 border-t border-border/50">
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{study.solution || "Solution details coming soon."}</p>
                    <Button 
                      asChild
                      variant="outline" 
                      className="w-full rounded-sm relative z-10"
                      style={{ pointerEvents: 'auto' }}
                    >
                      <a 
                        href={study.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-center"
                        style={{ pointerEvents: 'auto' }}
                      >
                        Visit Website <ExternalLink className="ml-2 w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-16 md:py-24 bg-muted relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get answers to common questions about our services and approach
            </p>
          </div>

          <div className="max-w-3xl mx-auto relative z-10">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-background rounded-lg border border-border/50 px-6 shadow-medium hover:shadow-elegant transition-flow glossy hover-lift glow-border-enhanced relative z-10"
                  style={{ pointerEvents: 'auto' }}
                >
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline py-6 cursor-pointer relative z-10">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-6 relative z-10">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
