import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { formatCurrency } from "@/lib/utils";
import { useState } from "react";
import { X } from "lucide-react";
import CheckoutForm from "./CheckoutForm";
import { useToast } from "./ui/use-toast";

interface CartDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CartDialog = ({ open, onOpenChange }: CartDialogProps) => {
  const { items, removeItem, total, clear } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const { toast } = useToast();

  const handleCheckout = (paymentMethod: string) => {
    // Here you would typically send the order data to your backend
    console.log("Order placed:", { items, paymentMethod });
    
    // Show success message
    toast({
      title: "Order Placed Successfully! 🎉",
      description: `Your order has been placed with ${paymentMethod} payment. Thank you for shopping with us!`,
    });
    
    // Clear cart and close dialog
    clear();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isCheckingOut ? "Payment" : "Shopping Cart"}</DialogTitle>
          <DialogDescription>
            {isCheckingOut
              ? "Choose your preferred payment method"
              : `You have ${items.length} items in your cart`}
          </DialogDescription>
        </DialogHeader>

        {items.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-muted-foreground">Your cart is empty</p>
          </div>
        ) : isCheckingOut ? (
          <CheckoutForm onSubmit={handleCheckout} />
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 bg-card border rounded-lg shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 object-cover rounded-md"
                />
                <div className="flex-1">
                  <h4 className="font-medium">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {item.size && `Size: ${item.size} • `} Qty: {item.qty}
                  </p>
                  <p className="font-medium">{formatCurrency(item.price * item.qty)}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-foreground"
                  onClick={() => removeItem(item.id)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}

            <div className="border-t pt-4 mt-6">
              <div className="flex justify-between items-center font-medium text-lg mb-6">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>

              <div className="flex gap-4">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => onOpenChange(false)}
                >
                  Continue Shopping
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => setIsCheckingOut(true)}
                >
                  Proceed to Payment
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CartDialog;