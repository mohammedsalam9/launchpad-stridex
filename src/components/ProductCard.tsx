import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  image: string;
  category: string;
  title: string;
  description: string;
  price: number;
}

const ProductCard = ({ image, category, title, description, price }: ProductCardProps) => {
  return (
    <div className="group bg-card rounded-lg overflow-hidden border border-border hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
      <div className="relative overflow-hidden aspect-square bg-muted">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">
          {category}
        </Badge>
      </div>
      
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-3 text-card-foreground">
          {title}
        </h3>
        <p className="text-muted-foreground mb-4 leading-relaxed">
          {description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-3xl font-bold text-accent">
            ₹{price.toLocaleString('en-IN')}
          </span>
          <Button 
            variant="outline" 
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
