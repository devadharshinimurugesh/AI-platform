import { useState } from "react";

const PRICING_CONFIG = {
  starter: {
    name: "Starter",
    features: ["Basic Analytics", "Email Support", "1 Project"],
  },
  pro: {
    name: "Pro",
    features: ["Advanced Analytics", "Priority Support", "10 Projects"],
  },
  enterprise: {
    name: "Enterprise",
    features: ["Custom Analytics", "24/7 Support", "Unlimited Projects"],
  },
};

export default function PricingResponsive({ pricingData, currencySymbol }) {
  const [activeIndex, setActiveIndex] = useState(null);

  // Simple mobile detection (no libs)
  const isMobile =
    typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <div style={{ width: "100%" }}>
      {/* ================= DESKTOP: BENTO GRID ================= */}
      {!isMobile && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gridTemplateRows: "auto auto",
            gap: "15px",
          }}
        >
          {/* Big Featured Card */}
          <div
            style={{
              gridRow: "span 2",
              border: "1px solid #ddd",
              padding: "20px",
              borderRadius: "12px",
              background: "#fafafa",
            }}
          >
            <h2>🔥 Most Popular Plan</h2>
            <h3>{pricingData[1].name}</h3>
            <h1>
              {currencySymbol}
              {pricingData[1].price}
            </h1>
            <ul>
              {PRICING_CONFIG.pro.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>

          {/* Top Right Card */}
          <div
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "12px",
            }}
          >
            <h3>{pricingData[0].name}</h3>
            <h2>
              {currencySymbol}
              {pricingData[0].price}
            </h2>
          </div>

          {/* Bottom Right Card */}
          <div
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "12px",
            }}
          >
            <h3>{pricingData[2].name}</h3>
            <h2>
              {currencySymbol}
              {pricingData[2].price}
            </h2>
          </div>
        </div>
      )}

      {/* ================= MOBILE: ACCORDION ================= */}
      {isMobile && (
        <div>
          {pricingData.map((plan, index) => (
            <div
              key={plan.id}
              style={{
                border: "1px solid #ddd",
                marginBottom: "10px",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              {/* Header */}
              <div
                onClick={() =>
                  setActiveIndex(activeIndex === index ? null : index)
                }
                style={{
                  padding: "15px",
                  background: "#f5f5f5",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <strong>{plan.name}</strong>
                <span>
                  {currencySymbol}
                  {plan.price}
                </span>
              </div>

              {/* Body */}
              {activeIndex === index && (
                <div style={{ padding: "15px" }}>
                  <ul>
                    {PRICING_CONFIG[plan.id].features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}