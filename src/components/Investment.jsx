import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const includedFeatures = [
  'Full System Implementation & Setup',
  'All Automation Modules Delivered',
  'CRM Integration & Configuration',
  'Team Onboarding & Training Session',
  '30-Day Post-Launch Support',
  'Performance Analytics Dashboard',
];

const Investment = () => {
  const phoneNumber = '07466436417';

  const handleGetStarted = () => {
    window.open(`tel:+44${phoneNumber}`, '_self');
  };

  return (
    <section id="investment" className="py-24 px-4 bg-slate-950">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 font-semibold tracking-widest">INVESTMENT</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 text-white">
            Your Path to Automation
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mt-4">
            A single, transparent investment for a complete, end-to-end automation solution that provides lasting value.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -inset-1.5 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 rounded-3xl blur-xl opacity-40 group-hover:opacity-60 transition duration-500"></div>
          
          <div className="relative glass-effect rounded-3xl p-8 md:p-12 border-2 border-purple-500/30">
            <div className="text-center mb-8">
              <div className="text-6xl md:text-7xl font-black gradient-text mb-2">
                £2,650
              </div>
              <div className="text-xl text-gray-300 font-medium">One-Time Project Fee</div>
              
              <div className="mt-6 border-t border-slate-700/50 pt-6">
                <div className="text-4xl font-bold text-white mb-1">£300<span className="text-lg font-medium text-gray-400">/month</span></div>
                <div className="text-gray-400 font-medium">Ongoing Maintenance & Support</div>
              </div>
              
              <p className="text-gray-500 mt-4 text-sm">Plus monthly operational costs for third-party services like Twilio & WhatsApp API, estimated at $500-1000 depending on usage.</p>
            </div>

            <div className="border-t border-slate-700 my-8"></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mb-10">
              {includedFeatures.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-green-400" />
                  </div>
                  <span className="text-gray-300 text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <Button 
              onClick={handleGetStarted}
              size="lg"
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-7 text-lg font-bold rounded-xl shadow-2xl hover:shadow-purple-500/50 transition-all duration-300"
            >
              <Zap className="w-5 h-5 mr-2" />
              Accept Proposal & Get Started
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Investment;