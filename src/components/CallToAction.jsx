import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Phone } from 'lucide-react';

const CallToAction = () => {
    const phoneNumber = '07466436417';

    const handleCall = () => {
        window.open(`tel:+44${phoneNumber}`, '_self');
    };

    return (
        <section id="contact" className="py-24 px-4 bg-gradient-to-t from-slate-900 to-slate-950">
            <div className="max-w-4xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-black text-white"
                >
                    Ready to Revolutionize Your
                    <span className="gradient-text block mt-2">Real Estate Agency?</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-xl text-gray-400 max-w-2xl mx-auto mt-6 mb-12"
                >
                    Let's discuss how this automation system can be tailored to your specific needs. Schedule a call to take the next step.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex justify-center"
                >
                    <Button
                        onClick={handleCall}
                        size="lg"
                        className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-8 text-xl font-bold rounded-xl shadow-lg hover:shadow-purple-500/40 transition-shadow"
                    >
                        <Phone className="w-7 h-7 mr-4 text-white/90" />
                        Schedule a Consultation
                    </Button>
                </motion.div>
            </div>
        </section>
    );
};

export default CallToAction;