
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const Hero = () => {
  const handleGetStarted = () => {
    toast({
      title: "🚧 Feature Coming Soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-6xl mx-auto text-center"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-effect mb-8"
        >
          <Sparkles className="w-5 h-5 text-yellow-400" />
          <span className="text-sm font-medium">UAE's Most Advanced Real Estate Automation</span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
          Transform Your Real Estate
          <span className="block gradient-text mt-2">With AI Automation</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Complete automation system with WhatsApp AI Bot, Voice Calls, Email Marketing & CRM. 
          <span className="text-purple-400 font-semibold"> 24/7 engagement in Arabic & English.</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Button 
            onClick={handleGetStarted}
            size="lg" 
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg font-bold rounded-xl shadow-2xl hover:shadow-purple-500/50 transition-all duration-300"
          >
            <Zap className="w-5 h-5 mr-2" />
            Get Started Now
          </Button>
          <Button 
            onClick={handleGetStarted}
            size="lg" 
            variant="outline" 
            className="border-2 border-purple-500/50 hover:bg-purple-500/10 px-8 py-6 text-lg font-bold rounded-xl"
          >
            <Globe className="w-5 h-5 mr-2" />
            View Demo
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { value: '391%', label: 'Higher Conversion' },
            { value: '83%', label: 'Lower Cost/Lead' },
            { value: '24/7', label: 'Engagement' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
              className="glass-effect rounded-2xl p-6 hover:glow-effect transition-all duration-300"
            >
              <div className="text-4xl font-black gradient-text mb-2">{stat.value}</div>
              <div className="text-gray-400 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
    </section>
  );
};

export default Hero;
  