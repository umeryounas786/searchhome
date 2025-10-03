import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Phone, Database, Repeat, Zap, CheckCircle2, ArrowRight, X, HelpCircle, Users, Target, BarChart, Bot, Search, FileText, BrainCircuit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const scopeItems = [
  {
    icon: MessageSquare,
    title: 'Module 1: WhatsApp AI Bot',
    description: 'The primary communication channel in the UAE, fully automated for instant engagement.',
    color: 'from-green-500 to-emerald-600',
    deliverables: [
      {
        title: 'Bilingual AI Chatbot',
        details: 'We will develop a sophisticated AI chatbot using Large Language Models (LLMs) that understands and responds in both Arabic and English. The process involves training the model on your property data, FAQs, and common customer queries. This ensures it can handle a wide range of conversations, from providing property brochures and pricing to answering complex questions about amenities and locations, providing a seamless 24/7 customer service experience.'
      },
      {
        title: 'Automated Viewing Booking',
        details: 'The AI bot will integrate directly with your CRM\'s calendar (e.g., GoHighLevel). When a customer requests a viewing, the bot will display available slots in real-time, allow the customer to choose a time, and automatically create the appointment in the agent\'s calendar. Confirmation and reminder messages will be sent automatically via WhatsApp to reduce no-shows.'
      },
      {
        title: 'Outbound Template Messaging',
        details: 'Using the official WhatsApp Business API, we will set up pre-approved message templates for outbound campaigns. This process includes template design and submission for approval. Once approved, you can send mass notifications for new property listings, price reductions, open house invitations, and other promotional content to your opted-in contact list, driving proactive engagement.'
      },
      {
        title: 'WhatsApp Payments Integration',
        details: 'We will integrate a payment gateway like Stripe or PayTabs with WhatsApp. This allows the AI bot to generate and send secure payment links directly in the chat. Customers can pay for reservation fees, deposits, or consultation charges instantly, streamlining the sales process and securing commitments faster.'
      }
    ]
  },
    {
    icon: Phone,
    title: 'Module 2: AI Voice Agent',
    description: 'Proactive voice outreach to qualify and convert leads at peak interest.',
    color: 'from-blue-500 to-cyan-600',
    deliverables: [
      {
        title: 'Instant Call-backs',
        details: 'We will configure a webhook that triggers the AI Voice Agent the moment a new lead is submitted through your website or landing pages. The system, powered by services like VAPI and Twilio, will initiate an automated call within 10 seconds. This immediate response capitalizes on peak prospect interest, leading to a 391% higher chance of conversion.'
      },
      {
        title: 'AI-Driven Lead Qualification',
        details: 'The voice agent will use a natural-sounding voice from ElevenLabs to engage leads in a two-way conversation. We will program a dynamic script that qualifies leads based on BANT (Budget, Authority, Need, Timeline). The AI will ask targeted questions to determine their purchasing power, decision-making ability, property requirements, and urgency, then score the lead in the CRM.'
      },
      {
        title: 'Seamless Appointment Booking',
        details: 'If a lead is qualified and expresses interest, the AI voice agent will access the designated agent\'s calendar via API and offer available slots for a follow-up call or in-person meeting. The appointment is then automatically booked, and confirmations are sent via both email and WhatsApp.'
      },
      {
        title: 'Automated Follow-up Campaigns',
        details: 'For leads that do not answer or are not yet ready, we will create an automated "voice-drop" and SMS follow-up sequence. The system will leave a pre-recorded message and send a text with a link to relevant properties, keeping your agency top-of-mind and nurturing the lead until they are ready to engage.'
      },
    ]
  },
  {
    icon: Database,
    title: 'Module 3: Centralized CRM & Email Automation',
    description: 'The central hub connecting all communications and customer data for maximum efficiency.',
    color: 'from-orange-500 to-red-600',
    deliverables: [
      {
        title: 'CRM Setup as Single Source of Truth',
        details: 'We will configure GoHighLevel (GHL) to act as the central database for all your leads and clients. This involves creating custom fields for property interests, lead status, and communication history. All interactions from WhatsApp, AI Voice, and email will be automatically logged in the contact\'s profile, giving your agents a 360-degree view of every customer.'
      },
      {
        title: 'Personalized Email Sequences',
        details: 'We will design and implement a series of automated email workflows. This includes a welcome sequence for new leads, nurturing sequences that send property suggestions based on their stated interests, appointment reminders, and post-viewing follow-ups. We use dynamic tags to personalize each email with the client\'s name and specific property details.'
      },
      {
        title: 'Bulk Campaign Setup',
        details: 'For mass communication, we will integrate GHL with a bulk email service like SendGrid or Mailgun. This allows you to send high-volume campaigns, such as weekly newsletters, off-plan launch announcements, and market analysis reports, without compromising deliverability. We will design responsive email templates that reflect your brand identity.'
      },
      {
        title: 'Automated Review Management',
        details: 'Post-sale, the CRM will automatically trigger a workflow to request a review. An email and WhatsApp message will be sent with a direct link to your Google Business Profile or other review platforms. This systematic approach helps consistently build your online reputation and social proof, which is crucial for attracting new clients.'
      }
    ]
  },
  {
    icon: Zap,
    title: 'Module 4: Cold Calling Automation',
    description: 'End-to-End Automated Cold Calling with Apify, RAG, and WhatsApp.',
    color: 'from-rose-500 to-fuchsia-600',
    deliverables: [
      { 
        title: 'Prospect Scraping', 
        icon: Search, 
        details: 'This is the first step in automating your sales funnel. We will configure an Apify actor to systematically browse public web sources like business directories, social media platforms (e.g., LinkedIn), and industry-specific websites. You define the Ideal Customer Profile (ICP)—job titles, industries, company size, location—and the scraper will intelligently identify and extract contact information (names, emails, phone numbers) for prospects that match these criteria, creating a continuous, high-quality lead flow.' 
      },
      { 
        title: 'Intelligent Research (RAG)', 
        icon: BrainCircuit, 
        details: 'Once a prospect is identified, our system uses Retrieval-Augmented Generation (RAG) to perform automated, in-depth research. It scans the prospect\'s company website, recent news articles, and professional profiles to find key business intelligence: recent company achievements, new product launches, or specific challenges they face. This retrieved information becomes the context for creating a truly personalized message, moving far beyond generic templates.' 
      },
      { 
        title: 'Personalized Content Generation', 
        icon: FileText, 
        details: 'With the research context from the RAG step, we use a GPT-4o model to automatically generate a unique and compelling message for each prospect. For example, it might draft a message like: "Hi [Name], I saw your company just launched a new logistics hub in JAFZA. We help businesses like yours optimize their supply chain with our automation tools." This level of personalization dramatically increases the chances of a positive response.' 
      },
      { 
        title: 'WhatsApp Integration & Outreach', 
        icon: MessageSquare, 
        details: 'The personalized message is then automatically sent to the prospect via WhatsApp, a channel with over 90% open rates. This initial "touch" is non-intrusive yet highly effective. The system manages the entire outreach process, ensuring messages are delivered reliably. When a prospect responds, the conversation is immediately flagged for a sales agent to take over.' 
      },
      { 
        title: 'Performance Tracking', 
        icon: BarChart, 
        details: 'You can\'t improve what you don\'t measure. Our system includes a dashboard that tracks key performance indicators (KPIs) for your campaigns in real-time. You will see metrics like delivery rates, open rates, response rates, and positive reply rates. This data allows you to understand what messages are working and identify areas for optimization.' 
      },
      { 
        title: 'AI-Powered Follow-up', 
        icon: Bot, 
        details: 'The automation doesn\'t stop after the first message. The AI can handle initial replies, such as answering basic questions or acknowledging interest. If a prospect replies positively (e.g., "Tell me more"), the system can automatically schedule a call on a sales agent\'s calendar or assign the lead in the CRM for immediate manual follow-up, ensuring no warm lead is ever missed.' 
      },
      { 
        title: 'Campaign Analytics & ROI', 
        icon: BarChart, 
        details: 'Go beyond basic metrics with in-depth campaign analytics. The system will provide reports on which lead sources are most effective, which message variations have the highest conversion rates, and the overall Return on Investment (ROI) of your automated cold calling efforts. These insights are crucial for making data-driven decisions to scale your sales operations.' 
      },
      { 
        title: 'Continuous Learning Loop', 
        icon: Repeat, 
        details: 'The system is designed to get smarter over time. By analyzing which messages lead to positive outcomes, the AI can identify patterns and refine its content generation strategy. This continuous learning loop means your outreach becomes progressively more effective, constantly improving targeting and message resonance without any additional manual input.' 
      }
    ]
  }
];

