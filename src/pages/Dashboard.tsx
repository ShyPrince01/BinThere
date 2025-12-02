import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, Users, DollarSign, Activity, 
  ArrowUpRight, ArrowDownRight, Plus 
} from "lucide-react";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231",
      change: "+20.1%",
      trend: "up",
      icon: DollarSign,
    },
    {
      title: "Active Users",
      value: "2,345",
      change: "+15.3%",
      trend: "up",
      icon: Users,
    },
    {
      title: "Conversion Rate",
      value: "3.24%",
      change: "+4.75%",
      trend: "up",
      icon: TrendingUp,
    },
    {
      title: "API Uptime",
      value: "99.9%",
      change: "-0.1%",
      trend: "down",
      icon: Activity,
    },
  ];

  const projects = [
    { name: "E-commerce Platform", progress: 75, status: "In Progress" },
    { name: "Mobile App", progress: 45, status: "In Progress" },
    { name: "Marketing Website", progress: 100, status: "Completed" },
    { name: "Analytics Dashboard", progress: 30, status: "In Progress" },
  ];

  return (
    <div className="min-h-screen bg-secondary/30">
      <Navbar />
      
      <div className="pt-24 px-4 pb-12">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-8 animate-fade-in">
            <div>
              <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
              <p className="text-muted-foreground">Welcome back! Here's what's happening with your projects.</p>
            </div>
            <Button className="gradient-primary">
              <Plus className="mr-2 h-4 w-4" /> New Project
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <Card 
                key={index}
                className="hover-lift animate-scale-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <div className="p-2 rounded-lg bg-primary/10">
                    <stat.icon className="h-4 w-4 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="flex items-center text-sm">
                    {stat.trend === "up" ? (
                      <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
                    )}
                    <span className={stat.trend === "up" ? "text-green-500" : "text-red-500"}>
                      {stat.change}
                    </span>
                    <span className="text-muted-foreground ml-1">from last month</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Projects Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="animate-slide-up border-2">
              <CardHeader>
                <CardTitle>Active Projects</CardTitle>
                <CardDescription>Track progress across your current projects</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {projects.map((project, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{project.name}</span>
                      <span className="text-sm text-muted-foreground">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                    <span className="text-xs text-muted-foreground">{project.status}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="animate-slide-up border-2" style={{ animationDelay: "0.1s" }}>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest updates from your team</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { action: "Deployed to production", time: "2 minutes ago", user: "John Doe" },
                  { action: "New user registered", time: "15 minutes ago", user: "System" },
                  { action: "Database backup completed", time: "1 hour ago", user: "System" },
                  { action: "API key rotated", time: "2 hours ago", user: "Jane Smith" },
                  { action: "New feature request", time: "3 hours ago", user: "Mike Johnson" },
                ].map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3 pb-3 border-b last:border-0">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">
                        {activity.user} • {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
