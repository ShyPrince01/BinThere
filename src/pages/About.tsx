import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Users, Heart, Lightbulb } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About SaaSify
            </h1>
            <p className="text-xl text-muted-foreground">
              We're on a mission to make building SaaS applications accessible to everyone.
            </p>
          </div>

          <div className="prose prose-lg mx-auto mb-16 animate-slide-up">
            <Card className="border-2">
              <CardContent className="p-8">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Founded in 2024, SaaSify was born from a simple idea: building software shouldn't be hard. 
                  We believe that with the right tools and infrastructure, anyone can create amazing applications 
                  that scale to millions of users.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mt-4">
                  Our platform combines cutting-edge technology with intuitive design to help developers focus 
                  on what matters most—building great products that users love.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {[
              {
                icon: Target,
                title: "Our Mission",
                description: "To democratize software development and make enterprise-grade tools accessible to everyone.",
              },
              {
                icon: Lightbulb,
                title: "Our Vision",
                description: "A world where anyone with an idea can build and scale a successful software business.",
              },
              {
                icon: Heart,
                title: "Our Values",
                description: "Simplicity, reliability, and putting developers first in everything we do.",
              },
              {
                icon: Users,
                title: "Our Community",
                description: "Over 10,000 developers worldwide building amazing applications together.",
              },
            ].map((item, index) => (
              <Card 
                key={index}
                className="hover-lift animate-scale-in border-2 hover:border-primary/50 transition-all"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="p-3 rounded-xl bg-primary/10 w-fit mb-4">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center animate-fade-in">
            <Card className="gradient-primary text-primary-foreground">
              <CardContent className="p-12">
                <h2 className="text-3xl font-bold mb-4">Join Our Journey</h2>
                <p className="text-xl opacity-90 mb-6 max-w-2xl mx-auto">
                  We're always looking for talented people who share our passion for making software development better.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="#" className="text-primary-foreground underline hover:opacity-80 transition-opacity">
                    View Open Positions
                  </a>
                  <span className="hidden sm:inline">•</span>
                  <a href="#" className="text-primary-foreground underline hover:opacity-80 transition-opacity">
                    Contact Us
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
