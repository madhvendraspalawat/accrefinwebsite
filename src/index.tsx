import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ElementLight } from "./screens/ElementLight";
import { BusinessLoanPage } from "./screens/BusinessLoanPage";
import { PersonalLoanPage } from "./screens/PersonalLoanPage";
import { EducationLoanPage } from "./screens/EducationLoanPage";
import { CarLoanPage } from "./screens/CarLoanPage";
import { MachineryLoanPage } from "./screens/MachineryLoanPage";
import { PartnerWithUsPage } from "./screens/PartnerWithUsPage";
import { ContactUsPage } from "./screens/ContactUsPage";
import { HomeLoanCalculatorPage } from "./screens/HomeLoanCalculatorPage";
import { PersonalLoanCalculatorPage } from "./screens/PersonalLoanCalculatorPage";
import { AutomobileLoanCalculatorPage } from "./screens/AutomobileLoanCalculatorPage";
import { BusinessLoanCalculatorPage } from "./screens/BusinessLoanCalculatorPage";
import { FDCalculatorPage } from "./screens/FDCalculatorPage";
import { HeaderSection } from "./screens/ElementLight/sections/HeaderSection";
import { FooterSection } from "./screens/ElementLight/sections/FooterSection";
import { HomeLoanPage } from "./screens/HomeLoanPage";
import Blogs from "./screens/BlogsPage/Blogs";
import BlogPost from "./screens/BlogsPage/BlogPosts";
createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <Router>
      <div className="min-h-screen flex flex-col">
        <Routes>
          <Route path="/" element={<ElementLight />} />
          <Route
            path="/business-loan"
            element={
              <>
                <HeaderSection />
                <BusinessLoanPage />
                <FooterSection />
              </>
            }
          />
          <Route
            path="/personal-loan"
            element={
              <>
                <HeaderSection />
                <PersonalLoanPage />
                <FooterSection />
              </>
            }
          />
          <Route
            path="/education-loan"
            element={
              <>
                <HeaderSection />
                <EducationLoanPage />
                <FooterSection />
              </>
            }
          />
          <Route
            path="/car-loan"
            element={
              <>
                <HeaderSection />
                <CarLoanPage />
                <FooterSection />
              </>
            }
          />
          <Route
            path="/machinery-loan"
            element={
              <>
                <HeaderSection />
                <MachineryLoanPage />
                <FooterSection />
              </>
            }
          />
          <Route
            path="/home-loan"
            element={
              <>
                <HeaderSection />
                <HomeLoanPage />
                <FooterSection />
              </>
            }
          />
          <Route
            path="/contact"
            element={
              <>
                <HeaderSection />
                <ContactUsPage />
                <FooterSection />
              </>
            }
          />
          <Route
            path="/partner"
            element={
              <>
                <HeaderSection />
                <PartnerWithUsPage />
                <FooterSection />
              </>
            }
          />
          <Route
            path="/calculators/home-loan"
            element={
              <>
                <HeaderSection />
                <HomeLoanCalculatorPage />
                <FooterSection />
              </>
            }
          />
          <Route
            path="/calculators/personal-loan"
            element={
              <>
                <HeaderSection />
                <PersonalLoanCalculatorPage />
                <FooterSection />
              </>
            }
          />
          <Route
            path="/calculators/business-loan"
            element={
              <>
                <HeaderSection />
                <BusinessLoanCalculatorPage />
                <FooterSection />
              </>
            }
          />
          <Route
            path="/calculators/automobile-loan"
            element={
              <>
                <HeaderSection />
                <AutomobileLoanCalculatorPage />
                <FooterSection />
              </>
            }
          />
          <Route
            path="/calculators/fd"
            element={
              <>
                <HeaderSection />
                <FDCalculatorPage />
                <FooterSection />
              </>
            }
          />
          <Route
            path="/blogs"
            element={
              <>
                <HeaderSection />
                <Blogs />
                <FooterSection />
              </>
            }
          />
          <Route
            path="/blogs/:slug"
            element={
              <>
                <HeaderSection />
                <BlogPost />
                <FooterSection />
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  </StrictMode>
);