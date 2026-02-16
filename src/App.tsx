import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import LeadMagnet from './components/LeadMagnet';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import LeadForm from './components/LeadForm';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';

function LandingPage() {
  return (
    <div className="min-h-screen">
      <Hero />
      <ProblemSection />
      <LeadMagnet />
      <Features />
      <HowItWorks />
      <LeadForm />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
