import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroShoe from "@/assets/hero-shoe.jpg";
import { useEffect, useState } from "react";

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: `linear-gradient(135deg, hsl(var(--hero-gradient-start)), hsl(var(--hero-gradient-end)))`,
      }}
    >
      <div 
        className="absolute inset-0 opacity-40 transition-transform duration-100"
        style={{
          backgroundImage: `url(${heroShoe})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: `translateY(${scrollY * 0.5}px) scale(${1 + scrollY * 0.0002})`,
        }}
      />
      
      <div className="relative z-10 container mx-auto px-6 text-center animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-primary-foreground">
          Step Into the Future
        </h1>
        <p className="text-xl md:text-2xl mb-10 text-primary-foreground/90 max-w-3xl mx-auto">
          Experience the perfect blend of style, comfort, and performance with StrideX
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
          <a href="#collection">
            <Button 
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 transition duration-200 ease-in-out hover:scale-105"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#collection")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explore Collection
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </a>
          <a href="#features">
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 border-primary-foreground/20 text-primary-foreground bg-transparent hover:bg-primary-foreground/10 hover:border-primary-foreground/40 transition duration-200 ease-in-out hover:scale-105 hover:shadow-lg"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#features")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Learn More
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
