function BillingToggle({ billing, setBilling }) {
  return (
    <div className="billing-toggle">

      <button
        className={billing === "monthly" ? "active" : ""}
        onClick={() => setBilling("monthly")}
      >
        Monthly
      </button>

      <button
        className={billing === "annual" ? "active" : ""}
        onClick={() => setBilling("annual")}
      >
        Annual (20% OFF)
      </button>

    </div>
  );
}

export default BillingToggle;