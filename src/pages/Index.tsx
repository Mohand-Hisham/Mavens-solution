import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CTASection } from "@/components/sections/CTASection";
import { FAQSection } from "@/components/sections/FAQSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Mail, Phone, ChevronRight, Calendar, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    volume: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleVolumeChange = (value: string) => {
    setFormData({ ...formData, volume: value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const { data, error } = await supabase.functions.invoke("send-contact-email", {
        body: formData,
      });

      if (error) throw error;

      setIsSubmitted(true);
      toast({
        title: "Request Received!",
        description: "We'll be in touch within 24 hours to schedule your strategy call.",
      });
    } catch (error: any) {
      console.error("Error sending email:", error);
      toast({
        title: "Something went wrong",
        description: "Please try again or contact us directly at mavenssolution@gmail.com",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-subtle-gradient">
      <div className="container">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">Get Started</span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Let's Talk Growth
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Book a strategy call with our team. We'll discuss your goals, service areas, and create a custom plan for generating qualified leads and appointments.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Form */}
            <div>
              <h3 className="text-2xl font-bold text-foreground">
                Book Your Strategy Call
              </h3>
              <p className="mt-2 text-muted-foreground">
                Fill out the form below and we'll be in touch within 24 hours.
              </p>

              {isSubmitted ? (
                <div className="mt-8 rounded-2xl border border-accent/30 bg-accent/5 p-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
                  <h4 className="mt-4 text-xl font-semibold text-foreground">Request Received!</h4>
                  <p className="mt-2 text-muted-foreground">
                    Thank you for reaching out. One of our team members will contact you within 24 hours to schedule your strategy call.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input id="firstName" required placeholder="John" value={formData.firstName} onChange={handleChange} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input id="lastName" required placeholder="Smith" value={formData.lastName} onChange={handleChange} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Business Email *</Label>
                    <Input id="email" type="email" required placeholder="john@company.com" value={formData.email} onChange={handleChange} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input id="phone" type="tel" required placeholder="(555) 123-4567" value={formData.phone} onChange={handleChange} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company">Company Name *</Label>
                    <Input id="company" required placeholder="Your Company" value={formData.company} onChange={handleChange} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="volume">Monthly Lead Volume Goal</Label>
                    <Select value={formData.volume} onValueChange={handleVolumeChange}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select volume range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10-25">10-25 leads/month</SelectItem>
                        <SelectItem value="25-50">25-50 leads/month</SelectItem>
                        <SelectItem value="50-100">50-100 leads/month</SelectItem>
                        <SelectItem value="100+">100+ leads/month</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Tell us about your goals (optional)</Label>
                    <Textarea 
                      id="message" 
                      placeholder="What are you looking to achieve? What challenges are you facing with lead generation?"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    variant="accent" 
                    size="xl" 
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Request Strategy Call"}
                    <ChevronRight className="h-5 w-5" />
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By submitting this form, you agree to receive communications from Mavens Solution. We respect your privacy.
                  </p>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="lg:pl-8">
              <div className="rounded-2xl border border-border bg-card p-8 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">What to Expect</h4>
                    <p className="text-sm text-muted-foreground">30-minute discovery call</p>
                  </div>
                </div>

                <div className="mt-8 space-y-6">
                  <div>
                    <h5 className="font-medium text-foreground">During our call, we'll:</h5>
                    <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                      <li className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        Learn about your business, services, and target markets
                      </li>
                      <li className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        Understand your lead generation goals and challenges
                      </li>
                      <li className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        Discuss your ideal customer profile and qualification criteria
                      </li>
                      <li className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        Explore how our services can help you scale
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-6">
                <h4 className="font-semibold text-foreground">Other Ways to Reach Us</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                      <Mail className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium text-foreground">mavenssolution@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                      <Phone className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-medium text-foreground">(469) 445-2133</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ServicesOverview />
      <ProcessSection />
      <FAQSection />
      <CTASection />
      <ContactSection />
    </Layout>
  );
};

export default Index;
