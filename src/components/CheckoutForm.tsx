import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import PaymentMethodCard from "./PaymentMethodCard";

// Payment method logos
import gpayLogo from "../assets/payment-icons/gpay.svg";
import phonePeLogo from "../assets/payment-icons/phonepe.svg";
import upiLogo from "../assets/payment-icons/upi.svg";
import codLogo from "../assets/payment-icons/cod.svg";
import cardLogo from "../assets/payment-icons/card.svg";

const PAYMENT_METHODS = [
  {
    id: "upi",
    label: "UPI",
    value: "UPI",
    description: "Pay using any UPI app",
    icon: upiLogo,
  },
  {
    id: "gpay",
    label: "Google Pay",
    value: "GPAY",
    icon: gpayLogo,
  },
  {
    id: "phonepe",
    label: "PhonePe",
    value: "PHONEPE",
    icon: phonePeLogo,
  },
  {
    id: "card",
    label: "Credit/Debit Card",
    value: "CARD",
    description: "Visa, Mastercard, RuPay",
    icon: cardLogo,
  },
  {
    id: "cod",
    label: "Cash on Delivery",
    value: "COD",
    description: "Pay when you receive",
    icon: codLogo,
  },
];

interface CheckoutFormProps {
  onSubmit: (paymentMethod: string) => void;
}

const CheckoutForm = ({ onSubmit }: CheckoutFormProps) => {
  const [selectedPayment, setSelectedPayment] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedPayment) {
      onSubmit(selectedPayment);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label className="text-lg font-semibold">Select Payment Method</Label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
          {PAYMENT_METHODS.map((method) => (
            <PaymentMethodCard
              key={method.id}
              {...method}
              selected={selectedPayment === method.value}
              onSelect={(value) => setSelectedPayment(value)}
            />
          ))}
        </div>
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={!selectedPayment}
      >
        Place Order
      </Button>
    </form>
  );
};

export default CheckoutForm;