import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, TrendingUp, Shield, CheckCircle2 } from "lucide-react";
import StatsSection from "@/components/StatsSection";
import { useEffect } from "react";

const Home = () => {
  useEffect(() => {
    document.title = "The Pert Group - AI Integration & Digital Transformation";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Transform your business with innovative AI integration and digital transformation services. Expert consulting for modern businesses.');
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', 'The Pert Group - AI Integration & Digital Transformation');
    }
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', 'Transform your business with innovative AI integration and digital transformation services. Expert consulting for modern businesses.');
    }
  }, []);
  const features = [
    {
      icon: Sparkles,
      title: "AI-Powered Solutions",
      description: "Leverage cutting-edge artificial intelligence to transform your business operations.",
    },
    {
      icon: TrendingUp,
      title: "Business Growth",
      description: "Accelerate growth with data-driven strategies and innovative technology solutions.",
    },
    {
      icon: Shield,
      title: "Trusted Expertise",
      description: "Backed by years of experience delivering excellence to satisfied clients.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('/motherboard%20image.jpeg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 gradient-hero opacity-85" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-7xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-8 text-balance">
              Transform Your Business with
              <span className="text-accent text-shine"> Innovative Solutions</span>
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-primary-foreground/90 mb-10 max-w-5xl mx-auto">
              The Pert Group delivers cutting-edge AI and digital transformation services
              to help your business thrive in the modern era.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <Button asChild size="lg" className="shadow-gold text-xl md:text-2xl px-8 py-6 h-auto glossy shimmer hover-lift relative overflow-hidden">
                <Link to="/services" className="relative z-10">
                  Get Started <ArrowRight className="ml-2 w-6 h-6" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="bg-primary-foreground/10 backdrop-blur-sm text-primary-foreground hover:bg-primary-foreground/20 border border-primary-foreground/20 text-xl md:text-2xl px-8 py-6 h-auto"
              >
                <Link to="/contact">Book Now</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary-foreground/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Stats Section with transition */}
      <div className="relative">
        <StatsSection />
      </div>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-background relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine expertise, innovation, and dedication to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="gradient-card shadow-medium rounded-lg p-8 hover:shadow-elegant transition-flow hover:-translate-y-2 animate-fade-in glow-border-enhanced glossy hover-lift sparkle"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-lg gradient-gold-shine flex items-center justify-center mb-6 shadow-shimmer relative overflow-hidden">
                  <div className="absolute inset-0 shimmer"></div>
                  <feature.icon className="w-7 h-7 text-primary-foreground relative z-10" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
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
              At The Pert Group, we understand that your business needs more than just technology—you need a partner who truly cares about your success. We specialize in transforming small and medium-sized businesses by implementing cutting-edge AI solutions and automation that eliminate time-consuming manual tasks, reduce operational costs, and unlock new growth opportunities. Our proven track record speaks for itself, with over 15 successful projects that have helped businesses double their revenue, streamline operations, and achieve sustainable growth.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
              What sets us apart is our personalized approach. We don't believe in one-size-fits-all solutions. Instead, we take the time to understand your unique challenges, goals, and industry dynamics. Whether you need help with data organization, business infrastructure, operations management, or custom automation systems, we deliver tailored solutions that fit your business like a glove. Our clients consistently choose us because we combine innovative technology with practical business wisdom, ensuring every solution we implement drives real, measurable results.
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
            <div className="animate-fade-in relative" style={{ animationDelay: "0.2s" }}>
              <div className="relative w-full aspect-[4/3] rounded-lg shadow-glow overflow-hidden bg-gradient-to-br from-accent/20 via-background to-accent/10 transition-flow hover:scale-[1.02] group">
                {/* Background Grid Pattern */}
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: `
                    linear-gradient(to right, hsl(var(--accent)) 1px, transparent 1px),
                    linear-gradient(to bottom, hsl(var(--accent)) 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px'
                }}></div>
                
                {/* Geometric Shapes */}
                <div className="absolute top-8 left-8 w-24 h-24 bg-gradient-to-br from-accent/40 to-accent/10 rounded-2xl rotate-12 blur-sm group-hover:rotate-6 transition-transform duration-500"></div>
                <div className="absolute top-20 right-12 w-32 h-32 bg-gradient-to-br from-accent/30 to-transparent rounded-full blur-xl group-hover:scale-110 transition-transform duration-500"></div>
                <div className="absolute bottom-16 left-12 w-20 h-20 bg-gradient-to-tr from-accent/50 to-accent/20 rounded-lg -rotate-12 blur-sm group-hover:rotate-0 transition-transform duration-500"></div>
                <div className="absolute bottom-24 right-16 w-28 h-28 bg-gradient-to-bl from-accent/25 to-transparent rounded-3xl rotate-45 blur-md group-hover:rotate-30 transition-transform duration-500"></div>
                
                {/* Abstract Office Elements */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Chart/Graph Representation */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <svg width="200" height="15" viewBox="0 0 200 15" className="opacity-30">
                        {/* Bar Chart */}
                        <rect x="30" y="80" width="25" height="40" fill="currentColor" className="text-accent opacity-60" rx="4"/>
                        <rect x="65" y="60" width="25" height="60" fill="currentColor" className="text-accent opacity-70" rx="4"/>
                        <rect x="100" y="40" width="25" height="80" fill="currentColor" className="text-accent opacity-80" rx="4"/>
                        <rect x="135" y="50" width="25" height="70" fill="currentColor" className="text-accent opacity-75" rx="4"/>
                        {/* Trend Line */}
                        <path d="M 30 100 Q 65 80, 100 60 T 160 50" stroke="currentColor" strokeWidth="3" fill="none" className="text-accent opacity-50" strokeLinecap="round"/>
                        <circle cx="160" cy="50" r="6" fill="currentColor" className="text-accent opacity-70"/>
                      </svg>
                    </div>
                    
                    {/* Abstract Business Icons */}
                    <div className="absolute top-12 left-8 w-16 h-16 bg-gradient-to-br from-accent/40 to-accent/10 rounded-xl flex items-center justify-center backdrop-blur-sm border border-accent/20 group-hover:scale-110 transition-transform duration-300">
                      <div className="w-8 h-8 border-2 border-accent/50 rounded"></div>
                    </div>
                    <div className="absolute top-16 right-16 w-12 h-12 bg-gradient-to-br from-accent/50 to-accent/20 rounded-lg flex items-center justify-center backdrop-blur-sm border border-accent/20 rotate-45 group-hover:rotate-12 transition-transform duration-300">
                      <div className="w-4 h-4 bg-accent/60 rounded-sm"></div>
                    </div>
                    <div className="absolute bottom-20 right-20 w-14 h-14 bg-gradient-to-br from-accent/30 to-accent/5 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-accent/20 group-hover:scale-110 transition-transform duration-300">
                      <div className="w-6 h-6 border-2 border-accent/50 rounded-full"></div>
                    </div>
                    <div className="absolute bottom-16 left-20 w-10 h-10 bg-gradient-to-br from-accent/40 to-accent/15 rounded-lg flex items-center justify-center backdrop-blur-sm border border-accent/20 -rotate-12 group-hover:rotate-0 transition-transform duration-300">
                      <div className="w-3 h-3 bg-accent/60 rounded"></div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Particles */}
                <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-accent/40 rounded-full animate-pulse"></div>
                <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-accent/50 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                <div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-accent/30 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute bottom-1/4 right-1/3 w-1.5 h-1.5 bg-accent/40 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
                
                {/* Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-accent/20 via-accent/10 to-accent/20 rounded-lg blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300 -z-10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
