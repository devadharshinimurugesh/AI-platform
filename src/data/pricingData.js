const pricingMatrix = {
  Basic: {
    base: 10,
    features: [
      "5 AI Workflows",
      "Basic Analytics",
      "Email Support"
    ]
  },
  Pro: {
    base: 25,
    features: [
      "Unlimited Workflows",
      "Advanced Analytics",
      "Priority Support"
    ]
  },
  Enterprise: {
    base: 50,
    features: [
      "Unlimited Everything",
      "AI Automation",
      "Dedicated Manager"
    ]
  }
};

const currencyRates = {
  USD: {
    symbol: "$",
    rate: 1
  },
  INR: {
    symbol: "₹",
    rate: 83
  },
  EUR: {
    symbol: "€",
    rate: 0.92
  }
};

export { pricingMatrix, currencyRates };