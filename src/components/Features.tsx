import { Zap, Shield, Heart } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Advanced cushioning technology that responds to every step, giving you explosive speed and energy return.",
  },
  {
    icon: Shield,
    title: "Maximum Support",
    description: "Engineered with precision to provide unmatched stability and protection for your feet during any activity.",
  },
  {
    icon: Heart,
    title: "All-Day Comfort",
    description: "Premium materials and breathable design ensure your feet stay comfortable from morning to night.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16 text-foreground">
          Why Choose StrideX
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="text-center p-8 rounded-lg bg-card border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-6">
                  <Icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-card-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
