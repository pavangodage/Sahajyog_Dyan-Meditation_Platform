import divimg from "@/assets/div.png";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Hand, Wind, Heart, Brain, Sparkles, Crown } from "lucide-react";

const steps = [
  {
    icon: Hand,
    title: "Step 1: Prepare Yourself",
    description:
      "Find a quiet, comfortable place. Sit in a relaxed position with your hands open on your lap, palms facing upward.",
  },
  {
    icon: Wind,
    title: "Step 2: Take Deep Breaths",
    description:
      "Take a few deep, calming breaths. Let go of your thoughts and worries. Be present in this moment.",
  },
  {
    icon: Heart,
    title: "Step 3: Place Your Hand",
    description:
      "Place your left hand on your lap, palm facing upward. Place your right hand on your heart.",
  },
  {
    icon: Brain,
    title: "Step 4: Affirm Your Intention",
    description:
      'Say with sincerity: "I want to experience my Self. I want to know the truth about myself."',
  },
  {
    icon: Sparkles,
    title: "Step 5: Awaken the Energy",
    description:
      "Move your right hand over your head, following the guided meditation. Feel the cool breeze of your inner energy.",
  },
  {
    icon: Crown,
    title: "Step 6: Experience",
    description:
      "Remain in thoughtless awareness. Experience the peace and silence within. This is your Self-Realization.",
  },
];

const SelfRealisation = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="gradient-peaceful py-20">
          <div className="container mx-auto px-4 text-center animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Self-
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Realization
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Experience the awakening of your inner energy and discover your
              true self through this guided meditation practice
            </p>
          </div>
        </section>

        {/* Video Section */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
                Guided Meditation Video
              </h2>
              <div className="aspect-video bg-muted rounded-2xl flex items-center justify-center shadow-soft animate-fade-in"
                style={{
                  backgroundImage: `url(${divimg})`,
                }}

              >
                <div className="text-center p-8">
                  <p className="text-lg text-muted-foreground mb-4">
                    Experience Self-Realization through our guided meditation
                  </p>
                  <Button
                    size="lg"
                    className="shadow-glow hover:scale-105 transition-smooth"
                    asChild
                  >
                    <a
                      href="https://youtube.com/playlist?list=PLC5XrmkxwY6ag8PiM5BfqrcbR_tbb4tJU&si=LZgvipKa3nB-Led1"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Watch on YouTube
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Steps Section */}
        <section className="py-20 gradient-peaceful">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              Step-by-Step Guide
            </h2>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-16">
              Follow these simple steps to experience your Self-Realization
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Card
                    key={step.title}
                    className="p-6 hover:shadow-glow transition-smooth hover:scale-105 animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="w-16 h-16 rounded-full gradient-gold flex items-center justify-center">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold">{step.title}</h3>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                What to Expect
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  During Self-Realization, you may experience a cool breeze on
                  your palms or above your head. This is the first sign of your
                  inner energy awakening.
                </p>
                <p>
                  You may feel a deep sense of peace, silence of the mind, and a
                  connection with your inner self. Some people experience this
                  immediately, while for others it develops gradually with
                  regular practice.
                </p>
                <p>
                  Remember, this is a natural process that happens within you.
                  There is nothing you need to force or imagine. Simply follow
                  the guidance and allow it to happen naturally.
                </p>
              </div>
              <div className="mt-12">
                <Button
                  size="lg"
                  className="shadow-glow hover:scale-105 transition-smooth"
                  asChild
                >
                  <a href="/#contact">Join a Meditation Session</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SelfRealisation;
