import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { useCart } from "@/lib/cart";
import { useState } from "react";
import SizeChart from "./SizeChart";

interface ProductDialogProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    id: string;
    image: string;
    title: string;
    description: string;
    price: number;
    sizes: string[];
    category: string;
  };
}

export default function ProductDialog({ isOpen, onClose, product }: ProductDialogProps) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const handleAddToCart = () => {
    if (selectedSize) {
      addItem({ ...product, size: selectedSize });
      onClose();
      setSelectedSize(null);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{product.title}</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
            <img
              src={product.image}
              alt={product.title}
              className="object-cover w-full h-full"
            />
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-muted-foreground">{product.description}</p>
            
            <div className="flex justify-between items-center">
              <span className="text-3xl font-bold text-accent">
                {formatCurrency(product.price)}
              </span>
              <SizeChart />
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? "default" : "outline"}
                    size="sm"
                    className="min-w-[48px] h-[48px] text-lg"
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </Button>
                ))}
              </div>

              <Button
                className="w-full transition-all duration-200 ease-in-out hover:shadow-lg hover:bg-accent/90 disabled:hover:bg-accent/50"
                size="lg"
                disabled={!selectedSize}
                onClick={handleAddToCart}
              >
                {selectedSize ? "Add to Cart" : "Select Size"}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}