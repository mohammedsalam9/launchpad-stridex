interface PaymentMethodCardProps {
  id: string;
  label: string;
  value: string;
  icon: string;
  description?: string;
  selected: boolean;
  onSelect: (value: string) => void;
}

const PaymentMethodCard = ({
  id,
  label,
  value,
  icon,
  description,
  selected,
  onSelect,
}: PaymentMethodCardProps) => {
  return (
    <div
      onClick={() => onSelect(value)}
      className={`relative p-4 rounded-lg border-2 cursor-pointer transition-colors ${
        selected
          ? "border-accent bg-accent/5"
          : "border-border hover:border-muted-foreground"
      }`}
    >
      <div className="flex items-center gap-3">
        <img src={icon} alt={label} className="w-8 h-8 object-contain" />
        <div>
          <div className="font-medium">{label}</div>
          {description && (
            <div className="text-sm text-muted-foreground">{description}</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentMethodCard;