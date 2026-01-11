import { Search } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";

export const TokenSelector = ({
  show,
  onClose,
  currencies,
  selected,
  onSelect,
  search,
  setSearch,
}: {
  show: boolean;
  onClose: () => void;
  currencies: { currency: string; price: number }[];
  selected: string;
  onSelect: (currency: string) => void;
  search: string;
  setSearch: (search: string) => void;
}) => (
  <Dialog open={show} onOpenChange={onClose}>
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>Select a token</DialogTitle>
      </DialogHeader>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tokens..."
          className="pl-9"
          autoFocus
        />
      </div>

      <div className="max-h-80 overflow-y-auto space-y-1">
        {currencies.map(({ currency, price }) => (
          <button
            key={currency}
            onClick={() => {
              onSelect(currency);
              onClose();
              setSearch("");
            }}
            className={`w-full flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors ${
              selected === currency ? "bg-accent" : ""
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-linear-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                {currency.substring(0, 2)}
              </div>
              <div className="text-left">
                <div className="font-semibold text-sm">{currency}</div>
                <div className="text-xs text-muted-foreground">
                  ${price.toFixed(6)}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </DialogContent>
  </Dialog>
);
