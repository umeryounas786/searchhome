import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Clock, Users, Globe2, Zap, Rocket } from 'lucide-react';

const allBenefits = [
  {
    icon: TrendingUp,
    value: '391%',
    label: 'Higher Conversion Rates',
    description: 'By responding to leads in under one minute, you capitalize on peak interest, dramatically increasing the likelihood of conversion. Our system ensures instant engagement, every time.',
    gradient: 'from-green-400 to-emerald-600'
  },
  {
    icon: DollarSign,
    value: '83%',
    label: 'Lower Cost Per Lead',
    description: 'Automated outreach is significantly more cost-effective than manual calling. Scale your efforts and reach more prospects without a linear increase in budget or hiring costs.',
    gradient: 'from-blue-400 to-cyan-600'
  },
  {
    icon: Clock,
    value: '25+',
    label: 'Hours Saved Weekly',
    description: 'Automating repetitive tasks like lead qualification and follow-ups frees up your agents to focus on what they do best: building relationships and closing deals.',
    gradient: 'from-purple-400 to-pink-600'
  },
  {
    icon: Users,
    value: '35%',
    label: 'More Appointments Booked',
    description: 'Our AI-powered outreach and automated booking systems work around the clock to fill your agents\' calendars with qualified, high-intent appointments.',
    gradient: 'from-orange-400 to-red-600'
  },
  {
    icon: Globe2,
    value: '24/7',
    label: 'Multilingual Engagement',
    description: 'Serve a diverse client base with instant, intelligent responses in both Arabic and English. Ensure no lead is lost due to language barriers or after-hours inquiries.',
    gradient: 'from-indigo-400 to-purple-600'
  },
  {
    icon: Zap,
    value: '10,000+',
    label: 'Scalable Lead Management',
    description: 'Our system is built to handle massive lead volumes, allowing your business to grow exponentially without being bottlenecked by manual processes or hiring more staff.',
    gradient: 'from-pink-400 to-rose-600'
  },
  {
    icon: Rocket,
    value: 'First Mover',
    label: 'Early Adopter Advantage',
    description: 'Secure market dominance by adopting automation now. While competitors struggle with manual methods, you\'ll capture leads on a first-come, first-served basis, driving early revenue.',
    gradient: 'from-yellow-400 to-amber-600'
  }
];

const Benefits = () => {
  return (
    <section id="advantages" className="py-24 px-4 relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 font-semibold tracking-widest">ADVANTAGES</span>
          <h2 className="text-4xl md:text-6xl font-black mb-4 text-white">
            The <span className="gradient-text">Automation</span> Advantage
          </h2>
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
      </div>
    </section>
  );
};

export default Benefits;