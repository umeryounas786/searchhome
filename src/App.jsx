import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import ProposalPage from '@/pages/ProposalPage';
import UkWorkflowPage from '@/pages/UkWorkflowPage';
import FloatingCTA from '@/components/FloatingCTA';

function App() {
  return (
    <>
      <Helmet>
        <title>Laskon Proposals</title>
        <meta name="description" content="A detailed proposal for a comprehensive AI-driven automation system for UAE real estate agencies, covering WhatsApp, AI Voice, CRM, and more." />
      </Helmet>
      <Router>
        <div className="min-h-screen bg-slate-950 text-white">
          <Routes>
            <Route path="/" element={<ProposalPage />} />
            <Route path="/uk-workflow" element={<UkWorkflowPage />} />
          </Routes>
          <Toaster />
          <FloatingCTA />
        </div>
      </Router>
    </>
  );
}

export default App;