import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">StrideX</h1>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
            Features
          </a>
          <a href="#collection" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
            Collection
          </a>
          <a href="#story" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
            Story
          </a>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="default" size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            Shop Now
          </Button>
          <Button variant="ghost" size="icon">
            <ShoppingCart className="h-5 w-5" />
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
