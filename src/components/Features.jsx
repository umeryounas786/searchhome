
import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Phone, Mail, Database, Repeat, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: MessageSquare,
    title: 'WhatsApp AI Bot',
    description: 'Handles FAQs, brochures, villa details in Arabic & English. Books viewings & takes deposits.',
    cost: '~$30/mo + $0.05/msg',
    color: 'from-green-500 to-emerald-600'
  },
  {
    icon: Phone,
    title: 'AI Voice Calls',
    description: 'Auto-call leads within 10 sec. Qualifies budget, location, urgency & books appointments.',
    cost: '~£0.01–0.03/min',
    color: 'from-blue-500 to-cyan-600'
  },
  {
    icon: Mail,
    title: 'Email Marketing',
    description: 'Personalized sequences & bulk campaigns for 500+ leads with AI-enhanced personalization.',
    cost: '$15–100/mo',
    color: 'from-purple-500 to-pink-600'
  },
  {
    icon: Database,
    title: 'CRM (GoHighLevel)',
    description: 'Central hub for all leads. Handles automations, promos, reviews & reminders.',
    cost: '$97–297/mo',
    color: 'from-orange-500 to-red-600'
  },
  {
    icon: Repeat,
    title: 'Automation Sequences',
    description: 'Referral rewards, VIP investor updates, multi-language nurturing & reactivation campaigns.',
    cost: 'Included',
    color: 'from-indigo-500 to-purple-600'
  },
  {
    icon: TrendingUp,
    title: 'Listings & Auctions',
    description: 'Auto-sync to Bayut, PropertyFinder, Dubizzle. WhatsApp/SMS auction reminders.',
    cost: '~$300–500 setup',
    color: 'from-pink-500 to-rose-600'
  }
];

const Features = () => {
  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-4">
            Powerful <span className="gradient-text">Features</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to automate your real estate business in the UAE
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-effect rounded-3xl p-8 hover:glow-effect transition-all duration-300 group"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 mb-4 leading-relaxed">{feature.description}</p>
              
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-white/10">
                <span className="text-sm font-semibold text-purple-400">{feature.cost}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
  