import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import founderImage from "@/assets/founder.png";

const About = () => {
  return (
    <section id="about" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1 animate-fade-in">
            <img
              src={founderImage}
              alt="Shri Mataji Nirmala Devi, founder of Sahaja Yoga"
              className="rounded-2xl shadow-soft w-full max-w-md mx-auto"
            />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-6 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold">
              About{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Sahaja Yoga
              </span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Sahaja Yoga is a unique method of meditation based on an experience
              called Self Realization (Kundalini awakening) that can occur within
              each human being.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Through this process, an inner transformation takes place by which
              one becomes moral, united, integrated and balanced. One actually
              achieves the experience of inner peace and a new dimension in
              awareness.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded by Shri Mataji Nirmala Devi, Sahaja Yoga has helped
              millions of people worldwide to find their inner peace and live a
              more fulfilling life.
            </p>
            <Link to="/self-realisation">
              <Button
                variant="outline"
                size="lg"
                className="mt-4 hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
