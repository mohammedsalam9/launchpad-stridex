import { Zap, Shield, Heart } from "lucide-react";
import { useEffect, useRef, useState } from "react";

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
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} id="features" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <h2 className={`text-4xl font-bold text-center mb-16 text-foreground transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          Why Choose StrideX
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className={`text-center p-8 rounded-lg bg-card border border-border hover:border-accent/50 transition-all duration-500 hover:shadow-lg hover:-translate-y-2 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-6 transition-transform duration-300 hover:scale-110">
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
