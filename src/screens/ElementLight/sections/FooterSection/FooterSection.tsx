import React from "react";

// Define data for reusable sections
const accrefinLinks = [
  { text: "About Us", href: "/about-us" },
  { text: "Partner With Us", href: "/partner-with-us" },
  { text: "Blogs", href: "/blogs" },
  { text: "Contact Us", href: "/contact-us" },
  { text: "Privacy Policy", href: "/privacy-policy" },
  { text: "Terms of Service", href: "/terms-of-service" },
  { text: "Data Policy", href: "/data-policy" },
];

const loansLinks = [
  { text: "Personal Loans", href: "/personal-loans" },
  { text: "Home Loans", href: "/home-loans" },
  { text: "Business Loans", href: "/business-loans" },
  { text: "Car Loans", href: "/car-loans" },
  { text: "Loan Against Property", href: "/loan-against-property" },
  { text: "Education Loans", href: "/education-loans" },
  { text: "Gold Loans", href: "/gold-loans" },
  { text: "Credit Cards", href: "/credit-cards" },
];

const companyLinks = [
  { text: "About", href: "/about" },
  { text: "Partner With Us", href: "/partner-with-us" },
  { text: "Blogs", href: "/blogs" },
  { text: "Careers", href: "/careers" },
  { text: "News", href: "/news" },
  { text: "Awards", href: "/awards" },
];

const supportLinks = [
  { text: "Contact Us", href: "/contact-us" },
  { text: "FAQs", href: "/faqs" },
  { text: "Terms", href: "/terms" },
  { text: "Privacy Policy", href: "/privacy-policy" },
  { text: "Grievance Redressal", href: "/grievance-redressal" },
  { text: "Sitemap", href: "/sitemap" },
];

