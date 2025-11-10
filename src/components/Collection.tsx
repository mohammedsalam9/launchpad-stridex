import ProductCard from "./ProductCard";
import shoe1 from "@/assets/shoe-1.jpg";
import shoe2 from "@/assets/shoe-2.jpg";
import shoe3 from "@/assets/shoe-3.jpg";
import shoe4 from "@/assets/shoe-4.jpg";
import { useEffect, useRef, useState } from "react";

const products = [
  {
    id: "runner-pro",
    image: shoe1,
    category: "Running",
    title: "Runner Pro",
    description: "Engineered for speed and endurance with advanced cushioning technology that responds to every step. Perfect for marathon runners and speed training.",
    price: 4999,
    sizes: ["6", "7", "8", "9", "10", "11", "12"],
  },
  {
    id: "urban-elite",
    image: shoe2,
    category: "Training",
    title: "Urban Elite",
    description: "Perfect blend of style and performance for the modern athlete. Sleek design meets cutting-edge comfort technology.",
    price: 5499,
    sizes: ["7", "8", "9", "10", "11"],
  },
  {
    id: "flex-comfort",
    image: shoe3,
    category: "Lifestyle",
    title: "Flex Comfort",
    description: "All-day comfort for active lifestyles with adaptive flex technology. Your go-to shoe for everyday adventures.",
    price: 3999,
    sizes: ["6", "7", "8", "9", "10"],
  },
  {
    id: "velocity-max",
    image: shoe4,
    category: "Running",
    title: "Velocity Max",
    description: "Maximum speed meets maximum style. Bold design with explosive energy return for your fastest runs yet.",
    price: 5999,
    sizes: ["7", "8", "9", "10", "11", "12"],
  },
];

const Collection = () => {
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
    <section ref={sectionRef} id="collection" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl font-bold mb-4 text-foreground">
            Featured Collection
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our latest designs crafted for performance, style, and everyday wear
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className={`transition-all duration-700 h-full ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collection;
