import React, { useState } from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const PartnersSection = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState("personal-loan");

  // Tab data
  const tabs = [
    { id: "personal-loan", label: "Personal Loan" },
    { id: "home-loan", label: "Home Loan" },
    { id: "lap", label: "Loan Against Property" },
    { id: "business-loan", label: "Business Loan" }
  ];

  // Partners data for different loan types
  const partnersData = {
    "personal-loan": [
      { name: "HDFC Bank", color: "border-l-blue-500" },
      { name: "ICICI Bank", color: "border-l-blue-600" },
      { name: "Axis Bank", color: "border-l-red-500" },
      { name: "IDFC FIRST Bank", color: "border-l-red-600" },
      { name: "YES Bank", color: "border-l-red-700" },
      { name: "SMFG India Credit", color: "border-l-orange-500" },
      { name: "InCred", color: "border-l-orange-600" },
      { name: "Hero FinCorp", color: "border-l-green-500" },
      { name: "Poonawalla Fincorp", color: "border-l-blue-700" },
      { name: "Kotak Bank", color: "border-l-green-600" },
      { name: "Bajaj Finserv", color: "border-l-blue-800" },
      { name: "Tata Capital", color: "border-l-blue-900" },
      { name: "Aditya Birla", color: "border-l-red-600" },
      { name: "CITI Bank", color: "border-l-blue-500" },
      { name: "RBL Bank", color: "border-l-blue-600" },
      { name: "Clix Capital", color: "border-l-cyan-500" },
      { name: "IDFC Bank", color: "border-l-blue-700" },
      { name: "LoanTap", color: "border-l-purple-500" },
      { name: "PaySense", color: "border-l-blue-500" },
      { name: "FT Cash", color: "border-l-red-500" },
      { name: "Muthoot Finance", color: "border-l-red-600" },
      { name: "IndiaBulls", color: "border-l-green-500" },
      { name: "Deutsche Bank", color: "border-l-blue-600" },
      { name: "L&T", color: "border-l-gray-800" },
      { name: "Tata Capital", color: "border-l-blue-500" },
      { name: "Reliance", color: "border-l-blue-600" },
      { name: "Shriram Bank", color: "border-l-gray-700" },
      { name: "DCB Bank", color: "border-l-green-600" },
      { name: "HDFC Sales", color: "border-l-blue-600" },
      { name: "IIFL", color: "border-l-gray-800" },
      { name: "Bank of Baroda", color: "border-l-orange-500" },
      { name: "Edelweiss", color: "border-l-blue-500" },
      { name: "Federal Bank", color: "border-l-blue-600" },
      { name: "Canara Bank", color: "border-l-cyan-500" },
      { name: "Ujjivan Small Finance", color: "border-l-yellow-500" },
      { name: "DHFL", color: "border-l-red-500" },
      { name: "IndusInd Bank", color: "border-l-red-600" },
      { name: "Union Bank of India", color: "border-l-red-500" },
      { name: "State Bank of India", color: "border-l-cyan-500" },
      { name: "IDBI", color: "border-l-orange-500" },
      { name: "Punjab National Bank", color: "border-l-yellow-500" },
      { name: "Indian Bank", color: "border-l-yellow-600" },
      { name: "Bank of India", color: "border-l-orange-600" },
      { name: "Bank of Maharashtra", color: "border-l-blue-500" },
      { name: "Karnataka Bank", color: "border-l-purple-500" },
      { name: "AU Small Finance", color: "border-l-green-600" },
      { name: "Punjab & Sind Bank", color: "border-l-red-600" },
      { name: "Karur Vysya Bank", color: "border-l-gray-800" },
      { name: "HSBC", color: "border-l-red-600" },
      { name: "MoneyWide", color: "border-l-blue-500" },
      { name: "Privo", color: "border-l-blue-600" },
      { name: "Prefr", color: "border-l-green-600" },
      { name: "Bhanix Finance", color: "border-l-gray-600" },
      { name: "Piramal Finance", color: "border-l-red-500" }
    ],
    "home-loan": [
      { name: "SBI", color: "border-l-blue-600" },
      { name: "HDFC Bank", color: "border-l-blue-500" },
      { name: "ICICI Bank", color: "border-l-blue-600" },
      { name: "Axis Bank", color: "border-l-red-500" },
      { name: "LIC Housing Finance", color: "border-l-green-500" },
      { name: "PNB Housing Finance", color: "border-l-yellow-500" },
      { name: "Kotak Mahindra Bank", color: "border-l-green-600" },
      { name: "Bank of Baroda", color: "border-l-orange-500" },
      { name: "Canara Bank", color: "border-l-cyan-500" },
      { name: "Union Bank of India", color: "border-l-red-500" },
      { name: "IDFC FIRST Bank", color: "border-l-red-600" },
      { name: "IndusInd Bank", color: "border-l-red-600" },
      { name: "YES Bank", color: "border-l-red-700" },
      { name: "Federal Bank", color: "border-l-blue-600" },
      { name: "South Indian Bank", color: "border-l-purple-500" },
      { name: "Karnataka Bank", color: "border-l-purple-500" },
      { name: "City Union Bank", color: "border-l-green-500" },
      { name: "Tamilnad Mercantile Bank", color: "border-l-blue-500" },
      { name: "RBL Bank", color: "border-l-blue-600" },
      { name: "DCB Bank", color: "border-l-green-600" },
      { name: "Karur Vysya Bank", color: "border-l-gray-800" },
      { name: "Indian Bank", color: "border-l-yellow-600" },
      { name: "Indian Overseas Bank", color: "border-l-orange-600" },
      { name: "Central Bank of India", color: "border-l-blue-500" }
    ],
    "lap": [
      { name: "HDFC Bank", color: "border-l-blue-500" },
      { name: "ICICI Bank", color: "border-l-blue-600" },
      { name: "Axis Bank", color: "border-l-red-500" },
      { name: "SBI", color: "border-l-blue-600" },
      { name: "Kotak Mahindra Bank", color: "border-l-green-600" },
      { name: "YES Bank", color: "border-l-red-700" },
      { name: "IDFC FIRST Bank", color: "border-l-red-600" },
      { name: "IndusInd Bank", color: "border-l-red-600" },
      { name: "RBL Bank", color: "border-l-blue-600" },
      { name: "Federal Bank", color: "border-l-blue-600" },
      { name: "Bajaj Finserv", color: "border-l-blue-800" },
      { name: "Tata Capital", color: "border-l-blue-900" },
      { name: "IndiaBulls", color: "border-l-green-500" },
      { name: "Edelweiss", color: "border-l-blue-500" },
      { name: "L&T Finance", color: "border-l-gray-800" },
      { name: "Poonawalla Fincorp", color: "border-l-blue-700" },
      { name: "Hero FinCorp", color: "border-l-green-500" },
      { name: "Muthoot Finance", color: "border-l-red-600" },
      { name: "Manappuram Finance", color: "border-l-yellow-500" },
      { name: "IIFL", color: "border-l-gray-800" },
      { name: "Aditya Birla Capital", color: "border-l-red-600" },
      { name: "Reliance Home Finance", color: "border-l-blue-600" },
      { name: "Shriram Finance", color: "border-l-gray-700" },
      { name: "Mahindra Finance", color: "border-l-red-500" }
    ],
    "business-loan": [
      { name: "HDFC Bank", color: "border-l-blue-500" },
      { name: "ICICI Bank", color: "border-l-blue-600" },
      { name: "Axis Bank", color: "border-l-red-500" },
      { name: "SBI", color: "border-l-blue-600" },
      { name: "Kotak Mahindra Bank", color: "border-l-green-600" },
      { name: "YES Bank", color: "border-l-red-700" },
      { name: "IDFC FIRST Bank", color: "border-l-red-600" },
      { name: "IndusInd Bank", color: "border-l-red-600" },
      { name: "RBL Bank", color: "border-l-blue-600" },
      { name: "Federal Bank", color: "border-l-blue-600" },
      { name: "Bank of Baroda", color: "border-l-orange-500" },
      { name: "Punjab National Bank", color: "border-l-yellow-500" },
      { name: "Canara Bank", color: "border-l-cyan-500" },
      { name: "Union Bank of India", color: "border-l-red-500" },
      { name: "Indian Bank", color: "border-l-yellow-600" },
      { name: "Central Bank of India", color: "border-l-blue-500" },
      { name: "UCO Bank", color: "border-l-green-500" },
      { name: "Bank of India", color: "border-l-orange-600" },
      { name: "Indian Overseas Bank", color: "border-l-orange-600" },
      { name: "Punjab & Sind Bank", color: "border-l-red-600" },
      { name: "Bajaj Finserv", color: "border-l-blue-800" },
      { name: "Tata Capital", color: "border-l-blue-900" },
      { name: "L&T Finance", color: "border-l-gray-800" },
      { name: "Mahindra Finance", color: "border-l-red-500" }
    ]
  };

  const currentPartners = partnersData[activeTab as keyof typeof partnersData] || partnersData["personal-loan"];

  return (
    <section className="w-full py-16 bg-gray-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="partners-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0050B2" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#partners-grid)" />
        </svg>
      </div>

      <div className="container mx-auto max-w-[1400px] px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Our Partners
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl">
            Get in-depth knowledge about all things related to loans and your finances
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-[#003E8C] text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {currentPartners.map((partner, index) => (
            <Card 
              key={`${partner.name}-${index}`}
              className={`bg-white hover:shadow-md transition-all duration-300 hover:-translate-y-1 border-l-4 ${partner.color} group cursor-pointer`}
            >
              <CardContent className="p-4">
                <div className="text-center">
                  <h3 className="font-medium text-gray-900 text-sm group-hover:text-[#0050B2] transition-colors duration-300">
                    {partner.name}
                  </h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Connect with our trusted network of {currentPartners.length}+ financial partners
          </p>
          <button className="bg-gradient-to-r from-[#0050B2] to-[#003d8a] hover:from-[#003d8a] hover:to-[#002d66] text-white px-8 py-3 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            Get Best Offers
          </button>
        </div>
      </div>
    </section>
  );
};