import React from 'react';
import { FiChevronDown, FiChevronUp, FiActivity, FiPhone, FiClock } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const AgentCard = ({ agent, index, activeIndex, setActiveIndex, cardVariants, contentVariants }) => {
  const isActive = activeIndex === index;

  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      onClick={() => setActiveIndex(isActive ? null : index)}
      className={clsx(
        'relative overflow-hidden group cursor-pointer transition-all duration-300 rounded-3xl border',
        'bg-gradient-to-br from-white via-white to-purple-50 dark:from-gray-900 dark:to-gray-800',
        'border-gray-200 dark:border-gray-700 shadow-md hover:shadow-xl'
      )}
    >
      {/* Accent Glow on Hover */}
      <motion.div
        className="absolute inset-0 rounded-3xl pointer-events-none bg-purple-100 opacity-0"
        transition={{ duration: 0.4 }}
      />

      {/* Card Header */}
      <div className="flex items-center gap-6 px-6 py-6 md:px-8 md:py-7">
        {/* Icon */}
        <div className="p-4 rounded-xl bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 text-3xl shadow-inner">
          {agent.icon}
        </div>

        {/* Info */}
        <div className="flex-1">
          <div className="flex justify-between items-center">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
              {agent.name}
            </h2>
            <span className="text-gray-500 text-xl">
              {isActive ? <FiChevronUp /> : <FiChevronDown />}
            </span>
          </div>
          <span className="inline-block mt-1 text-xs font-medium px-3 py-1 bg-purple-200/70 text-purple-800 rounded-full dark:bg-purple-800 dark:text-purple-100">
            AI Communication Agent
          </span>
        </div>
      </div>

      <AnimatePresence>
        {isActive && (
          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="px-6 pb-6 md:px-8 text-gray-700 dark:text-gray-300 space-y-6"
          >
            {/* Description */}
            <p className="text-sm leading-relaxed">{agent.description}</p>

            {/* Stat Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <StatItem icon={<FiActivity />} label="Success Rate" value={agent.performance.successRate} color="text-green-600" />
              <StatItem icon={<FiPhone />} label="Calls Today" value={agent.performance.callsToday} color="text-blue-600" />
              <StatItem icon={<FiClock />} label="Avg Call Time" value={agent.performance.avgCallTime} color="text-purple-600" />
            </div>

            {/* Prompt Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="relative rounded-xl border border-gray-200 dark:border-gray-700 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md p-5"
            >
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Agent Prompt</p>
              <blockquote className="italic text-gray-800 dark:text-gray-100 text-sm leading-relaxed">
                “{agent.prompt}”
              </blockquote>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const StatItem = ({ icon, label, value, color }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.3 }}
    className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl"
  >
    <div className="text-lg text-purple-500">{icon}</div>
    <div>
      <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
      <h3 className={clsx("font-bold text-base", color)}>{value}</h3>
    </div>
  </motion.div>
);

export default AgentCard;
