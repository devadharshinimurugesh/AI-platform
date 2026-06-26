import { useMemo, useState } from "react";

const PRICING_CONFIG = {
  starter: {
    name: "Starter",
    monthly: 10,
    annual: 100,
    features: ["Basic Analytics", "Email Support", "1 Project"],
  },
  pro: {
    name: "Pro",
    monthly: 25,
    annual: 250,
    features: ["Advanced Analytics", "Priority Support", "10 Projects"],
  },
  enterprise: {
    name: "Enterprise",
    monthly: 60,
    annual: 600,
    features: ["Custom Analytics", "24/7 Support", "Unlimited Projects"],
  },
};

const CURRENCY = {
  USD: { symbol: "$", rate: 1 },
  INR: { symbol: "₹", rate: 83 },
  EUR: { symbol: "€", rate: 0.92 },
};

export default function PricingEnhanced() {
  const [billing, setBilling] = useState("monthly");
  const [currency, setCurrency] = useState("USD");
  const [hovered, setHovered] = useState(null);

  const current = CURRENCY[currency];

  // Compute pricing
  const plans = useMemo(() => {
    return Object.entries(PRICING_CONFIG).map(([key, plan]) => {
      const base =
        billing === "monthly"
          ? plan.monthly
          : plan.annual / 12;

      const price = base * current.rate;

      return {
        id: key,
        ...plan,
        price: price.toFixed(2),
      };
    });
  }, [billing, currency]);

  // 🔥 BEST VALUE LOGIC (auto-select middle plan or highest ROI)
  const bestValueId = useMemo(() => {
    const values = plans.map((p) => ({
      id: p.id,
      value: p.monthly / (p.features.length || 1),
    }));

    return values.sort((a, b) => b.value - a.value)[0].id;
  }, [plans]);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h2>🚀 Pricing Plans</h2>

      {/* Controls */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setBilling("monthly")}>Monthly</button>
        <button onClick={() => setBilling("annual")} style={{ marginLeft: 10 }}>
          Annual
        </button>

        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          style={{ marginLeft: 20 }}
        >
          <option value="USD">USD</option>
          <option value="INR">INR</option>
          <option value="EUR">EUR</option>
        </select>
      </div>

      {/* Pricing Cards */}
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {plans.map((plan, index) => {
          const isBest = plan.id === bestValueId;
          const isHover = hovered === index;

          return (
            <div
              key={plan.id}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              style={{
                width: "260px",
                padding: "20px",
                borderRadius: "14px",
                border: isBest ? "2px solid #4CAF50" : "1px solid #ddd",
                transform: isHover ? "scale(1.05)" : "scale(1)",
                transition: "all 0.25s ease",
                boxShadow: isHover
                  ? "0 10px 25px rgba(0,0,0,0.1)"
                  : "none",
                position: "relative",
                background: "#fff",
              }}
            >
              {/* BEST VALUE TAG */}
              {isBest && (
                <div
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    background: "#4CAF50",
                    color: "white",
                    padding: "5px 8px",
                    fontSize: "12px",
                    borderRadius: "6px",
                  }}
                >
                  Best Value
                </div>
              )}

              <h3>{plan.name}</h3>

              <h1>
                {current.symbol}
                {plan.price}
              </h1>

              <p style={{ color: "#777" }}>
                per {billing === "monthly" ? "month" : "month (annual)"}
              </p>

              {/* Features */}
              <ul>
                {plan.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                style={{
                  marginTop: "10px",
                  width: "100%",
                  padding: "10px",
                  border: "none",
                  borderRadius: "8px",
                  background: isBest ? "#4CAF50" : "#111",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                Get Started
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}