import { ArrowDownUp, Info } from "lucide-react";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { useEffect, useMemo, useState } from "react";
import { CURRENCY_DATA } from "./lib/mock-data";
import { Alert, AlertDescription } from "./components/ui/alert";
import { CurrencyButton } from "./components/currency-button";
import { TokenSelector } from "./components/token-selector";

function App() {
  const [fromCurrency, setFromCurrency] = useState("ETH");
  const [toCurrency, setToCurrency] = useState("USDC");
  const [fromAmount, setFromAmount] = useState("");
  const [toAmount, setToAmount] = useState("");
  const [showFromSelector, setShowFromSelector] = useState(false);
  const [showToSelector, setShowToSelector] = useState(false);
  const [searchFrom, setSearchFrom] = useState("");
  const [searchTo, setSearchTo] = useState("");
  const [isSwapping, setIsSwapping] = useState(false);
  const [swapStatus, setSwapStatus] = useState<{
    type: string;
    message: string;
  } | null>(null);

  const currencies = useMemo(() => {
    const uniqueCurrencies = new Map();
    CURRENCY_DATA.forEach((item) => {
      if (!uniqueCurrencies.has(item.currency)) {
        uniqueCurrencies.set(item.currency, item.price);
      }
    });

    return Array.from(uniqueCurrencies.entries())
      .map(([currency, price]) => ({ currency, price }))
      .sort((a, b) => a.currency.localeCompare(b.currency));
  }, []);

  const getPrice = (currency: string) => {
    const item = currencies.find((c) => c.currency === currency);
    return item ? item.price : 0;
  };

  const calculateExchangeRate = () => {
    const fromPrice = getPrice(fromCurrency);
    const toPrice = getPrice(toCurrency);
    if (fromPrice && toPrice) {
      return toPrice / fromPrice;
    }
    return 0;
  };

  useEffect(() => {
    const handleSetToAmounts = (amount: string) => setToAmount(amount);
    if (fromAmount && !isNaN(parseFloat(fromAmount))) {
      const rate = calculateExchangeRate();
      const calculated = (parseFloat(fromAmount) * rate).toFixed(6);
      handleSetToAmounts(calculated);
    } else if (fromAmount === "") {
      handleSetToAmounts("");
    }
  }, [fromCurrency, toCurrency, fromAmount]);

  const handleSwapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setFromAmount(toAmount);
  };

  const handleFromAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*\.?\d*$/.test(value) || value === "") {
      setFromAmount(value);
    }
  };

  const handleSubmit = async () => {
    if (!fromAmount || parseFloat(fromAmount) <= 0) {
      setSwapStatus({
        type: "error",
        message: "Please enter a valid amount to swap.",
      });
      return;
    }

    setIsSwapping(true);
    setSwapStatus(null);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSwapping(false);
    setSwapStatus({ type: "success", message: "Swap completed successfully!" });

    setTimeout(() => {
      setSwapStatus(null);
      setFromAmount("");
      setToAmount("");
    }, 3000);
  };

  const filteredFromCurrencies = currencies.filter((c) =>
    c.currency.toLowerCase().includes(searchFrom.toLowerCase())
  );

  const filteredToCurrencies = currencies.filter((c) =>
    c.currency.toLowerCase().includes(searchTo.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">Swap</h1>
          <p className="text-muted-foreground">Trade tokens in an instant</p>
        </div>

        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">You pay</span>
              </div>

              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="0.0"
                  value={fromAmount}
                  onChange={handleFromAmountChange}
                  className="text-2xl h-14 font-semibold"
                />
                <CurrencyButton
                  currency={fromCurrency}
                  onClick={() => setShowFromSelector(true)}
                />
              </div>

              <div className="text-sm text-muted-foreground">
                ≈ $
                {fromAmount && !isNaN(parseFloat(fromAmount))
                  ? (parseFloat(fromAmount) * getPrice(fromCurrency)).toFixed(2)
                  : "0.00"}
              </div>
            </div>

            <div className="flex justify-center">
              <Button
                variant="outline"
                onClick={handleSwapCurrencies}
                size="icon"
                className="rounded-full w-10 h-10"
              >
                <ArrowDownUp className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  You receive
                </span>
              </div>
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="0.0"
                  value={toAmount}
                  readOnly
                  className="text-2xl h-14 font-semibold bg-muted"
                />
                <CurrencyButton
                  currency={toCurrency}
                  onClick={() => setShowToSelector(true)}
                />
              </div>
              <div className="text-sm text-muted-foreground">
                ≈ $
                {toAmount && !isNaN(parseFloat(toAmount))
                  ? (parseFloat(toAmount) * getPrice(toCurrency)).toFixed(2)
                  : "0.00"}
              </div>
            </div>

            {fromAmount && toAmount && (
              <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                <Info className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">
                  1 {fromCurrency} = {calculateExchangeRate().toFixed(6)}{" "}
                  {toCurrency}
                </span>
              </div>
            )}

            {swapStatus && (
              <Alert
                variant={
                  swapStatus.type === "error" ? "destructive" : "default"
                }
              >
                <AlertDescription
                  className={
                    swapStatus.type === "success"
                      ? "text-green-700 font-bold"
                      : ""
                  }
                >
                  {swapStatus.message}
                </AlertDescription>
              </Alert>
            )}

            <Button
              onClick={handleSubmit}
              disabled={
                isSwapping || !fromAmount || parseFloat(fromAmount) <= 0
              }
              className="w-full h-12"
              size="lg"
            >
              {isSwapping ? "Swapping..." : "Swap"}
            </Button>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground">
          Prices updated on August 29, 2023
        </p>
      </div>

      <TokenSelector
        show={showFromSelector}
        onClose={() => setShowFromSelector(false)}
        currencies={filteredFromCurrencies}
        selected={fromCurrency}
        onSelect={setFromCurrency}
        search={searchFrom}
        setSearch={setSearchFrom}
      />

      <TokenSelector
        show={showToSelector}
        onClose={() => setShowToSelector(false)}
        currencies={filteredToCurrencies}
        selected={toCurrency}
        onSelect={setToCurrency}
        search={searchTo}
        setSearch={setSearchTo}
      />
    </div>
  );
}

export default App;
