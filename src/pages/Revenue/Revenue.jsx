import React, { useState } from 'react';
import { FiTrendingUp, FiDollarSign, FiAlertTriangle } from 'react-icons/fi';
import { motion } from 'framer-motion';
import RevenueMetricCard from '../../elements/RevenueCard/RevenueCard'; // Assuming this is an external component

// Define custom colors for the theme (consistent with your dashboard)
const PHUNMED_COLOR = '#6B46C1'; // A vibrant purple
const PHUNMED_LIGHT_COLOR = '#805AD5'; // A lighter shade for accents
const PHUNMED_VERY_LIGHT_COLOR = '#EDE9FE'; // A very light purple for backgrounds

const revenueMetrics = [
  {
    label: 'Estimated Revenue Recovered',
    value: '$12,400',
    change: '+8.5%',
    icon: <FiTrendingUp className="text-3xl" />, // Removed specific color class, will be themed by RevenueMetricCard
    color: 'green', // This color might be used by RevenueMetricCard for its internal styling
    description: 'Revenue recovered from successfully rebooked appointments this month.',
  },
  {
    label: 'Potential Revenue Lost to No-Shows',
    value: '$3,150',
    change: '-2.1%',
    icon: <FiAlertTriangle className="text-3xl" />, // Removed specific color class
    color: 'red',
    description: 'Potential value lost from missed appointments not rebooked.',
  },
  {
    label: '% Revenue Saved Through Automation',
    value: '79%',
    change: '+5.4%',
    icon: <FiDollarSign className="text-3xl" />, // Removed specific color class
    color: 'blue',
    description: 'Portion of revenue preserved by AI-powered confirmations, rebookings, and intakes.',
  },
];

const RevenueRecoveryPage = () => {
  const [hoveredMetric, setHoveredMetric] = useState(null);

  // Framer Motion variants for cards, consistent with dashboard theme
  const cardVariants = {
    initial: { y: 15, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
    hover: { scale: 1.02, boxShadow: '0 8px 20px rgba(0,0,0,0.08)', transition: { duration: 0.2 } },
  };

  // Section entrance animation variants
  const sectionVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  // List item animation variants for insights
  const listItemVariants = {
    initial: { opacity: 0, x: -15 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' } },
  };

  // Progress bar animation variant - uses custom prop for width
  const progressVariants = {
    initial: { width: 0 },
    animate: (width) => ({
      width: `${width}%`,
      transition: { duration: 1.5, ease: 'easeInOut' },
    }),
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 font-inter p-4 lg:p-8 overflow-y-auto">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
                className="text-2xl md:text-2xl font-bold text-center text-gray-900 dark:text-white mb-4 tracking-tight" // Consistent title styling

        // className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-10 tracking-tight"
      >
        Revenue <span style={{ color: PHUNMED_COLOR }}>Recovery</span>
      </motion.h1>

      {/* Summary Metrics */}
      <motion.div
        variants={sectionVariants}
        initial="initial"
        animate="animate"
        className="w-full mx-auto max-w-screen-xl grid grid-cols-1 md:grid-cols-3 gap-6 mb-10"
      >
        {revenueMetrics.map((metric, index) => (
          <RevenueMetricCard
            key={index}
            metric={metric}
            index={index}
            hoveredMetric={hoveredMetric}
            setHoveredMetric={setHoveredMetric}
            cardVariants={cardVariants}
            PHUNMED_COLOR={PHUNMED_COLOR}
            PHUNMED_LIGHT_COLOR={PHUNMED_LIGHT_COLOR}
            PHUNMED_VERY_LIGHT_COLOR={PHUNMED_VERY_LIGHT_COLOR}
          />
        ))}
      </motion.div>

      {/* Progress Bars Section */}
      <motion.div
        variants={sectionVariants}
        initial="initial"
        animate="animate"
        transition={{ ...sectionVariants.animate.transition, delay: 0.2 }}
        className="w-full mx-auto max-w-screen-xl bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg p-6 mb-10"
      >
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6" style={{ color: PHUNMED_COLOR }}>Revenue Preservation Progress</h2>
        <div className="space-y-6">
          {/* Recovered Revenue Progress */}
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-700 dark:text-gray-200 font-medium">Recovered Revenue</span>
              <span className="font-semibold text-gray-800 dark:text-white">$12,400 / $15,000 Goal (82%)</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
              <motion.div
                className="h-4 rounded-full"
                style={{ background: `linear-gradient(to right, ${PHUNMED_COLOR}, ${PHUNMED_LIGHT_COLOR})` }}
                variants={progressVariants}
                initial="initial"
                animate="animate"
                custom={82}
              />
            </div>
          </div>

          {/* Potential Revenue Lost to No-Shows Progress */}
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-700 dark:text-gray-200 font-medium">Revenue Lost to No-Shows</span>
              <span className="font-semibold text-gray-800 dark:text-white">$3,150 / $15,000 Capacity (21%)</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
              <motion.div
                className="h-4 rounded-full"
                style={{ background: `linear-gradient(to right, #EF4444, #F87171)` }}
                variants={progressVariants}
                initial="initial"
                animate="animate"
                custom={21}
              />
            </div>
          </div>

          {/* Automation Savings Progress */}
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-700 dark:text-gray-200 font-medium">Automation Savings Rate</span>
              <span className="font-semibold text-gray-800 dark:text-white">79%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
              <motion.div
                className="h-4 rounded-full"
                style={{ background: `linear-gradient(to right, #48BB78, #6EE7B7)` }}
                variants={progressVariants}
                initial="initial"
                animate="animate"
                custom={79}
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Insights Section */}
      <motion.div
        variants={sectionVariants}
        initial="initial"
        animate="animate"
        transition={{ ...sectionVariants.animate.transition, delay: 0.4 }}
        className="w-full mx-auto max-w-screen-xl bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg p-6 mb-10"
      >
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6" style={{ color: PHUNMED_COLOR }}>Actionable Insights</h2>
        <ul className="list-inside space-y-3 text-gray-700 dark:text-gray-200">
          {[
            {
              title: 'Boost Recovery Strategies',
              text: 'Send follow-up reminders within 24 hours of missed appointments to improve rebooking rates.',
            },
            {
              title: 'Reduce No-Shows',
              text: 'Analyze scheduling patterns on high no-show days to optimize appointment times.',
            },
            {
              title: 'Maximize Automation',
              text: 'Target high-risk demographics with tailored automated confirmation workflows.',
            },
          ].map((insight, index) => (
            <motion.li
              key={index}
              variants={listItemVariants}
              initial="initial"
              animate="animate"
              transition={{ ...listItemVariants.animate.transition, delay: index * 0.1 }}
              className="relative pl-6" // Add padding for custom bullet
            >
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full" style={{ backgroundColor: PHUNMED_COLOR }}></span> {/* Custom bullet */}
              <span className="font-semibold">{insight.title}:</span> {insight.text}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
};

export default RevenueRecoveryPage;
