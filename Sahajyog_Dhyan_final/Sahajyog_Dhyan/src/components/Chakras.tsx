import { useState } from "react";
import { Card } from "@/components/ui/card";

interface Chakra {
  name: string;
  sanskrit: string;
  location: string;
  quality: string;
  color: string;
}

const chakras: Chakra[] = [
  {
    name: "Root Chakra",
    sanskrit: "Muladhara",
    location: "Base of spine",
    quality: "Innocence, Wisdom",
    color: "hsl(var(--chakra-muladhara))",
  },
  {
    name: "Sacral Chakra",
    sanskrit: "Swadhisthana",
    location: "Below navel",
    quality: "Creativity, Pure Knowledge",
    color: "hsl(var(--chakra-swadhisthana))",
  },
  {
    name: "Solar Plexus",
    sanskrit: "Nabhi",
    location: "Navel area",
    quality: "Peace, Satisfaction",
    color: "hsl(var(--chakra-nabhi))",
  },
  {
    name: "Heart Chakra",
    sanskrit: "Anahata",
    location: "Center of chest",
    quality: "Love, Compassion",
    color: "hsl(var(--chakra-anahata))",
  },
  {
    name: "Throat Chakra",
    sanskrit: "Vishuddhi",
    location: "Throat",
    quality: "Collectivity, Communication",
    color: "hsl(var(--chakra-vishuddhi))",
  },
  {
    name: "Third Eye",
    sanskrit: "Agnya",
    location: "Forehead",
    quality: "Forgiveness, Humility",
    color: "hsl(var(--chakra-agnya))",
  },
  {
    name: "Crown Chakra",
    sanskrit: "Sahasrara",
    location: "Top of head",
    quality: "Integration, Enlightenment",
    color: "hsl(var(--chakra-sahasrara))",
  },
];

const Chakras = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="chakras" className="py-20 gradient-peaceful">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            The Seven{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Chakras
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Energy centers within the subtle system that govern our physical,
            mental, emotional and spiritual well-being
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {chakras.map((chakra, index) => (
            <Card
              key={chakra.name}
              className="p-6 text-center transition-smooth hover:scale-105 hover:shadow-glow cursor-pointer animate-fade-in"
              style={{
                animationDelay: `${index * 0.1}s`,
                borderColor:
                  hoveredIndex === index ? chakra.color : "hsl(var(--border))",
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center transition-smooth"
                style={{
                  backgroundColor: chakra.color,
                  boxShadow:
                    hoveredIndex === index
                      ? `0 0 40px ${chakra.color}`
                      : "none",
                }}
              >
                <span className="text-white text-2xl font-bold">
                  {index + 1}
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-2">{chakra.name}</h3>
              <p className="text-sm text-muted-foreground mb-1 italic">
                {chakra.sanskrit}
              </p>
              <p className="text-sm text-muted-foreground mb-2">
                {chakra.location}
              </p>
              <p className="text-sm font-medium" style={{ color: chakra.color }}>
                {chakra.quality}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Chakras;
