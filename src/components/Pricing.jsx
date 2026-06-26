import { useMemo, useState } from "react";

const PRICING_CONFIG = {
  starter: {
    name: "Starter",
    monthly: 10,
    annual: 100, // discounted
  },
  pro: {
    name: "Pro",
    monthly: 25,
    annual: 250,
  },
  enterprise: {
    name: "Enterprise",
    monthly: 60,
    annual: 600,
  },
};

// Simple currency conversion matrix (mock logic)
const CURRENCY_MATRIX = {
  INR: { symbol: "₹", rate: 83 },
  USD: { symbol: "$", rate: 1 },
  EUR: { symbol: "€", rate: 0.92 },
};

export default function Pricing() {
  const [billing, setBilling] = useState("monthly"); // monthly | annual
  const [currency, setCurrency] = useState("USD");

  const currentCurrency = CURRENCY_MATRIX[currency];

  // compute final pricing dynamically
  const pricingData = useMemo(() => {
    return Object.entries(PRICING_CONFIG).map(([key, plan]) => {
      const basePrice =
        billing === "monthly" ? plan.monthly : plan.annual / 12;

      const convertedPrice = basePrice * currentCurrency.rate;

      return {
        id: key,
        name: plan.name,
        price: convertedPrice.toFixed(2),
      };
    });
  }, [billing, currency, currentCurrency.rate]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Pricing Plans</h2>

      {/* Billing Toggle */}
      <div style={{ marginBottom: "15px" }}>
        <button onClick={() => setBilling("monthly")}>
          Monthly
        </button>
        <button onClick={() => setBilling("annual")} style={{ marginLeft: 10 }}>
          Annual
        </button>
      </div>

      {/* Currency Selector */}
      <div style={{ marginBottom: "20px" }}>
        <label>Currency: </label>
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
        >
          <option value="USD">USD</option>
          <option value="INR">INR</option>
          <option value="EUR">EUR</option>
        </select>
      </div>

      {/* Pricing Cards */}
      <div style={{ display: "flex", gap: "20px" }}>
        {pricingData.map((plan) => (
          <div
            key={plan.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              width: "200px",
              borderRadius: "8px",
            }}
          >
            <h3>{plan.name}</h3>
            <h2>
              {currentCurrency.symbol}
              {plan.price}
            </h2>
            <p>{billing === "monthly" ? "per month" : "per month (annual billed)"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}