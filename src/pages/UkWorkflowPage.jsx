import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Users, Bot, Search, Target, Settings, Zap, BarChart, Mic, MessageCircle, Mail, Briefcase, BrainCircuit } from 'lucide-react';
import Footer from '@/components/Footer';

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const Section = ({ title, icon: Icon, children }) => (
  <motion.section 
    className="mb-16"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.6 }}
  >
    <div className="flex items-center mb-6">
      <div className="p-3 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg mr-4">
        <Icon className="h-8 w-8 text-white" />
      </div>
      <h2 className="text-3xl md:text-4xl font-black text-white">{title}</h2>
    </div>
    <div className="glass-effect p-8 rounded-2xl border border-slate-700">
      {children}
    </div>
  </motion.section>
);

const UkWorkflowPage = () => {
  const whoForItems = [
    { title: "Estate Agents & Brokers", description: "Capture, qualify, and nurture property enquiries automatically across socials and Google searches." },
    { title: "Property Investment Firms", description: "Source serious buyers, sellers, and investors across UK regions." },
    { title: "Relocation & Advisory Services", description: "Connect with individuals/families planning to move." },
    { title: "Auctioneers & Developers", description: "Find motivated buyers and sellers for listings and property auctions." }
  ];

  const whatItDoesItems = [
    { icon: Search, title: "Multi-platform Search", description: "Scans Rightmove, Zoopla, OnTheMarket, PropertyPal, LinkedIn, Reddit, Twitter (X), Facebook groups, and property news sites." },
    { icon: Bot, title: "AI Qualification", description: "Distinguishes genuine prospects from competitors, agents, or low-quality contacts." },
    { icon: Users, title: "Contact Extraction", description: "Captures emails, phone numbers, WhatsApp details, and LinkedIn profiles where available." },
    { icon: Target, title: "Lead Scoring", description: "Ranks leads on a 1–100 scale based on buying intent, budget, urgency, and quality of details." },
    { icon: Settings, title: "Automated Organization", description: "Stores qualified leads in Google Sheets or CRM, tagged with follow-up priority." }
  ];
  
  const keyFeatures = [
    "Captures new leads from any source via webhook.",
    "Performs instant data validation and cleanup to ensure quality.",
    "Uses advanced AI to classify lead intent & urgency (buying, selling, simple inquiry).",
    "Can integrate with external APIs to verify property listing details in real-time.",
    "Applies a data-driven lead score and pushes structured data to your CRM or Google Sheets.",
  ];

  const scheduledFeatures = [
    "Can be triggered on-demand or on a recurring schedule to perform deep market analysis.",
    "Fetches and analyzes external content from any web source via HTTP request.",
    "AI-powered data extraction to pull structured insights from unstructured text.",
    "Utilizes a Langchain Agent for complex research tasks and automated content creation.",
    "Integrates specialist tools like calculators and real-time web search for dynamic data.",
    "Outputs comprehensive reports to Google Docs & Google Sheets for documentation and tracking.",
  ];

  const outreachFeatures = [
      "Instantly triggers a workflow when a new lead requires outreach.",
      "Generates hyper-personalized call scripts in real-time based on lead data.",
      "Leverages ElevenLabs AI for natural, human-like voices in multiple languages and accents.",
      "Places calls automatically using the Twilio API.",
      "AI listens to and analyzes call responses to extract key information like budget, intent, and timeline.",
      "Dynamically updates lead scores and CRM status based on the call's outcome.",
      "Logs all results and call summaries into Google Sheets for full transparency.",
      "Generates a concise, AI-written call summary for quick agent review.",
      "Includes robust error handling and alerts for failed interactions.",
  ];

  const followUpFeatures = [
    "If a lead is qualified as “Interested” during the AI call:",
    "Triggers an automated, personalized email drip sequence with relevant property offers.",
    "Sends a WhatsApp message with brochures, virtual tour videos, or appointment confirmations.",
    "Dispatches SMS reminders for upcoming calls, viewings, or important deadlines.",
    "The AI continuously monitors responses and adjusts the follow-up cadence automatically to match engagement.",
    "Guarantees that no high-intent lead is ever lost or forgotten after initial qualification.",
  ];

  return (
    <>
      <Helmet>
        <title>UK Workflow - Laskon Proposals</title>
        <meta name="description" content="Detailed overview of the UK Local Real Estate Lead Generation & Automation Workflow." />
      </Helmet>
      
      <div className="min-h-screen bg-slate-950 text-white font-sans">
        <header className="py-8 px-4 md:px-8 relative">
            <Button asChild variant="outline" className="absolute top-8 left-4 md:left-8 bg-slate-800 border-slate-700 hover:bg-slate-700">
                <Link to="/">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Proposal
                </Link>
            </Button>
            <div className="text-center pt-16">
                <motion.h1 
                  className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 mb-4"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                >
                    UK Real Estate AI Models
                </motion.h1>
                <motion.p 
                  className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                >
                    Two powerful, distinct AI systems designed to dominate the UK property market.
                </motion.p>
            </div>
        </header>

        <main className="px-4 md:px-8 py-16 max-w-7xl mx-auto">
        
          <div className="text-center mb-16">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="inline-block bg-slate-800 text-purple-300 font-bold text-sm px-4 py-2 rounded-full mb-4"
              >
                MODEL 1
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-black text-white">The Prospector: UK Lead Generation Engine</h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto mt-4">An always-on, AI-driven engine that proactively scours the UK's digital landscape to find your next client before they even find you.</p>
          </div>
          
          <Section title="Who It’s For" icon={Users}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {whoForItems.map((item, index) => (
                      <motion.div key={index} variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }}>
                          <h3 className="text-xl font-bold text-purple-300 mb-2">{item.title}</h3>
                          <p className="text-gray-400">{item.description}</p>
                      </motion.div>
                  ))}
              </div>
          </Section>

          <Section title="How It Works" icon={Zap}>
            <p className="text-lg text-gray-300 mb-6">The Prospector continuously scans UK property portals and social platforms for buying, selling, or investing signals. This creates a 24/7 prospecting engine that never sleeps.</p>
            <p className="text-lg text-gray-300">Every few hours, results are analyzed by an AI engine which extracts relevant leads with contact details, filters out irrelevant noise, assigns a lead score to prioritize outreach, and organizes everything into a central sheet or CRM for your team.</p>
          </Section>
          
          <Section title="What It Does" icon={Search}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {whatItDoesItems.map((item, index) => (
                      <motion.div key={index} variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} className="flex items-start space-x-4">
                          <div className="flex-shrink-0 text-purple-400 mt-1"><item.icon className="h-6 w-6" /></div>
                          <div>
                            <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                            <p className="text-gray-400">{item.description}</p>
                          </div>
                      </motion.div>
                  ))}
              </div>
          </Section>

          <Section title="Customization Possibilities" icon={Settings}>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 list-disc list-inside text-gray-300 text-lg">
                <li><span className="font-semibold text-white">Target markets:</span> Focus on luxury, commercial, auctions, or regional searches.</li>
                <li><span className="font-semibold text-white">Frequency:</span> Adjust scans from every 6 hours to hourly.</li>
                <li><span className="font-semibold text-white">Add more sources:</span> Gumtree, SpareRoom, niche forums.</li>
                <li><span className="font-semibold text-white">Lead criteria:</span> Custom AI scoring for specific buyer profiles.</li>
                <li><span className="font-semibold text-white">CRM integrations:</span> Push to Salesforce, HubSpot, GoHighLevel.</li>
            </ul>
          </Section>

          <Section title="Expected Results" icon={BarChart}>
            <ul className="space-y-4 text-gray-300 text-lg">
                <li className="flex items-center"><Zap className="h-5 w-5 mr-3 text-green-400" /> 10–50 qualified UK property leads daily.</li>
                <li className="flex items-center"><Zap className="h-5 w-5 mr-3 text-green-400" /> Save 5–6 hours per day on manual research.</li>
                <li className="flex items-center"><Zap className="h-5 w-5 mr-3 text-green-400" /> Higher close rates thanks to AI-driven scoring.</li>
                <li className="flex items-center"><Zap className="h-5 w-5 mr-3 text-green-400" /> Always-on prospecting across portals and social platforms.</li>
                <li className="flex items-center"><Zap className="h-5 w-5 mr-3 text-green-400" /> Unified system for B2C and B2B lead generation.</li>
            </ul>
          </Section>

          <motion.div
            className="my-20 text-center p-10 rounded-2xl bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-800"
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
              <h2 className="text-3xl font-extrabold text-white mb-4">The Bottom Line for The Prospector</h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto">This model delivers a scalable, AI-powered lead generation engine. By combining portal scraping, social listening, and automated qualification, it ensures your pipeline stays full with high-intent leads while your team spends time closing deals, not chasing data.</p>
          </motion.div>
          
          <div className="text-center mb-16 pt-10">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="inline-block bg-slate-800 text-cyan-300 font-bold text-sm px-4 py-2 rounded-full mb-4"
              >
                MODEL 2
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-black text-white">The Closer: AI-Powered Engagement & Follow-up System</h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto mt-4">An end-to-end automation system that takes leads, qualifies them with AI-driven voice calls, and nurtures them through intelligent, multi-channel follow-ups.</p>
          </div>

          <Section title="Who It's For" icon={Briefcase}>
            <ul className="list-none space-y-4 text-gray-300 text-lg">
              <li>Real estate agencies & brokerages managing high lead volumes.</li>
              <li>Individual agents seeking automated qualification and outreach like a one-person army.</li>
              <li>Property tech companies developing AI-driven engagement systems.</li>
              <li>Marketing & inside-sales teams needing structured lead data and automated follow-ups.</li>
            </ul>
          </Section>
          
          <Section title="Incoming Web Lead Qualification & Scoring" icon={Zap}>
            <ul className="list-disc list-inside space-y-2 text-gray-300 text-lg">
              {keyFeatures.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </Section>

          <Section title="Scheduled AI Research & Content Generation" icon={BrainCircuit}>
            <ul className="list-disc list-inside space-y-2 text-gray-300 text-lg">
              {scheduledFeatures.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </Section>

          <Section title="Automated Lead Outreach & Voice Call Qualification" icon={Mic}>
            <ul className="list-disc list-inside space-y-2 text-gray-300 text-lg">
              {outreachFeatures.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </Section>

          <Section title="Multi-Channel Follow-Up Workflow" icon={MessageCircle}>
            <ul className="list-disc list-inside space-y-2 text-gray-300 text-lg">
              {followUpFeatures.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </Section>

          <motion.div
            className="mt-20 text-center p-10 rounded-2xl bg-gradient-to-r from-green-900/50 to-cyan-900/50 border border-green-800"
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-extrabold text-white mb-4">Outcome of The Closer</h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">A complete, end-to-end AI system that captures, cleans, qualifies, and nurtures leads via multi-channel automation. It provides structured, AI-generated summaries and reporting, freeing up your team to focus on what they do best: closing deals.</p>
          </motion.div>

        </main>
        <Footer />
      </div>
    </>
  );
};

export default UkWorkflowPage;