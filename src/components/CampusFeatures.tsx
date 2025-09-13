import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, MapPin, Utensils, BookOpen, Users, Settings } from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "Class Schedules",
    description: "Get your daily schedule, room locations, and upcoming assignments",
    color: "text-blue-600"
  },
  {
    icon: MapPin,
    title: "Campus Facilities",
    description: "Find buildings, study spaces, labs, and campus amenities",
    color: "text-green-600"
  },
  {
    icon: Utensils,
    title: "Dining Services",
    description: "Check menu items, hours, and special dietary options",
    color: "text-orange-600"
  },
  {
    icon: BookOpen,
    title: "Library Services",
    description: "Search catalogs, reserve study rooms, and check availability",
    color: "text-purple-600"
  },
  {
    icon: Users,
    title: "Student Services",
    description: "Access academic advising, counseling, and career services",
    color: "text-indigo-600"
  },
  {
    icon: Settings,
    title: "Administrative",
    description: "Handle registration, financial aid, and student records",
    color: "text-gray-600"
  }
];

export const CampusFeatures = () => {
  const gradients = ['bg-primary-gradient', 'bg-secondary-gradient', 'bg-accent-gradient', 'bg-campus-gradient', 'bg-rainbow-gradient', 'bg-hero-gradient'];
  const shadows = ['shadow-button', 'shadow-glow', 'shadow-colorful', 'shadow-campus', 'shadow-chat', 'shadow-glow'];

  return (
    <section className="py-16 bg-gradient-to-br from-accent/20 via-secondary/10 to-primary/15 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-rainbow-gradient opacity-5 animate-pulse"></div>
      
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold bg-campus-gradient bg-clip-text text-transparent mb-6">
            What can I help you with?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            I'm here to assist with all your campus information needs. Just ask me about any of these services:
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className={`group ${shadows[index]} hover:shadow-glow transition-all duration-500 hover:-translate-y-3 hover:scale-105 border-2 hover:border-primary/50 bg-card/80 backdrop-blur-sm`}>
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4">
                  <div className={`p-3 ${gradients[index]} rounded-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                    <feature.icon className="h-7 w-7 text-white" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed group-hover:text-foreground transition-colors duration-300">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};