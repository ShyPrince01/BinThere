import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "$29",
      description: "Perfect for side projects and getting started",
      features: [
        "Up to 1,000 users",
        "10GB storage",
        "Basic analytics",
        "Community support",
        "99.9% uptime SLA",
        "API access",
      ],
      highlighted: false,
    },
    {
      name: "Professional",
      price: "$99",
      description: "For growing businesses and teams",
      features: [
        "Up to 10,000 users",
        "100GB storage",
        "Advanced analytics",
        "Priority support",
        "99.99% uptime SLA",
        "API access",
        "Custom domain",
        "Team collaboration",
        "Advanced security",
      ],
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large organizations with custom needs",
      features: [
        "Unlimited users",
        "Unlimited storage",
        "Custom analytics",
        "24/7 dedicated support",
        "99.999% uptime SLA",
        "API access",
        "Custom domain",
        "Team collaboration",
        "Enterprise security",
        "Custom integrations",
        "On-premise option",
        "SLA guarantees",
      ],
      highlighted: false,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose the perfect plan for your needs. All plans include a 14-day free trial.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <Card 
                key={index}
                className={`hover-lift animate-scale-in ${
                  plan.highlighted 
                    ? 'border-2 border-primary shadow-xl scale-105' 
                    : 'border-2'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  {plan.highlighted && (
                    <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">
                      Most Popular
                    </div>
                  )}
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription className="text-base">
                    {plan.description}
                  </CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    {plan.price !== "Custom" && (
                      <span className="text-muted-foreground">/month</span>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <Link to="/dashboard">
                    <Button 
                      className={`w-full mb-6 ${
                        plan.highlighted ? 'gradient-primary' : ''
                      }`}
                      variant={plan.highlighted ? 'default' : 'outline'}
                    >
                      {plan.price === "Custom" ? "Contact Sales" : "Start Free Trial"}
                    </Button>
                  </Link>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4">
              All plans include 14-day money-back guarantee
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <span>✓ No credit card required</span>
              <span>✓ Cancel anytime</span>
              <span>✓ Free migrations</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