const ScopeOfWork = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <>
      <section id="scope" className="py-24 px-4 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-purple-400 font-semibold tracking-widest">SCOPE OF WORK</span>
            <h2 className="text-4xl md:text-5xl font-black mt-2 text-white">
              What We Will Deliver
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mt-4">
              A detailed breakdown of the core modules we will build and integrate to create your complete automation system.
            </p>
          </motion.div>

          <div className="space-y-12">
            {scopeItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="glass-effect rounded-3xl p-8 lg:p-12 border-2 border-transparent hover:border-purple-500/50 hover:glow-effect transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="flex-shrink-0 lg:w-1/3">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6`}>
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold mb-3 text-white">{item.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{item.description}</p>
                  </div>
                  
                  <div className="flex-grow lg:w-2/3 lg:pl-8 lg:border-l border-slate-700 flex flex-col">
                    <h4 className="font-semibold text-lg mb-4 text-purple-300">Key Deliverables:</h4>
                    <ul className="space-y-2 flex-grow">
                      {item.deliverables.map((deliverable, d_idx) => (
                        <motion.li 
                          key={d_idx}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: (index * 0.15) + (d_idx * 0.1), duration: 0.4 }}
                        >
                           <button onClick={() => setSelectedItem(deliverable)} className="w-full text-left flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800/50 transition-colors duration-200">
                             <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                            <span className="flex-grow text-gray-300">{deliverable.title}</span>
                            <span className="text-xs text-purple-400 flex items-center gap-1">Learn More <ArrowRight className="w-3 h-3" /></span>
                           </button>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="bg-slate-900 border-slate-700 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold gradient-text">{selectedItem?.title}</DialogTitle>
          </DialogHeader>
          <DialogDescription className="text-gray-300 leading-relaxed py-4">
            {selectedItem?.details}
          </DialogDescription>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ScopeOfWork;