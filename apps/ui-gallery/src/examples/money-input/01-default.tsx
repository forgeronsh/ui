import { MoneyInput, type Money } from "@forgeron/ui";
import { useState } from "react";

export default function Default() {
  const [deal, setDeal] = useState<Money>({ amount: 12500, currency: "EUR" });
  return (
    <div style={{ display: "grid", gap: 12, width: 280 }}>
      <MoneyInput label="Deal value" value={deal} onChange={setDeal} />
      <MoneyInput
        label="Budget"
        defaultValue={{ amount: null, currency: "USD" }}
        currencies={["USD", "EUR", "JPY"]}
        placeholder="0.00"
      />
    </div>
  );
}
