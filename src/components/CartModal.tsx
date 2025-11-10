import React from "react";
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { formatCurrency } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Trash } from "lucide-react";

export default function CartModal() {
  const { items, removeItem, clear, total, count } = useCart();
  const { toast } = useToast();

  const handleCheckout = () => {
    // simulate successful order
    clear();
    toast({
      title: "Order placed! 🎉",
      description: "Your order was placed successfully.",
      // style the toast green
      className: "border-green-700 bg-green-600 text-white",
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open cart">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="10" cy="20" r="1" />
            <circle cx="18" cy="20" r="1" />
          </svg>
          {count > 0 && <span className="ml-1 inline-flex items-center justify-center rounded-full bg-accent text-accent-foreground px-2 text-xs">{count}</span>}
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Your Cart</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4">
          {items.length === 0 && <div className="text-muted-foreground">Your cart is empty.</div>}
          {items.map((it) => (
            <div key={it.id} className="flex items-center gap-4">
              <img src={it.image} alt={it.title} className="h-16 w-16 object-cover rounded-md" />
              <div className="flex-1">
                <div className="font-semibold">{it.title}</div>
                <div className="text-sm text-muted-foreground">{it.qty} × {formatCurrency(it.price)}</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="font-semibold">{formatCurrency(it.qty * it.price)}</div>
                <Button variant="ghost" size="icon" onClick={() => removeItem(it.id)} aria-label="Remove">
                  <Trash className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-muted-foreground">Total</div>
          <div className="text-xl font-bold">{formatCurrency(total)}</div>
        </div>

        <DialogFooter>
          <div className="flex w-full gap-2">
            <Button variant="outline" className="flex-1" onClick={() => clear()} disabled={items.length === 0}>
              Clear
            </Button>
            <Button className="flex-1" onClick={handleCheckout} disabled={items.length === 0}>
              Checkout
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
