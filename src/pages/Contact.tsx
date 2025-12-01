import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { Mail, Phone, MapPin, Send, ChevronDown, X, Zap, Shield, Users } from "lucide-react";
import { useState, useEffect } from "react";


const services = [
  { value: "ai-marketing-ops", label: "AI Marketing Ops" },
  { value: "ai-service-ops", label: "AI Service Ops" },
  { value: "ai-financial-ops", label: "AI Financial Ops" },
  { value: "ai-admin-ops", label: "AI Admin Ops" },
  { value: "ai-website-assistant", label: "AI Website Assistant" },
  { value: "crm-reactivation", label: "CRM Database Reactivation" },
  { value: "business-infrastructure", label: "Business Infrastructure" },
  { value: "client-onboarding", label: "Client Onboarding Flow" },
  { value: "social-media-automation", label: "Social Media Automation" },
  { value: "ai-inbound-growth", label: "AI Inbound Growth Engine" },
  { value: "ai-outbound-growth", label: "AI Outbound Growth Engine" },
  { value: "ai-video-repurposing", label: "AI Video Repurposing" },
  { value: "productivity-system", label: "Productivity System" },
  { value: "email-management", label: "Email Management" },
  { value: "ai-virtual-assistant", label: "AI Virtual Assistant" },
  { value: "workflow-automations", label: "Workflow Automations" },
  { value: "consulting", label: "General Consulting" },
  { value: "other", label: "Other" },
];

