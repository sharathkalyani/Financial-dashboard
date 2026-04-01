import { useState, useRef } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Cards from "../components/Cards";
import Charts from "../components/Charts";
import Transactions from "../components/Transactions";
import Insights from "../components/Insights";

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const dashboardRef = useRef(null);
  const transactionsRef = useRef(null);
  const insightsRef = useRef(null);

  const handleSectionChange = (section) => {
    setActiveSection(section);
    
    setTimeout(() => {
      if (section === 'dashboard' && dashboardRef.current) {
        dashboardRef.current.scrollIntoView({ behavior: 'smooth' });
      } else if (section === 'transactions' && transactionsRef.current) {
        transactionsRef.current.scrollIntoView({ behavior: 'smooth' });
      } else if (section === 'insights' && insightsRef.current) {
        insightsRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }, 0);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeSection={activeSection} onSectionChange={handleSectionChange} />

      <div className="flex-1 p-4 md:p-6 overflow-y-auto">
        <Header />
        
        <div ref={dashboardRef} className="scroll-mt-8">
          <Cards />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-6">
            <Charts />
            <div ref={insightsRef} className="scroll-mt-8">
              <Insights />
            </div>
          </div>
        </div>

        <div ref={transactionsRef} className="scroll-mt-8">
          <Transactions />
        </div>
      </div>
    </div>
  );
}