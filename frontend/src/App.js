import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ReportAccident from "./pages/ReportAccident";
import AIAnalysis from "./pages/AIAnalysis";
import EmergencyGuidance from "./pages/EmergencyGuidance";
import EmergencyServices from "./pages/EmergencyServices";
import SOSGenerator from "./pages/SOSGenerator";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";
import About from "./pages/About";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-900 flex flex-col">
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#1E293B",
              color: "#F8FAFC",
              border: "1px solid #334155",
            },
          }}
        />
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/report" element={<ReportAccident />} />
            <Route path="/analysis" element={<AIAnalysis />} />
            <Route path="/analysis/:reportId" element={<AIAnalysis />} />
            <Route path="/guidance" element={<EmergencyGuidance />} />
            <Route path="/services" element={<EmergencyServices />} />
            <Route path="/sos" element={<SOSGenerator />} />
            <Route path="/dashboard" element={<AnalyticsDashboard />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
