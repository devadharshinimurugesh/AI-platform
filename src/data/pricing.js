const pricingMatrix = {
  Basic: {
    monthly: 19,
    features: [
      "5 AI Workflows",
      "Email Support",
      "Basic Analytics",
      "10GB Storage"
    ]
  },

  Pro: {
    monthly: 49,
    features: [
      "Unlimited Workflows",
      "Priority Support",
      "Advanced Analytics",
      "100GB Storage"
    ]
  },

  Enterprise: {
    monthly: 99,
    features: [
      "Unlimited Everything",
      "Dedicated Manager",
      "Enterprise Security",
      "Unlimited Storage"
    ]
  }
};

export default pricingMatrix;