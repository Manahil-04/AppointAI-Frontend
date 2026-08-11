import React, { useState } from 'react';
import { FiPhoneCall, FiRotateCw, FiUserPlus } from 'react-icons/fi';
import { motion } from 'framer-motion';
import AgentCard from '../../elements/AgentCard/AgentCard'; // Assuming this is the themed AgentCard from previous steps

// Define custom colors for the theme (consistent with your dashboard)
const PHUNMED_COLOR = '#6B46C1'; // A vibrant purple
// PHUNMED_LIGHT_COLOR and PHUNMED_VERY_LIGHT_COLOR are defined in AgentCard,
// but included here for context if needed for other elements.
// const PHUNMED_LIGHT_COLOR = '#805AD5';
// const PHUNMED_VERY_LIGHT_COLOR = '#EDE9FE';

const agentsData = [
  {
    name: 'Confirm Agent',
    // The className here will be overridden by inline style in AgentCard for color
    // but text-3xl is consistent with AgentCard's cloneElement
    icon: <FiPhoneCall className="text-3xl text-blue-500" />,
    description:
      'Sends SMS 48h and 24h before appointments. If no reply, the agent PROACTIVELY calls. Patients can confirm or reschedule by tapping a link or talking to the bot. If they cancel, we automatically trigger rebooking.',
    performance: {
      successRate: '92%',
      callsToday: 18,
      avgCallTime: '1m 50s',
    },
    prompt:
      '“Hello, this is PhunMed Confirm Agent. I’m confirming your upcoming appointment. Would you like to confirm, reschedule, or cancel?”',
  },
  {
    name: 'Rebooking Agent',
    icon: <FiRotateCw className="text-3xl text-green-500" />,

    description:
      'Kicks in when someone no-shows or cancels. Sends a follow-up SMS, and if there’s no answer, the agent calls and offers to rebook on the spot. Can also hand off to staff if needed. Tracks recovery rate and reason for the miss.',
    performance: {
      successRate: '86%',
      callsToday: 9,
      avgCallTime: '2m 05s',
    },
    prompt:
      '“Hi, we noticed you missed your appointment. Would you like to reschedule now? I can book it for you immediately.”',
  },
  {
    name: 'Intake Agent',
    icon: <FiUserPlus className="text-3xl text-purple-500" />,
    description:
      'Triggered when a new patient gets added. Sends them a secure link via SMS to complete forms, upload ID, and insurance. If they don’t do it, the agent calls to walk them through or resend the link live. We can run insurance checks if we wire it up to a clearinghouse.',
    performance: {
      successRate: '89%',
      callsToday: 14,
      avgCallTime: '2m 20s',
    },
    prompt:
      '“Welcome to our clinic! I’ll help you complete your patient intake forms. You should have received a secure link via SMS — would you like me to resend it or assist you live?”',
  },
];

const AgentsPage = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  // Framer Motion variants for cards, consistent with dashboard theme
  const cardVariants = {
    initial: { y: 15, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
    hover: { scale: 1.02, boxShadow: '0 8px 20px rgba(0,0,0,0.08)', transition: { duration: 0.2 } },
  };

  // Framer Motion variants for content expansion, consistent with dashboard theme
  const contentVariants = {
    hidden: { opacity: 0, height: 0, marginTop: 0 },
    visible: { opacity: 1, height: 'auto', marginTop: 24, transition: { duration: 0.4, ease: 'easeInOut' } }, // Adjusted marginTop for better spacing
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 font-inter p-4 lg:p-8 overflow-y-auto"> {/* Consistent page background and padding */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
                className="text-2xl md:text-2xl font-bold text-center text-gray-900 dark:text-white mb-4 tracking-tight" // Consistent title styling

        // className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-10 tracking-tight" // Consistent title styling
      >
        AI Communication <span style={{ color: PHUNMED_COLOR }}>Agents</span>
      </motion.h1>

      <div className="w-full mx-auto max-w-screen-xl space-y-6"> {/* Consistent max-width and spacing */}
        {agentsData.map((agent, index) => (
          <AgentCard
            key={index}
            agent={agent}
            index={index}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
            cardVariants={cardVariants}
            contentVariants={contentVariants}
          />
        ))}
      </div>
    </div>
  );
};

export default AgentsPage;
