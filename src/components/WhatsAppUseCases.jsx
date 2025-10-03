import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Search, Image, MessageCircle, BrainCircuit } from 'lucide-react';

const useCases = [
  {
    icon: Calendar,
    title: 'Personal Assistant',
    description: 'Schedule appointments, create tasks, read recent emails, and manage your daily agenda directly from WhatsApp.',
  },
  {
    icon: Search,
    title: 'Information Retrieval',
    description: 'Ask any factual, news, or research-based question and get real-time answers from various web sources.',
  },
  {
    icon: Image,
    title: 'Creative Content Generation',
    description: 'Request the AI to generate images based on your descriptions for logos, artwork, or social media content.',
  },
  {
    icon: MessageCircle,
    title: 'Smart Communication',
    description: 'Engage in natural, contextual conversations with an AI that remembers past interactions for a personalized experience.',
  },
  {
    icon: BrainCircuit,
    title: 'Image Analysis',
    description: 'Send an image and ask the AI to describe its contents, identify objects, or answer specific questions about it.',
  },
];

const WhatsAppUseCases = () => {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 font-semibold tracking-widest">WHATSAPP AI CAPABILITIES</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 text-white">
            Beyond a Simple Chatbot
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mt-4">
            Explore the advanced use cases that transform WhatsApp into a powerful tool for productivity and creativity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="glass-effect rounded-3xl p-8 flex flex-col items-start hover:glow-effect transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mb-6">
                <useCase.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">{useCase.title}</h3>
              <p className="text-gray-400 leading-relaxed">{useCase.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatsAppUseCases;