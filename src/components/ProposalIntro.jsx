import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Phone } from 'lucide-react';

const ProposalIntro = () => {
    const handleCall = () => {
        window.open('tel:+4407466436417', '_self');
    };

    return (
        <section className="relative overflow-hidden bg-slate-950 py-32 px-4 text-center">
            <div className="absolute inset-0 bg-grid-slate-800/20 [mask-image:linear-gradient(to_bottom,white_20%,transparent_100%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
            
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 max-w-5xl mx-auto"
            >
                <span className="text-purple-400 font-bold tracking-widest">CONFIDENTIAL PROPOSAL</span>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mt-4 mb-6 text-white leading-tight">
                    UAE Real Estate Automation
                    <span className="block">& Communications System</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10">
                    An end-to-end solution designed to automate lead engagement, qualify prospects, and book appointments, empowering your team to close more deals, faster.
                </p>
                <div className="flex justify-center">
                    <Button onClick={handleCall} size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-6 text-lg font-bold rounded-xl shadow-lg hover:shadow-purple-500/40 transition-shadow">
                        <Phone className="w-5 h-5 mr-3" />
                        Schedule a Consultation
                    </Button>
                </div>
            </motion.div>
        </section>
    );
};

export default ProposalIntro;