import React, { useState, useEffect } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Separator } from "../../components/ui/separator";
import { CheckIcon, PlayIcon, StarIcon, UserIcon, ShieldIcon, ClockIcon, FileTextIcon, CreditCardIcon, BanknoteIcon as BanknotesIcon, ChevronDownIcon, ChevronUpIcon, TrendingUpIcon, ZapIcon, GlobeIcon, LockIcon, BuildingIcon, BarChart3Icon, UsersIcon } from "lucide-react";

export const PersonalLoanPage = (): JSX.Element => {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [tenure, setTenure] = useState(36);
  const [interestRate, setInterestRate] = useState(10.5);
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

  // Why Accrefin features for personal loans
  const whyAccrefinFeatures = [
    {
      icon: <ZapIcon className="w-6 h-6" />,
      title: "Instant Online Approval",
      subtitle: "Get approved in minutes with our AI-powered system",
      iconColor: "text-[#0050B2]",
      bgColor: "bg-blue-50/50"
    },
    {
      icon: <TrendingUpIcon className="w-6 h-6" />,
      title: "Low Interest from 10.25%",
      subtitle: "Competitive rates from top banks and NBFCs",
      iconColor: "text-[#0050B2]",
      bgColor: "bg-blue-50/50"
    },
    {
      icon: <GlobeIcon className="w-6 h-6" />,
      title: "Compare 50+ Bank Offers",
      subtitle: "Find the best deal from our extensive network",
      iconColor: "text-[#0050B2]",
      bgColor: "bg-blue-50/50"
    },
    {
      icon: <LockIcon className="w-6 h-6" />,
      title: "100% Paperless Process",
      subtitle: "Complete digital journey from application to disbursal",
      iconColor: "text-[#0050B2]",
      bgColor: "bg-blue-50/50"
    }
  ];

  // Personal loan use cases
  const personalUseCases = [
    { emoji: "🏥", title: "Medical Emergency", description: "Cover unexpected medical expenses" },
    { emoji: "🎓", title: "Education", description: "Fund your higher education dreams" },
    { emoji: "🛠️", title: "Home Renovation", description: "Upgrade and beautify your home" },
    { emoji: "💳", title: "Credit Card Payoff", description: "Consolidate high-interest debt" },
    { emoji: "💍", title: "Wedding", description: "Make your special day memorable" },
    { emoji: "✈️", title: "Travel", description: "Explore the world with ease" }
  ];

  // Bank offers data for personal loans
  const bankOffers = [
    {
      bank: "HDFC Bank",
      logo: "/image-1.png",
      interestRate: "10.50% - 24.00%",
      processingFee: "Up to 2.50%",
      loanAmount: "₹50K - ₹40L",
      features: ["Instant Approval", "Minimal Documentation"],
      rating: 4.2,
      highlight: "Most Popular"
    },
    {
      bank: "ICICI Bank",
      logo: "/image-2.png",
      interestRate: "10.75% - 19.00%",
      processingFee: "Up to 2.25%",
      loanAmount: "₹50K - ₹25L",
      features: ["Quick Disbursal", "Flexible Tenure"],
      rating: 4.1,
      highlight: "Best Rate"
    },
    {
      bank: "Kotak Mahindra Bank",
      logo: "/image-3.png",
      interestRate: "10.99% - 20.00%",
      processingFee: "Up to 3.00%",
      loanAmount: "₹50K - ₹30L",
      features: ["Digital Process", "Competitive Rates"],
      rating: 4.0,
      highlight: "Quick Approval"
    }
  ];

  // Personal loan eligibility criteria
  const eligibilityCriteria = [
    { criteria: "Age", requirement: "21-60 years", icon: "👤" },
    { criteria: "Monthly Income", requirement: "Minimum ₹15,000 for salaried", icon: "💰" },
    { criteria: "Employment", requirement: "Minimum 1 year in current job", icon: "💼" },
    { criteria: "Credit Score", requirement: "650+ for better rates", icon: "📊" },
    { criteria: "Work Experience", requirement: "Minimum 2 years total experience", icon: "⏱️" },
    { criteria: "Residence", requirement: "Indian citizen with valid address", icon: "🏠" }
  ];

  // Required documents for personal loans
  const requiredDocs = [
    {
      category: "Identity Proof",
      icon: "📄",
      docs: ["Aadhaar Card", "PAN Card", "Passport", "Voter ID", "Driving License"]
    },
    {
      category: "Address Proof",
      icon: "🏠",
      docs: ["Aadhaar Card", "Passport", "Utility Bills", "Rent Agreement"]
    },
    {
      category: "Income Proof",
      icon: "💰",
      docs: ["Salary slips (last 3 months)", "Form 16", "IT Returns", "Bank Statements"]
    },
    {
      category: "Employment Proof",
      icon: "💼",
      docs: ["Employment Certificate", "Offer Letter", "Experience Certificate"]
    }
  ];

  // Processing fees for personal loans
  const processingFees = [
    { particular: "Loan Processing Fees", charges: "0.5% to 4% of loan amount" },
    { particular: "Prepayment/Foreclosure Charges", charges: "For Floating Rate: Nil\nFor Fixed Rate: Usually around 2% - 5% on the principal outstanding" },
    { particular: "Loan Cancellation", charges: "Usually around Rs 3000" },
    { particular: "Stamp Duty Charges", charges: "As per actuals" },
    { particular: "Legal Fees", charges: "As per actuals" },
    { particular: "Penal Charges", charges: "Usually at 2% per month; 24% p.a." },
    { particular: "EMI/Cheque Bounce", charges: "Around Rs 400 per bounce" }
  ];

  // Personal loan FAQs
  const faqs = [
    {
      question: "What is the minimum salary requirement for a personal loan?",
      answer: "The minimum salary requirement varies by lender, but typically ranges from ₹15,000 to ₹25,000 per month for salaried employees. Self-employed individuals usually need a minimum annual income of ₹2-3 lakhs."
    },
    {
      question: "Can I prepay my personal loan without penalty?",
      answer: "Most banks allow prepayment of personal loans without penalty for floating rate loans. However, fixed rate loans may have prepayment charges of 2-5% of the outstanding principal amount."
    },
    {
      question: "How is the interest rate determined for personal loans?",
      answer: "Interest rates are determined based on factors like your credit score, income, employment history, existing debt obligations, and your relationship with the lender. Higher credit scores typically qualify for lower interest rates."
    },
    {
      question: "What happens if I miss an EMI payment?",
      answer: "Missing EMI payments can result in late payment charges, negative impact on your credit score, and potential legal action. It's important to contact your lender immediately if you're facing payment difficulties."
    },
    {
      question: "Can I get a personal loan with a low credit score?",
      answer: "While it's possible to get a personal loan with a low credit score, you may face higher interest rates and stricter terms. Some lenders specialize in loans for people with poor credit, but rates can be significantly higher."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Enhanced Hero Section */}
      <section id="hero-section" className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8 lg:py-12 relative overflow-hidden">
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
          <div className="mb-8 mt-4">
            <nav className="flex items-center space-x-3 text-sm">
              <a href="/" className="text-blue-600 hover:text-blue-800 transition-colors">Home</a>
              <span className="text-gray-400 px-1">/</span>
              <span className="text-gray-600">Personal Loan</span>
            </nav>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start mt-6">
            {/* Left Content */}
            <div className="space-y-6 mt-9">
              <div>
                <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                  Personal <span className="text-gray-600">Loan</span>
                </h1>
                <p className="text-lg lg:text-xl text-gray-600 leading-relaxed mb-8">
                  Get a personal loan of up to Rs 40 lakh at an interest rate starting from 10.25% p.a. for the 
                  tenures of up to 7 years. Quick approval with minimal documentation from 50+ partner lenders.
                </p>
              </div>

              {/* Feature Icons */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
                <div className="text-center">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-2 border border-gray-100">
                    <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center">
                      <ClockIcon className="w-4 h-4 text-blue-600" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 text-xs">Quick Approval</h3>
                  <p className="text-xs text-gray-600 mt-1 hidden lg:block">Get approved in minutes</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-2 border border-gray-100">
                    <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center">
                      <span className="text-xl">🏦</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 text-xs">No Collateral</h3>
                  <p className="text-xs text-gray-600 mt-1 hidden lg:block">No security deposit required</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-2 border border-gray-100">
                    <div className="w-6 h-6 bg-orange-100 rounded-lg flex items-center justify-center">
                      <span className="text-xl">🧾</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 text-xs">Pre-Approved Offers</h3>
                  <p className="text-xs text-gray-600 mt-1 hidden lg:block">Custom offers for you</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-2 border border-gray-100">
                    <div className="w-6 h-6 bg-purple-100 rounded-lg flex items-center justify-center">
                      <span className="text-xl">🧑‍💻</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 text-xs">Dedicated Support</h3>
                  <p className="text-xs text-gray-600 mt-1 hidden lg:block">Human assistance</p>
                </div>
              </div>

            </div>

            {/* Right Content - Application Form */}
            <div className="lg:pl-8 flex justify-center lg:justify-end mt-4">
              <Card className="bg-white shadow-xl border border-gray-100 rounded-xl overflow-hidden w-full max-w-md">
                {/* Card Header */}
                <div className="bg-gradient-to-r from-[#1e3a8a] to-[#1e40af] px-6 py-3">
                  <h3 className="text-lg font-bold text-white text-center">
                    Check <span className="font-normal">Personal Loan Offers</span> Online
                  </h3>
                </div>

                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <Input 
                        placeholder="Full Name" 
                        className="h-12 text-base border-2 border-gray-200 focus:border-[#1e3a8a] rounded-lg bg-gray-50"
                      />
                    </div>
                    
                    <div>
                      <Input 
                        placeholder="Phone Number" 
                        className="h-12 text-base border-2 border-gray-200 focus:border-[#1e3a8a] rounded-lg bg-gray-50"
                      />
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

                    <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 text-base font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2">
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
          <div className="mt-12 pt-8 border-t border-gray-200 bg-white rounded-xl p-6 shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-center">
              {/* Trust Badge */}
              <div className="lg:col-span-1">
                <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 shadow-sm border border-gray-100">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                <div className="text-3xl font-bold text-gray-900 mb-1">4.8<span className="text-xl text-gray-500">/5</span></div>
                <div className="flex justify-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="lg:col-span-3 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">10M+</div>
                  <div className="text-sm text-gray-500 italic">Happy Borrowers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">50+</div>
                  <div className="text-sm text-gray-500 italic">Bank Partners</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">24hrs</div>
                  <div className="text-sm text-gray-500 italic">Quick Disbursal</div>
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

      {/* Enhanced Bank Offers Section - Now 2nd position */}
      <section id="overview" className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Best Personal Loan Offers
            </h2>
            <p className="text-xl text-gray-600">
              Compare and choose from top personal loan lenders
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

      {/* Personal Loan Use Cases - New dedicated section */}
      <section id="features" className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Personal Loan Features & Benefits
            </h2>
            <p className="text-xl text-gray-600">
              Flexible funding for all your personal needs
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {personalUseCases.map((useCase, index) => (
              <Card 
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 bg-white"
              >
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {useCase.emoji}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 group-hover:text-[#0050B2] transition-colors duration-300">
                    {useCase.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {useCase.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced EMI Calculator - Moved before eligibility */}
      <section id="calculator" className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Personal Loan EMI Calculator
            </h2>
            <p className="text-xl text-gray-600">
              Calculate your monthly EMI and plan your finances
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
                      min="50000" 
                      max="4000000" 
                      step="50000"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-sm text-gray-500 mt-2">
                      <span>₹50K</span>
                      <span>₹40L</span>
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
                      min="12" 
                      max="84" 
                      value={tenure}
                      onChange={(e) => setTenure(Number(e.target.value))}
                      className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-sm text-gray-500 mt-2">
                      <span>12 Months</span>
                      <span>84 Months</span>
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
                      min="10.5" 
                      max="24" 
                      step="0.1"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-sm text-gray-500 mt-2">
                      <span>10.5%</span>
                      <span>24%</span>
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
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Enhanced Eligibility Section */}
      <section id="eligibility" className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Personal Loan Eligibility Criteria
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

            {/* Right Side - Personal Loan Journey */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 sticky top-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">
                  Your Personal Loan Journey
                </h3>
                
                <div className="space-y-4">
                  {[
                    { 
                      step: "1", 
                      title: "Check Eligibility", 
                      desc: "Verify your requirements"
                    },
                    { 
                      step: "2", 
                      title: "Submit Application", 
                      desc: "Fill out the loan form"
                    },
                    { 
                      step: "3", 
                      title: "Document Upload", 
                      desc: "Upload required documents"
                    },
                    { 
                      step: "4", 
                      title: "Instant Approval", 
                      desc: "Get approved in minutes"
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

                {/* CTA Button */}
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
              Documents Required for Personal Loan
            </h2>
            <p className="text-xl text-gray-600">
              Applicants usually require the following documents for processing personal loan applications.
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <Card className="shadow-xl border-0">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-blue-50">
                        <th className="px-6 py-4 text-left font-semibold text-white border-b border-gray-200" style={{backgroundColor: '#0050B2'}}>
                          Requirements
                        </th>
                        <th className="px-6 py-4 text-left font-semibold text-white border-b border-gray-200" style={{backgroundColor: '#0050B2'}}>
                          Salaried/Self-employed
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-100">
                        <td className="px-6 py-4 font-medium text-gray-900 bg-gray-50">
                          Proof of Identity
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          Passport, Voter ID, Driving License, Aadhaar Card or PAN Card
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="px-6 py-4 font-medium text-gray-900 bg-gray-50">
                          Proof of Residence
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          Aadhaar Card, Voter ID, Passport or Utility Bills
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="px-6 py-4 font-medium text-gray-900 bg-gray-50">
                          Proof of Age
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          Birth Certificate, PAN Card, Aadhaar Card, Passport, etc.
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="px-6 py-4 font-medium text-gray-900 bg-gray-50">
                          Proof of Income
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          - Salary slips for last 3 months<br/>
                          - Form 16 or IT Returns for last 2 years<br/>
                          - Bank statements for last 6 months
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 font-medium text-gray-900 bg-gray-50">
                          Other Documents
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          - Employment certificate<br/>
                          - Offer letter<br/>
                          - Experience certificate<br/>
                          - Passport size photographs
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced Fees & Charges Section */}
      <section id="fees" className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Personal Loan Processing Fees and Charges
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

      {/* Testimonials Section */}
      <section className="py-16 bg-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="quotes" width="100" height="100" patternUnits="userSpaceOnUse">
                <text x="50" y="50" fontSize="40" textAnchor="middle" fill="#0050B2" opacity="0.3">"</text>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#quotes)" />
          </svg>
        </div>

        <div className="container mx-auto max-w-7xl px-4 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how Accrefin has helped thousands of customers achieve their financial goals
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Priya Sharma",
                location: "Mumbai, Maharashtra",
                photo: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
                feedback: "Got my personal loan approved within 2 hours! The process was completely digital and hassle-free. Highly recommended!",
                rating: 5,
                loanType: "Personal Loan"
              },
              {
                name: "Rajesh Kumar",
                location: "Delhi, NCR",
                photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
                feedback: "Needed funds for my daughter's wedding. Accrefin helped me get the best rate with flexible EMI options.",
                rating: 5,
                loanType: "Personal Loan"
              },
              {
                name: "Anita Patel",
                location: "Ahmedabad, Gujarat",
                photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
                feedback: "Used the loan for home renovation. The team was very professional and transparent about all charges.",
                rating: 5,
                loanType: "Personal Loan"
              }
            ].map((testimonial, index) => (
              <Card 
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white relative overflow-hidden"
              >
                <CardContent className="p-8">
                  <div className="space-y-6">
                    {/* Quote Icon */}
                    <div className="text-4xl text-[#0050B2] opacity-20">"</div>

                    {/* Rating */}
                    <div className="flex items-center gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <StarIcon key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>

                    {/* Feedback */}
                    <p className="text-gray-700 leading-relaxed italic">
                      "{testimonial.feedback}"
                    </p>

                    {/* Customer Info */}
                    <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                      <img
                        src={testimonial.photo}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                        <p className="text-sm text-gray-500">{testimonial.location}</p>
                        <div className="inline-block bg-[#0050B2]/10 text-[#0050B2] px-2 py-1 rounded-full text-xs font-medium mt-1">
                          {testimonial.loanType}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Blog Section - Moved before FAQs */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Learn & Grow with Expert Financial Insights
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Stay informed with the latest financial insights, tips, and market trends
            </p>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                thumbnail: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop",
                title: "How to Improve Your Credit Score in 2025",
                summary: "Learn proven strategies to boost your credit score and get better loan offers.",
                readTime: "5 min read",
                category: "Credit Tips"
              },
              {
                thumbnail: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=250&fit=crop",
                title: "Personal Loan vs Credit Card: Which is Better?",
                summary: "Complete comparison to help you choose the right financing option for your needs.",
                readTime: "8 min read",
                category: "Personal Finance"
              },
              {
                thumbnail: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=250&fit=crop",
                title: "Smart Ways to Use Personal Loans",
                summary: "Discover the best practices for using personal loans to achieve your financial goals.",
                readTime: "6 min read",
                category: "Personal Loans"
              }
            ].map((post, index) => (
              <Card 
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white overflow-hidden"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.thumbnail}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#0050B2] text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-[#0050B2] transition-colors duration-300">
                      {post.title}
                    </h3>

                    {/* Summary */}
                    <p className="text-gray-600 leading-relaxed">
                      {post.summary}
                    </p>

                    {/* Meta Info */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <span className="text-sm text-gray-500">{post.readTime}</span>
                      <Button 
                        variant="ghost"
                        size="sm"
                        className="text-[#0050B2] hover:text-[#003d8a] hover:bg-blue-50 p-0 h-auto font-semibold"
                      >
                        Read More →
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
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
              Get answers to common questions about personal loans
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