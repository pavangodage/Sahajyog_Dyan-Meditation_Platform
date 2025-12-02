import { Brain, Heart, Smile, Zap, Shield, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

const benefits = [
  {
    icon: Brain,
    title: "Mental Peace",
    description:
      "Experience deep mental clarity and freedom from stress through regular meditation practice.",
  },
  {
    icon: Heart,
    title: "Emotional Balance",
    description:
      "Develop emotional stability and resilience to handle life's challenges with grace.",
  },
  {
    icon: Smile,
    title: "Inner Joy",
    description:
      "Discover a lasting sense of happiness and contentment that comes from within.",
  },
  {
    icon: Zap,
    title: "Energy & Vitality",
    description:
      "Feel more energized and alive as your subtle energy system comes into balance.",
  },
  {
    icon: Shield,
    title: "Stress Relief",
    description:
      "Release tension and anxiety naturally through the awakening of your inner energy.",
  },
  {
    icon: Sparkles,
    title: "Spiritual Growth",
    description:
      "Progress on your spiritual journey and experience deeper self-awareness.",
  },
];

const Benefits = () => {
  return (
    <section id="benefits" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Benefits of{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Meditation
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the transformative effects of Sahaja Yoga meditation on
            your mind, body, and spirit
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card
                key={benefit.title}
                className="p-6 hover:shadow-glow transition-smooth hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
