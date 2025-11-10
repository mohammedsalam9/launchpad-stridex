import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Truck, Feather, ShieldCheck } from "lucide-react";

const Home = () => {
  return (
    <main className="min-h-screen bg-background">
      <section className="container mx-auto py-20 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Welcome to StrideX</h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8">Comfort-first shoes made for everyday adventures.</p>
        <div className="flex items-center justify-center gap-4">
          <Link to="/#collection">
            <Button variant="default" size="lg" className="bg-accent text-accent-foreground">Shop Collection</Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" size="lg">Contact Us</Button>
          </Link>
        </div>
      </section>

      <section id="features" className="container mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-6 pb-2 border-b-2 border-accent">Why customers love StrideX</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="p-6 bg-card rounded-lg shadow-sm flex flex-col gap-4 border border-transparent transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:border-accent/20">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-accent/10 rounded-md transition-colors duration-300 group-hover:bg-accent/20">
                <Feather className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold">Lightweight Comfort</h3>
            </div>
            <p className="text-sm text-muted-foreground">Engineered foam midsoles and breathable uppers keep your feet comfortable all day — without the extra bulk.</p>
            <div className="mt-auto">
              <Link to="/#collection">
                <Button variant="outline" size="sm" className="hover:bg-accent hover:text-accent-foreground">Explore Comfort</Button>
              </Link>
            </div>
          </article>

          <article className="p-6 bg-card rounded-lg shadow-sm flex flex-col gap-4 border border-transparent transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:border-accent/20">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-accent/10 rounded-md transition-colors duration-300 group-hover:bg-accent/20">
                <Truck className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold">Fast, Free Delivery</h3>
            </div>
            <p className="text-sm text-muted-foreground">Free shipping on orders above a threshold and express delivery options to get your pair to your door quickly.</p>
            <div className="mt-auto">
              <Link to="/contact">
                <Button variant="outline" size="sm" className="hover:bg-accent hover:text-accent-foreground">Shipping Info</Button>
              </Link>
            </div>
          </article>

          <article className="p-6 bg-card rounded-lg shadow-sm flex flex-col gap-4 border border-transparent transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:border-accent/20">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-accent/10 rounded-md transition-colors duration-300 group-hover:bg-accent/20">
                <ShieldCheck className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold">Secure Payments</h3>
            </div>
            <p className="text-sm text-muted-foreground">Multiple secure payment methods including UPI, cards and COD — your payment details are safe with us.</p>
            {/* removed Learn More button as requested */}
          </article>
        </div>
      </section>

      <section id="collection" className="container mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-6">Collection</h2>
        <p className="text-muted-foreground">Visit the shop section to browse products.</p>
      </section>
    </main>
  );
};

export default Home;