const Contact = () => {
  useEffect(() => {
    document.title = "Contact Us - The Pert Group";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Get in touch with The Pert Group. Schedule a consultation to discuss how we can help transform your business with innovative AI and digital transformation solutions.');
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', 'Contact Us - The Pert Group');
    }
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', 'Get in touch with The Pert Group. Schedule a consultation to discuss how we can help transform your business with innovative AI and digital transformation solutions.');
    }
  }, []);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    companyName: "",
    serviceInterest: [] as string[],
    projectDetails: "",
    timeline: ""
  });

  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleServiceToggle = (value: string) => {
    setFormData(prev => {
      const currentServices = prev.serviceInterest;
      const isSelected = currentServices.includes(value);
      return {
        ...prev,
        serviceInterest: isSelected
          ? currentServices.filter(service => service !== value)
          : [...currentServices, value]
      };
    });
  };

  const removeService = (value: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFormData(prev => ({
      ...prev,
      serviceInterest: prev.serviceInterest.filter(service => service !== value)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        companyName: "",
        serviceInterest: [],
        projectDetails: "",
        timeline: ""
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-16 md:py-24 gradient-hero relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in">
            Get in <span className="text-shine">Touch</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto animate-fade-in">
            Let's discuss how we can help transform your business with innovative solutions
          </p>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-16 md:py-24 bg-background relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-7xl mx-auto">
            {/* Top Row: Form and Contact Info */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Contact Form Card */}
              <Card className="shadow-elegant animate-fade-in glow-border-enhanced glossy hover-lift transition-flow hover:shadow-shimmer relative z-10 overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <CardHeader className="pb-4 relative z-10">
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <div className="w-1 h-8 bg-gradient-to-b from-accent to-transparent rounded-full"></div>
                    Send Us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0 relative z-10">
                {isSubmitted ? (
                  <div className="text-center py-6">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Send className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground text-sm">Thank you for reaching out. We'll get back to you soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <Label htmlFor="firstName" className="text-sm">First Name *</Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={handleInputChange}
                          placeholder="Enter your first name"
                          className="transition-all duration-200 focus:ring-2 focus:ring-accent/20 relative z-10 w-full rounded-sm"
                          style={{ pointerEvents: 'auto', paddingLeft: '1rem', paddingRight: '1rem' }}
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="lastName" className="text-sm">Last Name *</Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={handleInputChange}
                          placeholder="Enter your last name"
                          className="transition-all duration-200 focus:ring-2 focus:ring-accent/20 relative z-10 w-full rounded-sm"
                          style={{ pointerEvents: 'auto', paddingLeft: '1rem', paddingRight: '1rem' }}
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="email" className="text-sm">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email address"
                        className="transition-all duration-200 focus:ring-2 focus:ring-accent/20 relative z-10 w-full rounded-sm"
                        style={{ pointerEvents: 'auto', paddingLeft: '1rem', paddingRight: '1rem' }}
                      />
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="companyName" className="text-sm">Company Name</Label>
                      <Input
                        id="companyName"
                        name="companyName"
                        type="text"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        placeholder="Enter your company name (optional)"
                        className="transition-all duration-200 focus:ring-2 focus:ring-accent/20 relative z-10 w-full rounded-sm"
                        style={{ pointerEvents: 'auto', paddingLeft: '1rem', paddingRight: '1rem' }}
                      />
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="serviceInterest" className="text-sm">Which service are you interested in?</Label>
                      <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
                        <PopoverTrigger asChild>
                          <Button
                            type="button"
                            variant="outline"
                            role="combobox"
                            className="w-full justify-between h-10 text-left font-normal transition-all duration-200 focus:ring-2 focus:ring-accent/20 cursor-pointer rounded-sm"
                          >
                            <span className="truncate flex-1 text-left pointer-events-none">
                              {formData.serviceInterest.length === 0
                                ? "Select services (optional)"
                                : formData.serviceInterest.length === 1
                                ? "1 service selected"
                                : `${formData.serviceInterest.length} services selected`}
                            </span>
                            <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50 pointer-events-none" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent 
                          className="w-[var(--radix-popover-trigger-width)] p-0" 
                          align="start"
                        >
                          <div className="max-h-[300px] overflow-y-auto p-1">
                            {services.map((service) => (
                              <div
                                key={service.value}
                                className="flex items-center space-x-2 px-2 py-1.5 hover:bg-accent rounded-sm cursor-pointer"
                                onClick={() => handleServiceToggle(service.value)}
                              >
                                <Checkbox
                                  checked={formData.serviceInterest.includes(service.value)}
                                  onCheckedChange={() => handleServiceToggle(service.value)}
                                />
                                <label className="flex-1 text-sm cursor-pointer">
                                  {service.label}
                                </label>
                              </div>
                            ))}
                          </div>
                        </PopoverContent>
                      </Popover>
                      {formData.serviceInterest.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {formData.serviceInterest.map((serviceValue) => {
                            const service = services.find(s => s.value === serviceValue);
                            return (
                              <div
                                key={serviceValue}
                                className="inline-flex items-center gap-1 px-2 py-1 bg-accent/10 text-accent rounded-md text-sm"
                              >
                                <span>{service?.label || serviceValue}</span>
                                <button
                                  type="button"
                                  onClick={(e) => removeService(serviceValue, e)}
                                  className="hover:bg-accent/20 rounded-full p-0.5"
                                  aria-label={`Remove ${service?.label || serviceValue}`}
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="projectDetails" className="text-sm">Project Details *</Label>
                      <Textarea
                        id="projectDetails"
                        name="projectDetails"
                        required
                        value={formData.projectDetails}
                        onChange={handleInputChange}
                        placeholder="Tell us about your project, goals, and how we can help..."
                        rows={3}
                        className="transition-all duration-200 focus:ring-2 focus:ring-accent/20 resize-none relative z-10 w-full rounded-sm"
                        style={{ pointerEvents: 'auto', paddingLeft: '1rem', paddingRight: '1rem' }}
                      />
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="timeline" className="text-sm">Timeline</Label>
                      <Input
                        id="timeline"
                        name="timeline"
                        type="text"
                        value={formData.timeline}
                        onChange={handleInputChange}
                        placeholder="e.g., ASAP, 3 months, Q2 2024 (optional)"
                        className="transition-all duration-200 focus:ring-2 focus:ring-accent/20 relative z-10 w-full rounded-sm"
                        style={{ pointerEvents: 'auto', paddingLeft: '1rem', paddingRight: '1rem' }}
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full gradient-gold-shine hover:shadow-elegant text-accent-foreground shadow-shimmer glossy shimmer relative overflow-hidden transition-all duration-200 rounded-sm"
                    >
                      <span className="relative z-10 flex items-center">
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin mr-2" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            Send Message
                          </>
                        )}
                      </span>
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

              {/* Contact Information */}
              <Card className="shadow-medium glow-border-enhanced hover:shadow-elegant glossy hover-lift transition-flow animate-fade-in relative overflow-hidden group h-full flex flex-col" style={{ animationDelay: "0.1s" }}>
                <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-accent/20 to-transparent rounded-br-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <CardHeader className="relative z-10 pb-4">
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <div className="w-1 h-8 bg-gradient-to-b from-accent to-transparent rounded-full"></div>
                    Contact Information
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-2">Get in touch with our team</p>
                </CardHeader>
                <CardContent className="space-y-6 relative z-10 flex-1 flex flex-col">
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 rounded-lg gradient-gold-shine flex items-center justify-center flex-shrink-0 shadow-shimmer relative overflow-hidden">
                      <div className="absolute inset-0 shimmer"></div>
                      <MapPin className="w-7 h-7 text-primary-foreground relative z-10" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">Location</h3>
                      <p className="text-muted-foreground">Suwanee, GA</p>
                      <p className="text-xs text-muted-foreground/70 mt-1">United States</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 rounded-lg gradient-gold-shine flex items-center justify-center flex-shrink-0 shadow-shimmer relative overflow-hidden">
                      <div className="absolute inset-0 shimmer"></div>
                      <Phone className="w-7 h-7 text-primary-foreground relative z-10" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <a href="tel:+14707805107" className="text-muted-foreground hover:text-accent transition-colors block">
                        +1 (470) 780-5107
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 rounded-lg gradient-gold-shine flex items-center justify-center flex-shrink-0 shadow-shimmer relative overflow-hidden">
                      <div className="absolute inset-0 shimmer"></div>
                      <Mail className="w-7 h-7 text-primary-foreground relative z-10" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">Email</h3>
                      <a href="mailto:team@the-pert-group.com" className="text-muted-foreground hover:text-accent transition-colors block break-all">
                        team@the-pert-group.com
                      </a>
                    </div>
                  </div>

                  {/* Trust Indicators Section */}
                  <div className="pt-4 mt-auto border-t border-border/50">
                    <h3 className="font-semibold mb-4 text-sm text-muted-foreground uppercase tracking-wide">Why Choose Us</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="flex flex-col items-center text-center p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                        <div className="w-10 h-10 rounded-lg gradient-gold-shine flex items-center justify-center mb-2 shadow-shimmer relative overflow-hidden">
                          <div className="absolute inset-0 shimmer"></div>
                          <Zap className="w-5 h-5 text-primary-foreground relative z-10" />
                        </div>
                        <span className="text-xs font-semibold text-foreground">Fast</span>
                        <span className="text-xs text-muted-foreground mt-1">Response</span>
                      </div>
                      <div className="flex flex-col items-center text-center p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                        <div className="w-10 h-10 rounded-lg gradient-gold-shine flex items-center justify-center mb-2 shadow-shimmer relative overflow-hidden">
                          <div className="absolute inset-0 shimmer"></div>
                          <Shield className="w-5 h-5 text-primary-foreground relative z-10" />
                        </div>
                        <span className="text-xs font-semibold text-foreground">15+</span>
                        <span className="text-xs text-muted-foreground mt-1">Projects</span>
                      </div>
                      <div className="flex flex-col items-center text-center p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                        <div className="w-10 h-10 rounded-lg gradient-gold-shine flex items-center justify-center mb-2 shadow-shimmer relative overflow-hidden">
                          <div className="absolute inset-0 shimmer"></div>
                          <Users className="w-5 h-5 text-primary-foreground relative z-10" />
                        </div>
                        <span className="text-xs font-semibold text-foreground">Expert</span>
                        <span className="text-xs text-muted-foreground mt-1">Team</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

            </div>

            {/* Bottom Row: Calendar - Centered and Prominent */}
            <div className="flex justify-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="w-full max-w-4xl relative">
                {/* Decorative top accent */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-accent to-transparent rounded-full"></div>
                
                <Card className="shadow-elegant glow-border-enhanced glossy hover-lift transition-flow relative overflow-hidden group border-2 border-accent/10 hover:border-accent/30">
                  {/* Animated background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  
                  <CardHeader className="relative z-10 pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-2xl flex items-center gap-2">
                        <div className="w-1 h-8 bg-gradient-to-b from-accent to-transparent rounded-full"></div>
                        Schedule a Call
                      </CardTitle>
                      <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">Book a 30-minute discovery call with our team</p>
                  </CardHeader>
                  
                  <CardContent className="p-0 relative z-10" style={{ pointerEvents: 'auto' }}>
                    <div className="relative overflow-hidden rounded-b-lg">
                      <iframe
                        src="https://cal.com/cohen-pert/30min"
                        className="w-full border-0"
                        style={{ 
                          minHeight: '750px',
                          height: '750px',
                          pointerEvents: 'auto',
                          position: 'relative',
                          zIndex: 10,
                          overflow: 'hidden'
                        }}
                        title="Schedule a call with Cohen Pert"
                      />
                      {/* Subtle overlay gradient at edges */}
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-background/5 via-transparent to-transparent"></div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Decorative bottom accent */}
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-accent to-transparent rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