const socialIcons = [
  {
    name: "LinkedIn",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    name: "Twitter",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    name: "Instagram",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.017 0C8.396 0 7.989.013 7.041.048 6.094.082 5.52.204 5.036.43c-.5.233-.926.535-1.348.956-.421.42-.722.85-.955 1.348-.226.483-.348 1.057-.382 2.003C2.322 7.075 2.31 7.482 2.31 12.017s.013 4.942.048 5.89c.034.946.156 1.52.382 2.003.233.498.534.928.955 1.348.42.42.85.723 1.348.956.484.226 1.058.348 2.003.382.948.035 1.355.048 5.89.048s4.942-.013 5.89-.048c.946-.034 1.52-.156 2.003-.382.498-.233.928-.534 1.348-.955.42-.42.723-.85.956-1.348.226-.484.348-1.058.382-2.003.035-.948.048-1.355.048-5.89s-.013-4.942-.048-5.89c-.034-.946-.156-1.52-.382-2.003-.233-.498-.534-.928-.955-1.348-.42-.42-.85-.723-1.348-.956-.484-.226-1.058-.348-2.003-.382C16.959.013 16.552 0 12.017 0zm0 2.16c4.408 0 4.938.018 6.68.096.612.028 1.086.128 1.518.273.382.148.656.326.942.612.286.286.464.56.612.942.145.432.245.906.273 1.518.078 1.742.096 2.272.096 6.68s-.018 4.938-.096 6.68c-.028.612-.128 1.086-.273 1.518-.148.382-.326.656-.612.942-.286.286-.56.464-.942.612-.432.145-.906.245-1.518.273-1.742.078-2.272.096-6.68.096s-4.938-.018-6.68-.096c-.612-.028-1.086-.128-1.518-.273-.382-.148-.656-.326-.942-.612-.286-.286-.464-.56-.612-.942-.145-.432-.245-.906-.273-1.518-.078-1.742-.096-2.272-.096-6.68s.018-4.938.096-6.68c.028-.612.128-1.086.273-1.518.148-.382.326-.656.612-.942.286-.286.56-.464.942-.612.432-.145.906-.245 1.518-.273 1.742-.078 2.272-.096 6.68-.096z"/>
        <path d="M12.017 15.33a3.312 3.312 0 1 1 0-6.624 3.312 3.312 0 0 1 0 6.624zm0-8.464a5.152 5.152 0 1 0 0 10.304 5.152 5.152 0 0 0 0-10.304zm6.532-1.582a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0z"/>
      </svg>
    ),
  },
  {
    name: "YouTube",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="w-full bg-[#1C1C27] text-gray-300 relative overflow-hidden">
      {/* Background Pattern */}
      {/* Removed background pattern for cleaner look */}

      {/* Main Footer Content */}
      <div className="w-full py-16 relative z-10">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Logo and Company Info */}
            <div className="lg:col-span-1 flex flex-col items-start">
              <div className="mb-6">
                {/* Accrefin Logo */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-[#0050B2] rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-xl">A</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white font-bold text-2xl tracking-tight">
                      ACCREFIN
                    </span>
                    <span className="text-gray-400 text-sm -mt-1">
                      much more than money
                    </span>
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                  Your trusted partner for all financial needs. We provide comprehensive loan and credit solutions with transparency and reliability.
                </p>
              </div>
            </div>

            {/* Loans Links */}
            <div className="lg:col-span-1">
              <h3 className="text-white font-bold text-lg mb-6 relative">
                Loans
                <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-[#0050B2] rounded-full"></div>
              </h3>
              <div className="flex flex-col space-y-3">
                {loansLinks.map((link, index) => (
                  <a
                    key={index}
                    className="text-gray-400 hover:text-[#0050B2] text-sm transition-colors duration-200 hover:translate-x-1 transform"
                    href={link.href}
                  >
                    {link.text}
                  </a>
                ))}
              </div>
            </div>

            {/* Company Links */}
            <div className="lg:col-span-1">
              <h3 className="text-white font-bold text-lg mb-6 relative">
                Company
                <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-[#0050B2] rounded-full"></div>
              </h3>
              <div className="flex flex-col space-y-3">
                {companyLinks.map((link, index) => (
                  <a
                    key={index}
                    className="text-gray-400 hover:text-[#0050B2] text-sm transition-colors duration-200 hover:translate-x-1 transform"
                    href={link.href}
                  >
                    {link.text}
                  </a>
                ))}
              </div>
            </div>

            {/* Support Links */}
            <div className="lg:col-span-1">
              <h3 className="text-white font-bold text-lg mb-6 relative">
                Support
                <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-[#0050B2] rounded-full"></div>
              </h3>
              <div className="flex flex-col space-y-3">
                {supportLinks.map((link, index) => (
                  <a
                    key={index}
                    className="text-gray-400 hover:text-[#0050B2] text-sm transition-colors duration-200 hover:translate-x-1 transform"
                    href={link.href}
                  >
                    {link.text}
                  </a>
                ))}
              </div>
            </div>

            {/* Social Media */}
            <div className="lg:col-span-1">
              <h3 className="text-white font-bold text-lg mb-6 relative">
                Follow Us
                <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-[#0050B2] rounded-full"></div>
              </h3>
              <div className="flex flex-wrap gap-3">
                {socialIcons.map((social, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-10 h-10 bg-gray-800 hover:bg-[#0050B2] text-gray-400 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="w-full border-t border-gray-700 bg-[#1C1C27] relative z-10">
        <div className="max-w-[1400px] mx-auto px-6 py-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <div className="text-gray-400 text-sm text-center lg:text-left">
              © 2025 Accrefin. All Rights Reserved.
            </div>

            {/* Built with Love */}
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <div className="w-6 h-6 flex items-center justify-center">
                <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
              </div>
              <span>Built with Love</span>
              <span className="mx-2">•</span>
              <span>Made in India</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        className="fixed bottom-6 right-6 w-12 h-12 bg-[#0050B2] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-50"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </footer>
  );
};