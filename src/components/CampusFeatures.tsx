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
  return (
    <section className="py-12 bg-accent/30">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            What can I help you with?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm here to assist with all your campus information needs. Just ask me about any of these services:
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-campus transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <feature.icon className={`h-8 w-8 ${feature.color}`} />
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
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