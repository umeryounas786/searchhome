
import React from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const pricingFeatures = [
  'WhatsApp AI Bot (Arabic & English)',
  'AI Voice Call System',
  'Email Marketing Automation',
  'GoHighLevel CRM Integration',
  'Automation Sequences',
  'Listings & Auctions Sync',
  'AI Property Valuations',
  'Market Insights Reports',
  'Dynamic Landing Pages',
  'Retargeting Ads Integration',
  '24/7 Support & Updates',
  'Full Setup & Training'
];

const Pricing = () => {
  const handleGetStarted = () => {
    toast({
      title: "🚧 Feature Coming Soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-4">
            Simple <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            One-time investment, lifetime value
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 rounded-3xl blur-xl opacity-50"></div>
          
          <div className="relative glass-effect rounded-3xl p-12 border-2 border-purple-500/30">
            <div className="flex items-center justify-center gap-3 mb-8">
              <Sparkles className="w-8 h-8 text-yellow-400" />
              <span className="text-2xl font-bold text-purple-400">Complete System</span>
            </div>

            <div className="text-center mb-12">
              <div className="text-7xl font-black gradient-text mb-4">
                $2,000
              </div>
              <div className="text-2xl text-gray-400 font-medium">One-Time Payment</div>
              <div className="text-lg text-gray-500 mt-2">+ Monthly operational costs ($500-1000)</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
              {pricingFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-300">{feature}</span>
                </motion.div>
              ))}
            </div>

            <Button 
              onClick={handleGetStarted}
              size="lg"
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-8 text-xl font-bold rounded-2xl shadow-2xl hover:shadow-purple-500/50 transition-all duration-300"
            >
              Get Started Today
            </Button>

            <p className="text-center text-gray-400 mt-6 text-sm">
              Cheaper than 1 assistant, works like a full sales team 🚀
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
  