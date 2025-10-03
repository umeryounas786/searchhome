
import React from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, MessageSquare, Bot, UserCheck, Calendar, TrendingUp } from 'lucide-react';

const workflowSteps = [
    {
        icon: UploadCloud,
        title: "Automated Lead Import",
        description: "Forget manual data entry. We'll set up a seamless workflow to bulk-import your existing leads from Google Sheets, XLSX, and CSV files directly into the CRM. The system will automatically map, clean, and segment your data, making your entire lead list actionable in minutes."
    },
    {
        icon: MessageSquare,
        title: "Instant WhatsApp Engagement",
        description: "The moment leads are imported, our AI Bot initiates personalized WhatsApp conversations. Engaging in fluent Arabic or English, it validates interest, shares relevant property details, and answers initial questions, ensuring no lead ever feels ignored."
    },
    {
        icon: Bot,
        title: "Intelligent Voice Qualification",
        description: "High-potential leads are automatically escalated to our AI Voice Agent. It places a natural-sounding call to qualify them on budget, needs, and urgency (BANT). This critical step filters out unserious inquiries, so your agents only speak to sales-ready prospects."
    },
    {
        icon: UserCheck,
        title: "Hot Lead & Agent Handoff",
        description: "Once the AI qualifies a lead, it's instantly marked as 'Hot' in the CRM. The designated agent receives an immediate notification with a full transcript and summary of all data gathered, empowering them to step into a warm, context-rich conversation."
    },
    {
        icon: Calendar,
        title: "Frictionless Appointment Booking",
        description: "The AI system doesn't just qualify—it closes for the next step. It accesses your agent's live calendar and books a viewing or consultation on the spot, sending automated confirmations and reminders to dramatically reduce no-shows and keep calendars full."
    },
    {
        icon: TrendingUp,
        title: "Automated Nurturing & Re-engagement",
        description: "Leads that aren't ready to commit are automatically enrolled in a long-term nurturing sequence. Through personalized emails and periodic WhatsApp messages, the system keeps your brand top-of-mind, re-engaging them intelligently when the time is right."
    }
];

const SystemOverview = () => {
    return (
        <section id="how-it-works" className="py-24 px-4 bg-slate-900">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-purple-400 font-semibold tracking-widest">WORKFLOW</span>
                    <h2 className="text-4xl md:text-5xl font-black mt-2 text-white">
                        How It Works: The Path to Conversion
                    </h2>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto mt-4">
                        A step-by-step look at our intelligent, automated system designed to turn fresh leads into closed deals with maximum efficiency.
                    </p>
                </motion.div>

                <div className="relative">
                    <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-8 w-1 h-full bg-slate-700/50"></div>
                    
                    {workflowSteps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.15 }}
                            className={`flex lg:items-center mb-12 lg:mb-4 flex-col lg:flex-row ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}
                        >
                            <div className="flex-shrink-0 w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white z-10 shadow-lg shadow-purple-500/20 mb-4 lg:mb-0">
                                <step.icon className="w-10 h-10" />
                            </div>
                            <div className={`relative lg:w-5/12 p-8 rounded-2xl glass-effect border border-slate-700 ${index % 2 === 0 ? 'lg:ml-12' : 'lg:mr-12'}`}>
                                <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{step.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SystemOverview;