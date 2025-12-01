import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  Check, 
  TrendingUp, 
  Settings, 
  DollarSign, 
  ClipboardList, 
  Globe, 
  RefreshCw, 
  Building2, 
  Users, 
  Smartphone, 
  Target, 
  Phone, 
  Video, 
  LayoutDashboard, 
  Mail, 
  Bot, 
  Zap 
} from "lucide-react";
import { useEffect } from "react";

const Services = () => {
  useEffect(() => {
    document.title = "Our Services - The Pert Group";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Comprehensive AI-powered solutions designed to drive innovation, efficiency, and growth. From AI Marketing Ops to Business Infrastructure, we deliver tailored services.');
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', 'Our Services - The Pert Group');
    }
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', 'Comprehensive AI-powered solutions designed to drive innovation, efficiency, and growth. From AI Marketing Ops to Business Infrastructure, we deliver tailored services.');
    }
  }, []);
  const servicePackages = [
    {
      name: "AI Marketing Ops",
      description: "Built for service-based businesses ready to scale with systems, automations, and AI.",
      benefits: [
        "AI-powered marketing automation",
        "Lead generation optimization",
        "Campaign performance tracking",
        "ROI-driven marketing strategies",
      ],
      icon: TrendingUp,
    },
    {
      name: "AI Service Ops",
      description: "Streamline your service delivery with intelligent automation and AI support.",
      benefits: [
        "Service workflow automation",
        "Client communication optimization",
        "Quality assurance systems",
        "Performance monitoring",
      ],
      icon: Settings,
    },
    {
      name: "AI Financial Ops",
      description: "Automate financial processes and gain insights with AI-powered financial management.",
      benefits: [
        "Automated invoicing and billing",
        "Financial reporting and analytics",
        "Expense tracking and management",
        "Cash flow optimization",
      ],
      icon: DollarSign,
    },
    {
      name: "AI Admin Ops",
      description: "Eliminate administrative busywork with smart AI-powered systems.",
      benefits: [
        "Document management automation",
        "Scheduling and calendar optimization",
        "Data entry and processing",
        "Administrative task automation",
      ],
      icon: ClipboardList,
    },
    {
      name: "AI Website Assistant",
      description: "Turn your website into a lead generation machine with a built-in AI agent that engages visitors, captures data, and drives conversions.",
      benefits: [
        "24/7 visitor engagement",
        "Intelligent lead capture",
        "Branded AI conversations",
        "Automatic conversion tracking",
      ],
      icon: Globe,
      featured: true,
    },
    {
      name: "CRM Database Reactivation",
      description: "We revive old leads and contacts sitting in your CRM through personalized cold outreach using AI-powered SMS messages, emails, DMs, and voice agents.",
      benefits: [
        "AI-powered personalized outreach",
        "Multi-channel communication",
        "Lead reactivation campaigns",
        "ROI recovery optimization",
      ],
      icon: RefreshCw,
    },
    {
      name: "Business Infrastructure",
      description: "We design custom AI-powered business systems to help organize and run your business operations. These are built to fit your workflows and remove busywork.",
      benefits: [
        "Custom workflow design",
        "System integration",
        "Process optimization",
        "Scalable infrastructure",
      ],
      icon: Building2,
    },
    {
      name: "Client Onboarding Flow",
      description: "We automate the full client onboarding process — from meeting booked to signed contract — including forms, emails, folders, invoices, and welcome sequences.",
      benefits: [
        "End-to-end automation",
        "Professional onboarding experience",
        "Document management",
        "Welcome sequence automation",
      ],
      icon: Users,
    },
    {
      name: "Social Media Automation",
      description: "We build a full content pipeline that automates content creation, scheduling, approval workflows, and automatic posting.",
      benefits: [
        "Automated content creation",
        "Smart scheduling systems",
        "Approval workflow automation",
        "Cross-platform posting",
      ],
      icon: Smartphone,
    },
    {
      name: "AI Inbound Growth Engine",
      description: "We create smart lead funnels using custom forms, automations, and CRM flows to turn traffic into leads. Every click is captured, sorted, and followed up — automatically.",
      benefits: [
        "Smart lead capture forms",
        "Automated lead sorting",
        "Intelligent follow-up sequences",
        "Conversion optimization",
      ],
      icon: Target,
    },
    {
      name: "AI Outbound Growth Engine",
      description: "We launch a full outbound system with cold email flows, cold call AI agents, lead scraping, and CRM integration. Find leads, contact them, and book calls at scale.",
      benefits: [
        "AI cold calling agents",
        "Automated email sequences",
        "Lead generation systems",
        "CRM integration",
      ],
      icon: Phone,
    },
    {
      name: "AI Video Repurposing",
      description: "We turn your internal docs, SOPs, and content into AI-generated videos — so training, marketing, and internal ops are easier to digest and share.",
      benefits: [
        "Content-to-video conversion",
        "Training video automation",
        "Branded video creation",
        "Multi-format distribution",
      ],
      icon: Video,
    },
    {
      name: "Productivity System",
      description: "We build you a custom personal dashboard to manage tasks, reminders, and projects — with smart forms, follow-ups, and automations.",
      benefits: [
        "Custom productivity dashboard",
        "Smart task management",
        "Automated reminders",
        "Project tracking systems",
      ],
      icon: LayoutDashboard,
    },
    {
      name: "Email Management",
      description: "We create a system that automatically sorts, prioritizes, and filters your inbox — sending alerts only for what matters.",
      benefits: [
        "Intelligent email sorting",
        "Priority-based filtering",
        "Smart notification system",
        "Time-saving automation",
      ],
      icon: Mail,
    },
    {
      name: "AI Virtual Assistant",
      description: "Your new assistant never sleeps. We build an AI to help with admin, research, customer service, and reports — customized to how you work.",
      benefits: [
        "24/7 AI assistance",
        "Customized to your workflow",
        "Multi-task automation",
        "Intelligent reporting",
      ],
      icon: Bot,
    },
    {
      name: "Workflow Automations",
      description: "We automate the exact processes that waste your time, from scheduling & meetings, to research & reporting, so you can stay focused on what matters.",
      benefits: [
        "Custom process automation",
        "Meeting and scheduling automation",
        "Research automation",
        "Report generation",
      ],
      icon: Zap,
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-16 md:py-24 gradient-hero relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in">
            Our <span className="text-shine">Services</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto animate-fade-in">
            Comprehensive solutions designed to drive innovation, efficiency, and growth
          </p>
        </div>
      </section>

      {/* Service Packages */}
      <section className="py-16 md:py-24 bg-background relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {servicePackages.slice(0, 3).map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card
                  key={index}
                  className={`relative hover:shadow-elegant transition-flow hover:-translate-y-2 animate-fade-in glow-border-enhanced glossy hover-lift sparkle ${
                    service.featured ? "border-accent border-2 shadow-shimmer" : ""
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {service.featured && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                      <span className="gradient-gold-shine text-accent-foreground text-sm font-semibold px-4 py-1 rounded-full shadow-shimmer glossy shimmer relative overflow-hidden">
                        <span className="relative z-10">Most Popular</span>
                      </span>
                    </div>
                  )}
                  <CardHeader className="text-center pb-10 pt-12">
                    <div className="mb-8 inline-flex items-center justify-center">
                      <IconComponent 
                        className="w-20 h-20 text-accent drop-shadow-lg" 
                        strokeWidth={1.5}
                        style={{
                          filter: 'drop-shadow(0 4px 12px hsl(45 42% 51% / 0.3))',
                        }}
                      />
                    </div>
                    <CardTitle className="text-3xl mb-4">{service.name}</CardTitle>
                    <p className="text-muted-foreground text-base">{service.description}</p>
                  </CardHeader>
                <CardContent className="space-y-5 px-8 pb-8">
                  <div className="space-y-4">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <Check className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-base text-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4">
                    <Button asChild className="w-full gradient-gold-shine hover:shadow-elegant text-accent-foreground shadow-shimmer glossy shimmer relative overflow-hidden rounded-sm">
                      <Link to="/contact" className="relative z-10">
                        Book Call <ArrowRight className="ml-2 w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
              );
            })}
          </div>
        </div>
      </section>


      {/* CTA */}
      <section className="py-16 md:py-24 gradient-hero relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss how we can help transform your business
          </p>
          <Button asChild size="lg" className="shadow-shimmer gradient-gold-shine hover:shadow-elegant transition-flow hover:scale-105 glossy shimmer relative overflow-hidden">
            <Link to="/contact" className="relative z-10">
              Schedule a Consultation <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Services;
