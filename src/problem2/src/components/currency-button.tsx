import { Button } from "./ui/button";

export const CurrencyButton = ({
  currency,
  onClick,
}: {
  currency: string;
  onClick: () => void;
}) => (
  <Button variant="outline" className="h-14 px-3 gap-2" onClick={onClick}>
    <div className="w-6 h-6 rounded-full bg-linear-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
      {currency.substring(0, 2)}
    </div>
    <span className="font-semibold">{currency}</span>
  </Button>
);