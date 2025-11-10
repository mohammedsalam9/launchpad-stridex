import { ShoppingCart, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import CartModal from "@/components/CartModal";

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

  const navigate = useNavigate();
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("user:v1");
      if (raw) setUser(JSON.parse(raw).email || raw);
    } catch {
      setUser(null);
    }
  }, []);

  const handleLogout = () => {
    try {
      localStorage.removeItem("user:v1");
    } catch {}
    setUser(null);
    navigate("/login");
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
              <Link to="/home#features" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
                Features
              </Link>
              <Link to="/home#collection" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
                Collection
              </Link>
            </>
          )}
          <Link to="/contact" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
            Contact
          </Link>
          <Link to="/home" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
            Home
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <a href="#collection">
            <Button variant="default" size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Shop Now
            </Button>
          </a>
          {/* Dark mode toggle */}
          <ThemeToggle />

          {/* Cart modal trigger */}
          <CartModal />

          {/* Login / user */}
          {user ? (
            <div className="hidden md:flex items-center gap-2">
              <span className="text-sm text-foreground/80">{user}</span>
              <Button variant="ghost" size="sm" onClick={handleLogout}>Logout</Button>
            </div>
          ) : (
            <Link to="/login">
              <Button variant="ghost" size="sm">Login</Button>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;

function ThemeToggle() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem('theme');
      if (stored) return stored === 'dark';
      return document.documentElement.classList.contains('dark');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => setIsDark((s) => !s)}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
}
