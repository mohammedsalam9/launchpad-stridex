import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (isHome) {
      e.preventDefault();
      const element = document.querySelector(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-foreground">
          StrideX
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          {isHome ? (
            <>
              <a 
                href="#features" 
                onClick={(e) => handleNavClick(e, "#features")}
                className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
              >
                Features
              </a>
              <a 
                href="#collection" 
                onClick={(e) => handleNavClick(e, "#collection")}
                className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
              >
                Collection
              </a>
            </>
          ) : (
            <>
              <Link to="/#features" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
                Features
              </Link>
              <Link to="/#collection" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
                Collection
              </Link>
            </>
          )}
          <Link to="/contact" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <a href="#collection">
            <Button variant="default" size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Shop Now
            </Button>
          </a>
          <Button variant="ghost" size="icon">
            <ShoppingCart className="h-5 w-5" />
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
