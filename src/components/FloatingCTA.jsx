import React from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const FloatingCTA = () => {
    const handleCall = () => {
        window.open('tel:+447466436417', '_self');
    };

    return (
        <motion.div
            initial={{ scale: 0, y: 100 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
            className="fixed bottom-6 right-6 z-50 group"
        >
            <Button
                onClick={handleCall}
                className="rounded-full w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-2xl shadow-purple-500/40 hover:scale-110 transition-transform duration-300"
                aria-label="Call Now"
            >
                <Phone className="w-7 h-7 group-hover:animate-bounce" />
            </Button>
        </motion.div>
    );
};

export default FloatingCTA;