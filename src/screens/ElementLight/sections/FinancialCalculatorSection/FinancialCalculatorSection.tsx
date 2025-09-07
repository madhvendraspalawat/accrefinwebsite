import React, { useState, useEffect } from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { Button } from "../../../../components/ui/button";

export const FinancialCalculatorSection = (): JSX.Element => {
  const [activeCalculator, setActiveCalculator] = useState("home-loan");
  const [loanAmount, setLoanAmount] = useState(3000000);
  const [loanYears, setLoanYears] = useState(10);
  const [interestRate, setInterestRate] = useState(8);
  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  // Calculator types
  const calculatorTypes = [
    { id: "home-loan", label: "Home Loan", icon: "🏠" },
    { id: "personal-loan", label: "Personal Loan", icon: "👤" },
    { id: "car-loan", label: "Car Loan", icon: "🚗" },
    { id: "business-loan", label: "Business Loan", icon: "💼" },
  ];

  // Calculate EMI and other values
  useEffect(() => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 12 / 100;
    const numberOfPayments = loanYears * 12;

    if (monthlyRate === 0) {
      const emiValue = principal / numberOfPayments;
      setEmi(emiValue);
      setTotalAmount(principal);
      setTotalInterest(0);
    } else {
      const emiValue = 
        (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
        (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
      
      const totalAmountValue = emiValue * numberOfPayments;
      const totalInterestValue = totalAmountValue - principal;
      
      setEmi(emiValue);
      setTotalAmount(totalAmountValue);
      setTotalInterest(totalInterestValue);
    }
  }, [loanAmount, loanYears, interestRate]);

  // Format currency
  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
  };

  // Format currency with decimals
  const formatCurrencyWithDecimals = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  // Get calculator config based on type
  const getCalculatorConfig = () => {
    switch (activeCalculator) {
      case "personal-loan":
        return {
          maxAmount: 5000000,
          minAmount: 25000,
          maxYears: 7,
          minYears: 1,
          defaultRate: 10.5,
          minRate: 9.5,
          maxRate: 24,
          title: "Personal Loan EMI Calculator"
        };
      case "car-loan":
        return {
          maxAmount: 2000000,
          minAmount: 100000,
          maxYears: 7,
          minYears: 1,
          defaultRate: 9.5,
          minRate: 7.5,
          maxRate: 18,
          title: "Car Loan EMI Calculator"
        };
      case "business-loan":
        return {
          maxAmount: 10000000,
          minAmount: 100000,
          maxYears: 10,
          minYears: 1,
          defaultRate: 12,
          minRate: 10,
          maxRate: 24,
          title: "Business Loan EMI Calculator"
        };
      default: // home-loan
        return {
          maxAmount: 50000000,
          minAmount: 100000,
          maxYears: 30,
          minYears: 1,
          defaultRate: 8,
          minRate: 6.5,
          maxRate: 15,
          title: "Home Loan EMI Calculator"
        };
    }
  };

  const config = getCalculatorConfig();

  // Handle calculator type change
  const handleCalculatorChange = (type: string) => {
    setActiveCalculator(type);
    const newConfig = getCalculatorConfig();
    setInterestRate(newConfig.defaultRate);
    if (loanAmount > newConfig.maxAmount) {
      setLoanAmount(newConfig.maxAmount);
    }
    if (loanYears > newConfig.maxYears) {
      setLoanYears(newConfig.maxYears);
    }
  };

  return (
    <section className="w-full py-16 bg-gray-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="calculator-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0050B2" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#calculator-grid)" />
        </svg>
      </div>

      <div className="container mx-auto max-w-[1400px] px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#0050B2] rounded-full flex items-center justify-center">
              <span className="text-white text-xl">📊</span>
            </div>
            <span className="text-sm font-semibold text-[#0050B2] tracking-wider uppercase">
              Monthly EMI
            </span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            {config.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Calculate your monthly EMI and plan your finances with our easy-to-use calculator
          </p>
        </div>

        {/* Calculator Types */}
        <div className="flex justify-center mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-white p-2 rounded-xl shadow-lg">
            {calculatorTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => handleCalculatorChange(type.id)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                  activeCalculator === type.id
                    ? "bg-[#0050B2] text-white shadow-lg"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <span className="text-lg">{type.icon}</span>
                <span className="hidden sm:inline">{type.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Calculator Card */}
        <div className="max-w-6xl mx-auto">
          <Card className="bg-white shadow-2xl rounded-2xl border-0 overflow-hidden">
            <CardContent className="p-8 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Left Side - Controls */}
                <div className="space-y-8">
                  {/* Loan Amount */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-lg font-semibold text-gray-900">Loan Amount</label>
                      <div className="bg-gray-100 px-4 py-2 rounded-lg">
                        <span className="text-lg font-bold text-gray-900">
                          {formatCurrency(loanAmount)}
                        </span>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="range"
                        min={config.minAmount}
                        max={config.maxAmount}
                        step={50000}
                        value={loanAmount}
                        onChange={(e) => setLoanAmount(Number(e.target.value))}
                        className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                      />
                      <div className="flex justify-between text-sm text-gray-500 mt-2">
                        <span>{formatCurrency(config.minAmount)}</span>
                        <span>{formatCurrency(config.maxAmount)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Loan Years */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-lg font-semibold text-gray-900">Loan Years</label>
                      <div className="bg-gray-100 px-4 py-2 rounded-lg">
                        <span className="text-lg font-bold text-gray-900">
                          {loanYears} Years
                        </span>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="range"
                        min={config.minYears}
                        max={config.maxYears}
                        step={1}
                        value={loanYears}
                        onChange={(e) => setLoanYears(Number(e.target.value))}
                        className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                      />
                      <div className="flex justify-between text-sm text-gray-500 mt-2">
                        <span>{config.minYears} Years</span>
                        <span>{config.maxYears} Years</span>
                      </div>
                    </div>
                  </div>

                  {/* Interest Rate */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-lg font-semibold text-gray-900">Interest Rate</label>
                      <div className="bg-gray-100 px-4 py-2 rounded-lg">
                        <span className="text-lg font-bold text-gray-900">
                          {interestRate}%
                        </span>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="range"
                        min={config.minRate}
                        max={config.maxRate}
                        step={0.1}
                        value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                        className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                      />
                      <div className="flex justify-between text-sm text-gray-500 mt-2">
                        <span>{config.minRate}%</span>
                        <span>{config.maxRate}%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Results */}
                <div className="space-y-6">
                  {/* EMI Display */}
                  <div className="bg-gradient-to-r from-[#0050B2] to-[#003d8a] rounded-2xl p-8 text-white text-center">
                    <h3 className="text-lg font-semibold mb-2 opacity-90">Monthly EMI</h3>
                    <div className="text-4xl font-bold mb-4">
                      {formatCurrency(emi)}
                    </div>
                    <Button 
                      className="bg-white text-[#0050B2] hover:bg-gray-100 font-semibold px-8 py-3 rounded-xl transition-all duration-300"
                    >
                      Apply Loan
                    </Button>
                  </div>

                  {/* Breakdown */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                      <span className="text-gray-600">Monthly Interest</span>
                      <span className="font-bold text-gray-900">
                        {formatCurrencyWithDecimals(totalInterest / (loanYears * 12))}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                      <span className="text-gray-600">Total Interest</span>
                      <span className="font-bold text-gray-900">
                        {formatCurrencyWithDecimals(totalInterest)}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                      <span className="text-gray-600">Total Amount Payable</span>
                      <span className="font-bold text-gray-900">
                        {formatCurrencyWithDecimals(totalAmount)}
                      </span>
                    </div>
                  </div>

                  {/* Start Date */}
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Select Start Date</span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-900">
                        {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                      </span>
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Custom Slider Styles */}
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 24px;
          width: 24px;
          border-radius: 50%;
          background: #0050B2;
          cursor: pointer;
          box-shadow: 0 4px 8px rgba(0, 80, 178, 0.3);
          border: 3px solid white;
        }

        .slider::-moz-range-thumb {
          height: 24px;
          width: 24px;
          border-radius: 50%;
          background: #0050B2;
          cursor: pointer;
          border: 3px solid white;
          box-shadow: 0 4px 8px rgba(0, 80, 178, 0.3);
        }

        .slider::-webkit-slider-track {
          background: #0050B2;
          border-radius: 6px;
          height: 12px;
        }

        .slider::-moz-range-track {
          background: #0050B2;
          border-radius: 6px;
          height: 12px;
        }
      `}</style>
    </section>
  );
};