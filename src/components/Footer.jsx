import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const phoneNumber = '07466436417'; // UK Phone Number
  const email = 'sales@laskontech.com';
  const address = 'London, UK';

  return (
    <footer className="relative py-16 px-4 border-t border-slate-800 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Building2 className="w-8 h-8 text-purple-400" />
              <span className="text-2xl font-black gradient-text">UAE RealEstate AI</span>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">
              Your partner in building the future of real estate technology.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <span className="text-lg font-bold mb-4 block text-white">Modules</span>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#scope" className="hover:text-purple-400 transition-colors">WhatsApp AI Bot</a></li>
              <li><a href="#scope" className="hover:text-purple-400 transition-colors">AI Voice Calls</a></li>
              <li><a href="#scope" className="hover:text-purple-400 transition-colors">CRM & Email</a></li>
              <li><a href="#scope" className="hover:text-purple-400 transition-colors">Automation Sequences</a></li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="text-lg font-bold mb-4 block text-white">Proposal</span>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#timeline" className="hover:text-purple-400 transition-colors">Timeline</a></li>
              <li><a href="#investment" className="hover:text-purple-400 transition-colors">Investment</a></li>
              <li><a href="#contact" className="hover:text-purple-400 transition-colors">Contact</a></li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            id="contact"
          >
            <span className="text-lg font-bold mb-4 block text-white">Contact Information</span>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-purple-400" />
                <a href={`mailto:${email}`} className="text-sm hover:text-purple-400 transition-colors">{email}</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-purple-400" />
                <a href={`tel:+44${phoneNumber}`} className="text-sm hover:text-purple-400 transition-colors">+44 {phoneNumber}</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-purple-400" />
                <span className="text-sm">{address}</span>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-gray-500">
          <p>&copy; 2025 UAE RealEstate AI by Laskon. This is a confidential proposal and is not to be distributed.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;