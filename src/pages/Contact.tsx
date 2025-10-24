import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin, Calendar } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-16 md:py-24 gradient-hero relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in">
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto animate-fade-in">
            Let's discuss how we can help transform your business with innovative solutions
          </p>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-16 md:py-24 bg-background relative">
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary via-primary/50 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Contact Form Card */}
            <Card className="shadow-glow animate-fade-in glow-border transition-flow hover:shadow-glow">
              <CardHeader>
                <CardTitle className="text-2xl">Send Us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted rounded-lg p-8">
                  <p className="text-center text-muted-foreground mb-4">
                    Tally Form Embed Placeholder
                  </p>
                  <div className="space-y-4 text-sm text-muted-foreground">
                    <p>• Email</p>
                    <p>• Company Name</p>
                    <p>• Budget Range</p>
                    <p>• Project Details</p>
                    <p>• Timeline</p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-6 text-center">
                    Embed your Tally form code here
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Info & Calendly */}
            <div className="space-y-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              {/* Contact Information */}
              <Card className="shadow-medium glow-border hover:shadow-glow transition-flow">
                <CardHeader>
                  <CardTitle className="text-2xl">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Location</h3>
                      <p className="text-muted-foreground">Suwannee, GA</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p className="text-muted-foreground">(555) 123-4567</p>
                      <p className="text-sm text-muted-foreground/80 mt-1">
                        AI Inbound Agent Available 24/7
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p className="text-muted-foreground">info@thepertgroup.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Calendly Card */}
              <Card className="shadow-medium glow-border hover:shadow-glow transition-flow">
                <CardHeader>
                  <CardTitle className="text-2xl">Schedule a Call</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted rounded-lg p-8 text-center">
                    <Calendar className="w-16 h-16 text-accent mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">
                      Calendly Integration Placeholder
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Book a consultation call at your convenience
                    </p>
                    <p className="text-xs text-muted-foreground mt-6">
                      Embed your Calendly widget here
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* AI Widget Placeholder */}
              <Card className="shadow-medium glow-border hover:shadow-glow transition-flow">
                <CardHeader>
                  <CardTitle className="text-2xl">AI Assistant</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted rounded-lg p-6 text-center">
                    <p className="text-muted-foreground text-sm">
                      AI Website Widget Placeholder
                    </p>
                    <p className="text-xs text-muted-foreground mt-4">
                      Embed your AI chat widget code here
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Business Hours */}
      <section className="py-16 bg-muted relative section-transition">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Business Hours</h2>
          <div className="max-w-md mx-auto space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Monday - Friday</span>
              <span className="font-medium">9:00 AM - 6:00 PM EST</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Saturday</span>
              <span className="font-medium">10:00 AM - 4:00 PM EST</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Sunday</span>
              <span className="font-medium">Closed</span>
            </div>
            <p className="text-sm text-accent pt-4">AI Support Available 24/7</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
