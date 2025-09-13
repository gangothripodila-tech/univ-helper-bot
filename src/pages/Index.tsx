import { ChatInterface } from "@/components/ChatInterface";
import { CampusFeatures } from "@/components/CampusFeatures";
import { Button } from "@/components/ui/button";
import { GraduationCap, MessageCircle } from "lucide-react";
import campusHero from "@/assets/campus-hero.jpg";

const Index = () => {
  const scrollToChat = () => {
    document.getElementById('chat-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={campusHero} 
            alt="Modern university campus"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <div className="flex items-center justify-center gap-3 mb-6">
            <GraduationCap className="h-12 w-12" />
            <h1 className="text-5xl md:text-6xl font-bold">
              Campus <span className="bg-accent/90 px-4 py-2 rounded-xl shadow-colorful">AI Assistant</span>
            </h1>
          </div>
          
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
            Get instant answers about schedules, facilities, dining, library services, 
            and administrative procedures. Your personal campus guide, available 24/7.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              onClick={scrollToChat}
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 shadow-glow hover:shadow-button hover:scale-105 transition-all duration-300 text-lg px-10 py-5 font-semibold"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Start Chatting
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-white text-white hover:bg-white hover:text-primary hover:scale-105 transition-all duration-300 text-lg px-10 py-5 font-semibold shadow-lg hover:shadow-glow"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <CampusFeatures />

      {/* Chat Section */}
      <section id="chat-section" className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Try the Campus AI Assistant
            </h2>
            <p className="text-lg text-muted-foreground">
              Ask me anything about campus life and services. I'm here to help!
            </p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <ChatInterface />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <GraduationCap className="h-6 w-6" />
            <span className="text-lg font-semibold">Campus AI Assistant</span>
          </div>
          <p className="text-primary-foreground/80">
            Powered by AI • Available 24/7 • Your Campus Information Hub
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;