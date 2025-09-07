import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { Button } from "../../../../components/ui/button";

export const LoanProductsSection = (): JSX.Element => {
  const loanProducts = [
    {
      id: "personal",
      name: "Personal Loan",
      icon: "👤",
      summary: "Quick funds for personal needs",
      features: ["Up to ₹50 Lakh", "Minimal Documentation", "24-hour Approval"],
      rate: "10.5%",
      gradient: "from-blue-500 to-blue-600"
    },
    {
      id: "home",
      name: "Home Loan",
      icon: "🏠",
      summary: "Make your dream home a reality",
      features: ["Up to ₹5 Crore", "Lowest Interest Rates", "Flexible Tenure"],
      rate: "8.5%",
      gradient: "from-green-500 to-green-600"
    },
    {
      id: "business",
      name: "Business Loan",
      icon: "💼",
      summary: "Fuel your business growth",
      features: ["Up to ₹10 Crore", "Working Capital", "Equipment Finance"],
      rate: "11%",
      gradient: "from-purple-500 to-purple-600"
    },
    {
      id: "car",
      name: "Car Loan",
      icon: "🚗",
      summary: "Drive your dream car today",
      features: ["Up to ₹1 Crore", "Quick Processing", "Competitive Rates"],
      rate: "9.5%",
      gradient: "from-orange-500 to-orange-600"
    },
    {
      id: "lap",
      name: "Loan Against Property",
      icon: "🏢",
      summary: "Unlock your property's value",
      features: ["Up to ₹5 Crore", "Lower Interest Rates", "Flexible Repayment"],
      rate: "9%",
      gradient: "from-red-500 to-red-600"
    },
    {
      id: "education",
      name: "Education Loan",
      icon: "🎓",
      summary: "Invest in your future",
      features: ["Up to ₹1.5 Crore", "Moratorium Period", "Tax Benefits"],
      rate: "8.5%",
      gradient: "from-indigo-500 to-indigo-600"
    },
    {
      id: "gold",
      name: "Gold Loan",
      icon: "🥇",
      summary: "Quick cash against gold",
      features: ["Up to ₹1 Crore", "Instant Approval", "Minimal Documentation"],
      rate: "7.5%",
      gradient: "from-yellow-500 to-yellow-600"
    },
    {
      id: "credit-card",
      name: "Credit Cards",
      icon: "💳",
      summary: "Best credit card offers",
      features: ["Lifetime Free Cards", "Cashback & Rewards", "Instant Approval"],
      rate: "0%",
      gradient: "from-pink-500 to-pink-600"
    }
  ];

  return (
    <section className="w-full py-16 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="1" fill="#0050B2"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="container mx-auto max-w-[1400px] px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            We Facilitate Loans That Fit Every Need
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from our comprehensive range of financial products designed to meet your every need
          </p>
        </div>

        {/* Loan Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {loanProducts.map((product) => (
            <Card 
              key={product.id}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white relative overflow-hidden"
            >
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Icon and Rate */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 flex items-center justify-center text-2xl">
                      {product.icon}
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-[#0050B2]">{product.rate}</div>
                      <div className="text-xs text-gray-500">Starting from</div>
                    </div>
                  </div>

                  {/* Product Name */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-600">{product.summary}</p>
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    {product.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-[#0050B2] rounded-full"></div>
                        <span className="text-xs text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Apply Button */}
                  <Button 
                    className="w-full bg-gradient-to-r from-[#0050B2] to-[#003d8a] hover:from-[#003d8a] hover:to-[#002d66] text-white font-semibold transition-all duration-300"
                    size="sm"
                  >
                    Check Eligibility
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};