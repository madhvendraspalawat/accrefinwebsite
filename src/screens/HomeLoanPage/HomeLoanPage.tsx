import React, { useState, useEffect } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Separator } from "../../components/ui/separator";
import { CheckIcon, PlayIcon, StarIcon, UserIcon, ShieldIcon, ClockIcon, FileTextIcon, CreditCardIcon, BanknoteIcon as BanknotesIcon, ChevronDownIcon, ChevronUpIcon, TrendingUpIcon, ZapIcon, GlobeIcon, LockIcon, HomeIcon, MapPinIcon, CalculatorIcon, CreditCard } from "lucide-react";

export const HomeLoanPage = (): JSX.Element => {
  const [loanAmount, setLoanAmount] = useState(3000000);
  const [tenure, setTenure] = useState(240);
  const [interestRate, setInterestRate] = useState(8.5);
  const [activeTab, setActiveTab] = useState("overview");
  const [isTabSticky, setIsTabSticky] = useState(false);
  const [expandedDoc, setExpandedDoc] = useState<string | null>(null);

  // Sticky tab navigation effect
  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById('hero-section');
      if (heroSection) {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        setIsTabSticky(window.scrollY > heroBottom - 100);
      }

      // Update active tab based on scroll position
      const sections = ['overview', 'features', 'eligibility', 'documents', 'calculator', 'fees', 'faqs'];
      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveTab(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate EMI with proper formula
  const calculateEMI = () => {
    const principal = loanAmount;
    const rate = interestRate / 100 / 12;
    const time = tenure;
    
    if (rate === 0) {
      return principal / time;
    }
    
    const emi = (principal * rate * Math.pow(1 + rate, time)) / (Math.pow(1 + rate, time) - 1);
    return Math.round(emi);
  };

  const emi = calculateEMI();
  const totalAmount = emi * tenure;
  const totalInterest = totalAmount - loanAmount;

  // Smooth scroll to section
  const scrollToSection = (sectionId: string) => {
    setActiveTab(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = isTabSticky ? 80 : 0;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  // Tab navigation items
  const tabItems = [
    { id: "overview", label: "Overview" },
    { id: "features", label: "Features" },
    { id: "eligibility", label: "Eligibility" },
    { id: "documents", label: "Documents" },
    { id: "calculator", label: "EMI Calculator" },
    { id: "fees", label: "Fees & Charges" },
    { id: "faqs", label: "FAQs" }
  ];

  // Why Accrefin features for home loans
  const whyAccrefinFeatures = [
    {
      icon: <ZapIcon className="w-6 h-6" />,
      title: "Quick Home Loan Approval",
      subtitle: "Get approved in 72 hours with minimal documentation",
      iconColor: "text-[#0050B2]",
      bgColor: "bg-blue-50/50"
    },
    {
      icon: <TrendingUpIcon className="w-6 h-6" />,
      title: "Low Interest from 6.5%",
      subtitle: "Competitive rates for home purchase and construction",
      iconColor: "text-[#0050B2]",
      bgColor: "bg-blue-50/50"
    },
    {
      icon: <HomeIcon className="w-6 h-6" />,
      title: "All Property Types",
      subtitle: "Finance apartments, villas, plots, and commercial properties",
      iconColor: "text-[#0050B2]",
      bgColor: "bg-blue-50/50"
    },
    {
      icon: <LockIcon className="w-6 h-6" />,
      title: "100% Digital Process",
      subtitle: "Complete paperless journey from application to disbursal",
      iconColor: "text-[#0050B2]",
      bgColor: "bg-blue-50/50"
    }
  ];

  // Home loan features
  const homeLoanFeatures = [
    {
      icon: <HomeIcon className="w-8 h-8" />,
      title: "All Property Types",
      description: "Finance ready homes, under-construction, plots, and commercial properties",
      bgColor: "bg-blue-50"
    },
    {
      icon: <CalculatorIcon className="w-8 h-8" />,
      title: "Flexible Tenure",
      description: "Choose repayment tenure from 5 to 30 years as per your convenience",
      bgColor: "bg-green-50"
    },
    {
      icon: <ShieldIcon className="w-8 h-8" />,
      title: "Property Insurance",
      description: "Comprehensive property insurance options available with your loan",
      bgColor: "bg-purple-50"
    },
    {
      icon: <CheckIcon className="w-8 h-8" />,
      title: "Tax Benefits",
      description: "Save up to ₹3.5 lakh annually under Sections 80C and 24(b)",
      bgColor: "bg-orange-50"
    }
  ];

  // Bank offers data for home loans
  const bankOffers = [
    {
      bank: "SBI",
      logo: "https://logos-world.net/wp-content/uploads/2021/02/SBI-Logo.png",
      interestRate: "6.70% - 9.65%",
      processingFee: "Up to 0.35%",
      loanAmount: "₹1L - ₹5Cr",
      features: ["Doorstep Service", "Quick Approval"],
      rating: 4.4,
      highlight: "Most Popular"
    },
    {
      bank: "HDFC Bank",
      logo: "https://logos-world.net/wp-content/uploads/2021/02/HDFC-Bank-Logo.png",
      interestRate: "6.75% - 9.50%",
      processingFee: "Up to 0.50%",
      loanAmount: "₹1L - ₹5Cr",
      features: ["Digital Process", "Pre-approved Offers"],
      rating: 4.3,
      highlight: "Best Rate"
    },
    {
      bank: "ICICI Bank",
      logo: "https://logos-world.net/wp-content/uploads/2020/12/ICICI-Bank-Logo.png",
      interestRate: "6.90% - 10.00%",
      processingFee: "Up to 1.00%",
      loanAmount: "₹1L - ₹3Cr",
      features: ["Online Application", "Balance Transfer"],
      rating: 4.2,
      highlight: "Fast Processing"
    }
  ];

  // Eligibility criteria for home loans
  const eligibilityCriteria = [
    { criteria: "Age", requirement: "21-65 years for salaried, up to 70 for self-employed", icon: "👤" },
    { criteria: "Monthly Income", requirement: "Minimum ₹25,000 for salaried", icon: "💰" },
    { criteria: "Employment", requirement: "Minimum 2 years total, 1 year current job", icon: "💼" },
    { criteria: "Credit Score", requirement: "750+ for best rates, 650+ minimum", icon: "📊" },
    { criteria: "Debt-to-Income", requirement: "Total EMIs should not exceed 50% of income", icon: "⚖️" },
    { criteria: "Down Payment", requirement: "10-20% of property value", icon: "🏦" }
  ];

  // Required documents for home loans
  const requiredDocs = [
    {
      category: "Identity & Address Proof",
      icon: "📄",
      docs: [
        "Aadhaar Card",
        "PAN Card", 
        "Passport",
        "Voter ID",
        "Driving License",
        "Utility Bills"
      ]
    },
    {
      category: "Income Proof",
      icon: "💰",
      docs: [
        "Salary slips (last 3 months)",
        "Form 16",
        "IT Returns (last 2 years)",
        "Bank Statements (last 6 months)",
        "Employment Certificate",
        "Promotion/Increment Letter"
      ]
    },
    {
      category: "Property Documents",
      icon: "🏠",
      docs: [
        "Sale Agreement/Allotment Letter",
        "Property Card/7/12 Extract",
        "Approved Building Plan",
        "NOC from Builder/Society",
        "Property Tax Receipts",
        "Occupancy Certificate"
      ]
    },
    {
      category: "Additional Documents",
      icon: "📋",
      docs: [
        "Passport Size Photographs",
        "Property Valuation Report",
        "Legal Verification Report",
        "Title Deed/Chain of Documents",
        "Insurance Documents",
        "Co-applicant Documents (if any)"
      ]
    }
  ];

  // Processing fees for home loans
  const processingFees = [
    { particular: "Processing Fees", charges: "0.25% to 1% of loan amount + GST" },
    { particular: "Administrative Charges", charges: "₹2,000 to ₹10,000 + GST" },
    { particular: "Technical Evaluation", charges: "₹2,500 to ₹7,500 + GST" },
    { particular: "Legal Charges", charges: "₹3,000 to ₹10,000 + GST" },
    { particular: "Valuation Charges", charges: "₹2,000 to ₹5,000 + GST" },
    { particular: "Prepayment Charges", charges: "Usually Nil for floating rate loans" },
    { particular: "Penal Interest", charges: "2% per month on overdue amount" }
  ];

  // Home loan FAQs
  const faqs = [
    {
      question: "What is the maximum loan amount I can get for a home loan?",
      answer: "Home loan amounts typically range from ₹1 lakh to ₹5 crores, depending on your income, credit score, and property value. Most lenders finance up to 80-90% of the property's market value or agreement value, whichever is lower."
    },
    {
      question: "What is the minimum down payment required?",
      answer: "The minimum down payment is usually 10-20% of the property value. A higher down payment can help you get better interest rates, reduce your EMI burden, and eliminate the need for mortgage insurance."
    },
    {
      question: "How long does it take to get home loan approval?",
      answer: "With complete documentation and property verification, home loan approval typically takes 7-15 working days. Pre-approved loans can be processed faster, sometimes within 72 hours."
    },
    {
      question: "Can I get tax benefits on my home loan?",
      answer: "Yes, you can claim tax deductions under Section 80C (up to ₹1.5 lakh for principal repayment) and Section 24(b) (up to ₹2 lakh for interest payment). First-time homebuyers get an additional ₹50,000 deduction under Section 80EEA."
    },
    {
      question: "What happens during property verification?",
      answer: "Banks conduct both technical and legal verification of the property. Technical verification assesses the property's condition and market value, while legal verification ensures clear title, proper approvals, and compliance with local regulations."
    },
    {
      question: "Can I prepay my home loan without penalties?",
      answer: "Most banks allow prepayment of floating rate home loans without any charges. For fixed rate loans, prepayment charges of 2-3% may apply. Prepayment significantly reduces your total interest burden."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Enhanced Hero Section */}
      <section id="hero-section" className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-16 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0050B2" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grid)" />
          </svg>
        </div>

        <div className="container mx-auto max-w-7xl px-4 relative z-10">
          {/* Breadcrumb */}
          <div className="mb-8">
            <nav className="flex items-center space-x-2 text-sm">
              <a href="/" className="text-blue-600 hover:text-blue-800 transition-colors">Home</a>
              <span className="text-gray-400">/</span>
              <span className="text-gray-600">Home Loan</span>
            </nav>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
                  <span className="text-gray-900">Turn Your Dream Home into</span>
                  <br />
                  <span className="bg-gradient-to-r from-[#0050B2] to-[#003d8a] bg-clip-text text-transparent">
                    Reality
                  </span>
                </h1>
                
                <p className="text-xl text-gray-600 leading-relaxed mb-8">
                  Get instant home loan approval with interest rates starting from 6.5% p.a. 
                  Finance your dream home with flexible repayment options up to 30 years.
                </p>
              </div>

              {/* Feature Icons */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-3 border border-gray-100">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <ClockIcon className="w-5 h-5 text-blue-600" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm">Quick Approval</h3>
                  <p className="text-xs text-gray-600 mt-1">Get approved in 72 hours</p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-3 border border-gray-100">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <HomeIcon className="w-5 h-5 text-green-600" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm">All Property Types</h3>
                  <p className="text-xs text-gray-600 mt-1">Ready, under-construction, plots</p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-3 border border-gray-100">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                      <span className="text-xl">💰</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm">Low Interest Rates</h3>
                  <p className="text-xs text-gray-600 mt-1">Starting from 6.5% p.a.</p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-3 border border-gray-100">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <span className="text-xl">📄</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm">Tax Benefits</h3>
                  <p className="text-xs text-gray-600 mt-1">Save up to ₹3.5L annually</p>
                </div>
              </div>

              {/* Last Updated */}
              <div className="text-sm text-gray-500 italic">
                Last updated: 13 June, 2025
              </div>
            </div>

            {/* Right Content - Application Form */}
            <div className="lg:pl-8">
              <Card className="bg-white shadow-2xl border border-gray-100 rounded-2xl overflow-hidden max-w-md mx-auto">
                {/* Card Header */}
                <div className="bg-gradient-to-r from-[#1e3a8a] to-[#1e40af] px-8 py-4">
                  <h3 className="text-xl font-bold text-white text-center">
                    Check <span className="font-normal">Home Loan Offers</span> Online
                  </h3>
                </div>

                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div>
                      <Input 
                        placeholder="Full Name" 
                        className="h-12 text-base border-2 border-gray-200 focus:border-[#1e3a8a] rounded-xl bg-gray-50"
                      />
                    </div>
                    
                    <div>
                      <Input 
                        placeholder="Phone Number" 
                        className="h-12 text-base border-2 border-gray-200 focus:border-[#1e3a8a] rounded-xl bg-gray-50"
                      />
                    </div>

                    <div>
                      <select className="w-full h-12 p-3 border-2 border-gray-200 focus:border-[#1e3a8a] rounded-xl text-base bg-gray-50">
                        <option>Property Type</option>
                        <option>Ready to Move</option>
                        <option>Under Construction</option>
                        <option>Plot/Land</option>
                        <option>Commercial Property</option>
                      </select>
                    </div>

                    <div>
                      <select className="w-full h-12 p-3 border-2 border-gray-200 focus:border-[#1e3a8a] rounded-xl text-base bg-gray-50">
                        <option>Employment Type</option>
                        <option>Salaried</option>
                        <option>Self Employed</option>
                        <option>Professional</option>
                      </select>
                    </div>
                    
                    <div className="text-center text-sm text-gray-500">
                      Don't worry, this will not affect your credit score.
                    </div>

                    <div className="text-xs text-gray-500 leading-relaxed">
                      By submitting this form, you have read and agree to the{" "}
                      <a href="#" className="text-blue-600 hover:underline">Credit Report Terms of Use</a>,{" "}
                      <a href="#" className="text-blue-600 hover:underline">Terms of Use</a> &{" "}
                      <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
                    </div>

                    <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 text-base font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2">
                      Apply Now
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Trust Indicators Section */}
          <div className="mt-16 pt-12 border-t border-gray-200 bg-white rounded-2xl p-8 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
              {/* Trust Badge */}
              <div className="lg:col-span-1">
                <div className="flex items-center gap-3 bg-gray-50 rounded-2xl p-4 shadow-md border border-gray-100">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.2 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">We are India's</div>
                    <div className="text-sm font-bold text-gray-900">Most Trusted Platform</div>
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="lg:col-span-1 text-center">
                <div className="text-4xl font-bold text-gray-900 mb-1">4.2<span className="text-2xl text-gray-500">/5</span></div>
                <div className="flex justify-center mb-2">
                  {[...Array(4)].map((_, i) => (
                    <StarIcon key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                  <StarIcon className="w-5 h-5 text-gray-300 fill-current" />
                </div>
              </div>

              {/* Stats */}
              <div className="lg:col-span-3 grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-1">10M+</div>
                  <div className="text-sm text-gray-500 italic">Happy Homeowners</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-1">65+</div>
                  <div className="text-sm text-gray-500 italic">Lending Partners</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-1">800+</div>
                  <div className="text-sm text-gray-500 italic">Cities across India</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Tab Navigation */}
      <div className={`${isTabSticky ? 'fixed top-0 left-0 right-0 z-50 shadow-lg' : 'relative'} bg-white border-b border-gray-200 transition-all duration-300`}>
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-center">
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
              {tabItems.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => scrollToSection(tab.id)}
                  className={`px-6 py-3 text-sm font-medium rounded-lg transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-[#0050B2] text-white shadow-lg'
                      : 'text-gray-600 hover:text-[#0050B2] hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <section id="overview" className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Accrefin for Your Home Loan?
            </h2>
            <p className="text-xl text-gray-600">
              Experience the future of home financing with our advanced technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyAccrefinFeatures.map((feature, index) => (
              <Card 
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100/50 bg-white/80 backdrop-blur-sm relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#0050B2]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <CardContent className="p-6 text-center relative z-10">
                  <div className={`w-14 h-14 ${feature.bgColor} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300 border border-[#0050B2]/10`}>
                    <div className={feature.iconColor}>
                      {feature.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#0050B2] transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {feature.subtitle}
                  </p>
                  
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-6 h-0.5 bg-[#0050B2] mx-auto rounded-full"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Home Loan Features & Benefits
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive features designed for your homeownership journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {homeLoanFeatures.map((feature, index) => (
              <Card 
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white"
              >
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-gray-700">
                      {feature.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#0050B2] transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Eligibility Section */}
      <section id="eligibility" className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Home Loan Eligibility Criteria
            </h2>
            <p className="text-xl text-gray-600">
              Check if you meet our eligibility requirements
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* Left Side - Eligibility Criteria */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {eligibilityCriteria.map((item, index) => (
                  <div 
                    key={index}
                    className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                  >
                    <div className="flex items-start gap-5">
                      <div className="w-12 h-12 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                        {item.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 mb-2 group-hover:text-[#0050B2] transition-colors duration-300 text-base">
                          {item.criteria}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {item.requirement}
                        </p>
                      </div>
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <CheckIcon className="w-4 h-4 text-green-600" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Home Loan Journey */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 sticky top-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">
                  Your Home Loan Journey
                </h3>
                
                <div className="space-y-4">
                  {[
                    { 
                      step: "1", 
                      title: "Check Eligibility", 
                      desc: "Verify your income and credit requirements"
                    },
                    { 
                      step: "2", 
                      title: "Property Selection", 
                      desc: "Choose your dream property"
                    },
                    { 
                      step: "3", 
                      title: "Submit Application", 
                      desc: "Apply with property and income documents"
                    },
                    { 
                      step: "4", 
                      title: "Get Approved", 
                      desc: "Receive approval after verification"
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-4 group">
                      <div className="w-8 h-8 bg-[#0050B2] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md group-hover:scale-110 transition-transform duration-300">
                        {item.step}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-1 group-hover:text-[#0050B2] transition-colors duration-300 text-sm">
                          {item.title}
                        </h4>
                        <p className="text-xs text-gray-600 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100">
                  <button className="w-full bg-gradient-to-r from-[#0050B2] to-[#003d8a] hover:from-[#003d8a] hover:to-[#002d66] text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-300 hover:shadow-lg text-sm">
                    Start Your Application
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Documents Section with Accordion */}
      <section id="documents" className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Documents Required for Home Loan
            </h2>
            <p className="text-xl text-gray-600">
              Keep these documents ready for quick approval
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {requiredDocs.map((doc, index) => (
                <Card key={index} className="border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-0">
                    <button
                      onClick={() => setExpandedDoc(expandedDoc === doc.category ? null : doc.category)}
                      className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-2xl">{doc.icon}</span>
                        <h3 className="text-lg font-semibold text-gray-900">{doc.category}</h3>
                      </div>
                      {expandedDoc === doc.category ? (
                        <ChevronUpIcon className="w-5 h-5 text-gray-500 flex-shrink-0" />
                      ) : (
                        <ChevronDownIcon className="w-5 h-5 text-gray-500 flex-shrink-0" />
                      )}
                    </button>
                    
                    {expandedDoc === doc.category && (
                      <div className="px-6 pb-6 border-t border-gray-100">
                        <div className="grid grid-cols-1 gap-3 mt-4">
                          {doc.docs.map((document, idx) => (
                            <div key={idx} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                              <CheckIcon className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-gray-700">{document}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced EMI Calculator */}
      <section id="calculator" className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Home Loan EMI Calculator
            </h2>
            <p className="text-xl text-gray-600">
              Calculate your monthly EMI and plan your home purchase
            </p>
          </div>
          
          <Card className="max-w-6xl mx-auto shadow-2xl border-0">
            <CardContent className="p-8 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Calculator Inputs */}
                <div className="space-y-8">
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-lg font-semibold text-gray-900">Loan Amount</label>
                      <div className="bg-[#0050B2] text-white px-4 py-2 rounded-lg font-bold">
                        ₹{(loanAmount/100000).toFixed(1)}L
                      </div>
                    </div>
                    <input 
                      type="range" 
                      min="100000" 
                      max="50000000" 
                      step="100000"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-sm text-gray-500 mt-2">
                      <span>₹1L</span>
                      <span>₹5Cr</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-lg font-semibold text-gray-900">Tenure</label>
                      <div className="bg-[#0050B2] text-white px-4 py-2 rounded-lg font-bold">
                        {tenure} Months
                      </div>
                    </div>
                    <input 
                      type="range" 
                      min="60" 
                      max="360" 
                      value={tenure}
                      onChange={(e) => setTenure(Number(e.target.value))}
                      className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-sm text-gray-500 mt-2">
                      <span>60 Months</span>
                      <span>360 Months</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-lg font-semibold text-gray-900">Interest Rate</label>
                      <div className="bg-[#0050B2] text-white px-4 py-2 rounded-lg font-bold">
                        {interestRate}%
                      </div>
                    </div>
                    <input 
                      type="range" 
                      min="6.5" 
                      max="15" 
                      step="0.1"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-sm text-gray-500 mt-2">
                      <span>6.5%</span>
                      <span>15%</span>
                    </div>
                  </div>
                </div>

                {/* EMI Results */}
                <div className="space-y-6">
                  {/* Monthly EMI Display */}
                  <div className="bg-gradient-to-r from-[#0050B2] to-[#003d8a] rounded-2xl p-8 text-white text-center">
                    <h3 className="text-lg font-semibold mb-2 opacity-90">Monthly EMI</h3>
                    <div className="text-4xl font-bold mb-4">
                      ₹{emi.toLocaleString()}
                    </div>
                    <Button className="bg-white text-[#0050B2] hover:bg-gray-100 font-semibold px-8 py-3 rounded-xl transition-all duration-300">
                      Apply with This Plan
                    </Button>
                  </div>

                  {/* Breakdown */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                      <span className="text-gray-600">Principal Amount</span>
                      <span className="font-bold text-gray-900">₹{loanAmount.toLocaleString()}</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                      <span className="text-gray-600">Total Interest</span>
                      <span className="font-bold text-gray-900">₹{totalInterest.toLocaleString()}</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                      <span className="text-green-700 font-semibold">Total Payable</span>
                      <span className="font-bold text-green-700 text-lg">₹{totalAmount.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Tax Benefits Note */}
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-800 mb-2">Tax Benefits</h4>
                    <p className="text-sm text-blue-700">
                      Save up to ₹3.5 lakh annually under Sections 80C and 24(b). 
                      First-time buyers get additional ₹50,000 under Section 80EEA.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Enhanced Bank Offers Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Best Home Loan Offers
            </h2>
            <p className="text-xl text-gray-600">
              Compare and choose from top lenders
            </p>
          </div>

          <div className="space-y-6">
            {bankOffers.map((offer, index) => (
              <Card key={index} className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                <CardContent className="p-6 text-center">
                  <div className="grid grid-cols-1 lg:grid-cols-6 gap-6 items-center">
                    {/* Bank Info */}
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                        <span className="font-bold text-gray-600">{offer.bank.charAt(0)}</span>
                      </div>
                      <div>
                        <div className="font-bold text-gray-900">{offer.bank}</div>
                        <div className="flex items-center gap-1">
                          <StarIcon className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-600">{offer.rating}</span>
                        </div>
                        {offer.highlight && (
                          <Badge className="mt-1 bg-green-100 text-green-700 text-xs">
                            {offer.highlight}
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Interest Rate */}
                    <div className="text-center">
                      <div className="text-sm text-gray-500 mb-1">Interest Rate</div>
                      <div className="font-bold text-gray-900">{offer.interestRate}</div>
                    </div>

                    {/* Processing Fee */}
                    <div className="text-center">
                      <div className="text-sm text-gray-500 mb-1">Processing Fee</div>
                      <div className="font-bold text-gray-900">{offer.processingFee}</div>
                    </div>

                    {/* Loan Amount */}
                    <div className="text-center">
                      <div className="text-sm text-gray-500 mb-1">Loan Amount</div>
                      <div className="font-bold text-gray-900">{offer.loanAmount}</div>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                      {offer.features.map((feature, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs bg-blue-50 text-blue-700">
                          {feature}
                        </Badge>
                      ))}
                    </div>

                    {/* Apply Button */}
                    <div>
                      <Button className="w-full bg-gradient-to-r from-[#0050B2] to-[#003d8a] hover:from-[#003d8a] hover:to-[#002d66] text-white font-semibold py-3 rounded-xl transition-all duration-300">
                        Apply Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Fees & Charges Section */}
      <section id="fees" className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Home Loan Processing Fees and Charges
            </h2>
            <p className="text-xl text-gray-600">
              Transparent pricing with no hidden costs
            </p>
          </div>

          <Card className="max-w-5xl mx-auto shadow-xl border-0">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-[#0050B2] to-[#003d8a] text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">Particulars</th>
                      <th className="px-6 py-4 text-left font-semibold">Charges</th>
                    </tr>
                  </thead>
                  <tbody>
                    {processingFees.map((fee, index) => (
                      <tr key={index} className={`border-b border-gray-100 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors duration-200`}>
                        <td className="px-6 py-4 font-medium text-gray-900">{fee.particular}</td>
                        <td className="px-6 py-4 text-gray-700 whitespace-pre-line">{fee.charges}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Enhanced FAQs Section */}
      <section id="faqs" className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Get answers to common questions about home loans
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-0">
                  <button
                    onClick={() => setExpandedDoc(expandedDoc === `faq-${index}` ? null : `faq-${index}`)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                    {expandedDoc === `faq-${index}` ? (
                      <ChevronUpIcon className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    ) : (
                      <ChevronDownIcon className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    )}
                  </button>
                  
                  {expandedDoc === `faq-${index}` && (
                    <div className="px-6 pb-6 border-t border-gray-100">
                      <p className="text-gray-700 leading-relaxed mt-4">{faq.answer}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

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
          background: linear-gradient(to right, #0050B2 0%, #0050B2 var(--value, 0%), #e5e7eb var(--value, 0%), #e5e7eb 100%);
          border-radius: 6px;
          height: 12px;
        }

        .slider::-moz-range-track {
          background: #0050B2;
          border-radius: 6px;
          height: 12px;
        }
      `}</style>
    </div>
  );
};