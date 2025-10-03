
import React from 'react';
import { motion } from 'framer-motion';
import { Layers, MessageSquare, Phone, Zap, Rocket } from 'lucide-react';

const timelineSteps = [
  {
    week: 'Week 1',
    title: 'Phase 1: Foundation & CRM Setup',
    icon: Layers,
    tasks: [
      'Project Kick-off & Strategy Session',
      'GoHighLevel CRM Configuration & Customization',
      'Setup of Communication Channels (Twilio, WhatsApp API)',
    ]
  },
  {
    week: 'Week 2',
    title: 'Phase 2: WhatsApp & Email Automation',
    icon: MessageSquare,
    tasks: [
      'Development of Bilingual WhatsApp AI Bot Logic',
      'Integration with CRM for Lead Capture & Bookings',
      'Development of Personalized Email Nurturing Sequences',
    ]
  },
  {
    week: 'Week 3',
    title: 'Phase 3: AI Voice Agent Implementation',
    icon: Phone,
    tasks: [
      'Configuration of AI Voice Agent (VAPI, ElevenLabs)',
      'Programming of AI-Driven Lead Qualification Scripts',
      'Integration of Voice Agent with CRM Workflows',
    ]
  },
  {
    week: 'Week 4',
    title: 'Phase 4: Cold Calling Engine Rollout',
    icon: Zap,
    tasks: [
      'Setup of Apify for Prospect Scraping',
      'Implementation of RAG for Intelligent Research',
      'Deployment of Automated WhatsApp Outreach Campaigns',
    ]
  },
  {
    week: 'Week 5',
    title: 'Phase 5: Integration, Testing & Launch',
    icon: Rocket,
    tasks: [
      'End-to-End System Integration & Testing',
      'Full Team Training Session & Documentation Handover',
      'System Go-Live & 30-Day Post-Launch Monitoring',
    ]
  },
];

const ImplementationTimeline = () => {
  return (
    <section id="timeline" className="py-24 px-4 bg-gradient-to-b from-slate-950 to-slate-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 font-semibold tracking-widest">PROJECT TIMELINE</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 text-white">
            Our 5-Week Implementation Plan
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mt-4">
            A clear and structured timeline to ensure a smooth and efficient project delivery, from foundation to launch.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-1 bg-slate-800 rounded-full hidden md:block"></div>
          
          {timelineSteps.map((step, index) => (
            <motion.div 
              key={index} 
              className="relative flex items-center mb-12 w-full"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className={`flex w-full items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                <div className="hidden md:flex flex-1"></div>
                
                <div className="z-10 absolute left-1/2 -translate-x-1/2 hidden md:block">
                  <div className="w-20 h-20 rounded-full bg-slate-900 border-4 border-slate-700 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white">
                      <step.icon className="w-7 h-7" />
                    </div>
                  </div>
                </div>

                <div className="w-full md:flex-1">
                  <motion.div 
                    className="glass-effect rounded-2xl p-6"
                    initial={{ x: index % 2 === 0 ? 50 : -50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.2 + 0.2 }}
                  >
                    <span className="font-bold text-purple-400">{step.week}</span>
                    <h3 className="text-xl font-bold my-2 text-white">{step.title}</h3>
                    <ul className="space-y-1 text-sm text-gray-400">
                      {step.tasks.map((task, taskIdx) => (
                        <li key={taskIdx} className="flex items-center gap-2">
                          <span className="text-green-400">-</span> {task}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImplementationTimeline;
