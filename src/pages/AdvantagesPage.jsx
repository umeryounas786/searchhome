
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Clock, Users, Globe2, Zap, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Footer from '@/components/Footer';

const allBenefits = [
  {
    icon: TrendingUp,
    value: '391%',
    label: 'Higher Conversion',
    description: 'By responding to leads in under one minute, you capitalize on peak interest, dramatically increasing the likelihood of conversion.',
    gradient: 'from-green-400 to-emerald-600'
  },
  {
    icon: DollarSign,
    value: '83%',
    label: 'Lower Cost Per Lead',
    description: 'Automated outreach is significantly more cost-effective than manual calling, allowing you to scale your efforts without a linear increase in budget.',
    gradient: 'from-blue-400 to-cyan-600'
  },
  {
    icon: Clock,
    value: '25+',
    label: 'Hours Saved Weekly',
    description: 'Automating repetitive tasks like lead qualification and follow-ups frees up your agents to focus on high-value activities like closing deals.',
    gradient: 'from-purple-400 to-pink-600'
  },
  {
    icon: Users,
    value: '35%',
    label: 'More Appointments Booked',
    description: 'AI-powered outreach and automated booking systems work around the clock to fill your agents\' calendars with qualified appointments.',
    gradient: 'from-orange-400 to-red-600'
  },
  {
    icon: Globe2,
    value: '24/7',
    label: 'Multilingual Engagement',
    description: 'Serve a diverse client base with instant, intelligent responses in both Arabic and English, ensuring no lead is lost due to language barriers or time zones.',
    gradient: 'from-indigo-400 to-purple-600'
  },
  {
    icon: Zap,
    value: '10,000+',
    label: 'Scalable Lead Management',
    description: 'Our system is built to handle massive lead volumes, allowing your business to grow exponentially without needing to hire more staff.',
    gradient: 'from-pink-400 to-rose-600'
  }
];

const AdvantagesPage = () => {
  return (
    <>
      <Helmet>
        <title>Advantages - UAE Real Estate Automation</title>
        <meta name="description" content="Explore the powerful advantages and proven results of implementing our AI-driven automation system for your real estate agency." />
      </Helmet>
      <main className="bg-slate-950">
        <section className="py-24 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"></div>
          
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-6xl font-black mb-4 text-white">
                The <span className="gradient-text">Advantages</span> of Automation
              </h1>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                Discover the tangible, game-changing results our system delivers to top-performing real estate agencies in the UAE.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allBenefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="relative group"
                >
                  <div className="absolute -inset-1 bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
                  <div className="relative glass-effect rounded-3xl p-8 h-full hover:border-purple-500/50 border-2 border-transparent transition-all duration-300">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <benefit.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <div className={`text-6xl font-black mb-2 bg-gradient-to-r ${benefit.gradient} bg-clip-text text-transparent`}>
                      {benefit.value}
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-3 text-white">{benefit.label}</h3>
                    <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-center mt-20"
            >
              <Button asChild size="lg" variant="outline" className="border-2 border-purple-500/50 hover:bg-purple-500/10 text-white px-8 py-6 text-lg font-bold rounded-xl">
                <Link to="/">
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Back to Proposal
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
};

export default AdvantagesPage;
