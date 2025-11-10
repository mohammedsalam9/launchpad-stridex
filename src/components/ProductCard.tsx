import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { useState } from "react";
import ProductDialog from "./ProductDialog";

interface ProductCardProps {
  id: string;
  image: string;
  category: string;
  title: string;
  description: string;
  price: number;
  sizes: string[];
}

const ProductCard = ({ id, image, category, title, description, price, sizes }: ProductCardProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <div 
        className="product-card group relative bg-card rounded-lg overflow-hidden border border-border h-full flex flex-col cursor-pointer transform transition-all duration-300 ease-out hover:shadow-lg hover:-translate-y-1"
        onClick={() => setIsDialogOpen(true)}
      >
        <div className="relative overflow-hidden aspect-square bg-muted">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover transform transition-transform duration-300 ease-out group-hover:scale-105"
          />
          <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">
            {category}
          </Badge>
        </div>
        
        <div className="p-6 flex flex-col flex-1">
          <h3 className="text-2xl font-bold mb-3 text-card-foreground">
            {title}
          </h3>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            {description}
          </p>
          
          <div className="flex items-center justify-between mt-auto">
            <span className="text-3xl font-bold text-accent">
              {formatCurrency(price)}
            </span>
            <Button
              variant="outline"
              size="sm"
              className="transition-colors duration-300 ease-out hover:bg-accent hover:text-accent-foreground border-accent text-accent"
            >
              Quick View
            </Button>
          </div>
        </div>
      </div>

      <ProductDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        product={{ id, image, category, title, description, price, sizes }}
      />
    </>
  );
};

export default ProductCard;
