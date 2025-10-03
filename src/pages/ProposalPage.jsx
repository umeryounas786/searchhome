import React from 'react';
import { Link } from 'react-router-dom';
import ProposalIntro from '@/components/ProposalIntro';
import ScopeOfWork from '@/components/ScopeOfWork';
import SystemOverview from '@/components/SystemOverview';
import Benefits from '@/components/Benefits';
import ImplementationTimeline from '@/components/ImplementationTimeline';
import Investment from '@/components/Investment';
import CallToAction from '@/components/CallToAction';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const ProposalPage = () => {
  return (
    <>
      <ProposalIntro />
      <div className="text-center py-12 bg-slate-900">
          <h2 className="text-3xl font-bold text-white mb-4">Explore Our UK-Specific Workflow</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-6">Discover our tailored lead generation and automation model designed for the UK real estate market.</p>
          <Button asChild className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg text-lg">
            <Link to="/uk-workflow">
              View UK Workflow <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
      </div>
      <SystemOverview />
      <ScopeOfWork />
      <Benefits />
      <ImplementationTimeline />
      <Investment />
      <CallToAction />
      <Footer />
    </>
  );
};

export default ProposalPage;