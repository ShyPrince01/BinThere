import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Zap, Shield, Rocket, Database, Cloud, Lock, 
  BarChart, Users, Code, Smartphone, Globe, Cpu 
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Zap,
      title: "Lightning Performance",
      description: "Optimized for speed with edge computing and intelligent caching strategies.",
      color: "text-yellow-500",
    },
    {
      icon: Shield,
      title: "Advanced Security",
      description: "Military-grade encryption, SOC 2 compliance, and regular security audits.",
      color: "text-blue-500",
    },
    {
      icon: Rocket,
      title: "Rapid Deployment",
      description: "Deploy in seconds with one-click deployment and automatic scaling.",
      color: "text-purple-500",
    },
    {
      icon: Database,
      title: "Powerful Database",
      description: "PostgreSQL with automatic backups, replication, and point-in-time recovery.",
      color: "text-green-500",
    },
    {
      icon: Cloud,
      title: "Cloud Infrastructure",
      description: "Built on enterprise cloud infrastructure with 99.99% uptime SLA.",
      color: "text-cyan-500",
    },
    {
      icon: Lock,
      title: "Authentication",
      description: "Pre-built auth with social logins, 2FA, and role-based access control.",
      color: "text-red-500",
    },
    {
      icon: BarChart,
      title: "Analytics Dashboard",
      description: "Real-time insights with customizable dashboards and detailed reporting.",
      color: "text-orange-500",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Built-in tools for team management, permissions, and workflow automation.",
      color: "text-pink-500",
    },
    {
      icon: Code,
      title: "Developer API",
      description: "RESTful API and GraphQL support with comprehensive documentation.",
      color: "text-indigo-500",
    },
    {
      icon: Smartphone,
      title: "Mobile Ready",
      description: "Fully responsive design that works perfectly on all devices.",
      color: "text-teal-500",
    },
    {
      icon: Globe,
      title: "Global CDN",
      description: "Content delivered from 200+ edge locations worldwide for low latency.",
      color: "text-violet-500",
    },
    {
      icon: Cpu,
      title: "AI Integration",
      description: "Pre-configured AI tools for automation, predictions, and smart features.",
      color: "text-amber-500",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Everything You Need
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A comprehensive suite of features designed to help you build, launch, and scale your SaaS application faster than ever before.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="hover-lift animate-scale-in border-2 hover:border-primary/50 transition-all"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <CardHeader>
                  <div className={`p-3 rounded-xl bg-primary/10 w-fit mb-4 ${feature.color}`}>
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Features;
