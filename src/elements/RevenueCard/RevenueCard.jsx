import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { FiArrowUpRight, FiArrowDownRight } from 'react-icons/fi';

// Define custom colors for the theme (consistent with your dashboard)
const PHUNMED_COLOR = '#6B46C1'; // A vibrant purple
const PHUNMED_LIGHT_COLOR = '#805AD5'; // A lighter shade for accents
const PHUNMED_VERY_LIGHT_COLOR = '#EDE9FE'; // A very light purple for backgrounds

const RevenueMetricCard = ({ metric, index, hoveredMetric, setHoveredMetric, cardVariants }) => {
  const isActive = hoveredMetric === index;

  // Determine the color for the value and change indicator based on the metric's color prop
  const getValueColorClass = (colorName) => {
    switch (colorName) {
      case 'green':
        return 'text-green-500 dark:text-green-400'; // Softer green
      case 'red':
        return 'text-red-500 dark:text-red-400';   // Softer red
      case 'blue':
        return 'text-blue-500 dark:text-blue-400';  // Softer blue
      default:
        return 'text-gray-700 dark:text-gray-200'; // Softer gray for default
    }
  };

  const getChangeColorClass = (change) => {
    if (change.startsWith('+')) {
      return 'text-green-500';
    } else if (change.startsWith('-')) {
      return 'text-red-500';
    }
    return 'text-gray-500';
  };

  return (
    <motion.div
      key={index}
      variants={cardVariants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      onHoverStart={() => setHoveredMetric(index)}
      onHoverEnd={() => setHoveredMetric(null)}
      className={clsx(
        'relative bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-lg p-7 flex flex-col gap-4 overflow-hidden', // Increased padding, softer border, rounded-3xl
        'transition-all duration-300 cursor-pointer group',
        {
          'ring-2 ring-offset-2 ring-purple-300 dark:ring-offset-gray-900': isActive // Lighter ring color
        }
      )}
    >
      {/* Animated background effect - uses PHUNMED_VERY_LIGHT_COLOR, very subtle radial gradient */}
      <motion.div
        className="absolute inset-0 rounded-3xl"
        style={{ background: `radial-gradient(circle at top left, ${PHUNMED_VERY_LIGHT_COLOR}33 0%, rgba(255,255,255,0) 70%)` }} // More subtle, radial gradient
        animate={{ opacity: isActive ? 0.8 : 0 }} // Slightly more visible when active
        transition={{ duration: 0.3 }}
      />

      <div className="flex items-center gap-4 z-10 relative">
        {/* Metric icon - Themed background and color, softer shadow */}
        <div className="p-3.5 rounded-full shadow-sm" style={{ backgroundColor: `${PHUNMED_COLOR}0D` }}> {/* Even lighter background tint, softer shadow */}
          {React.cloneElement(metric.icon, {
            className: clsx(metric.icon.props.className, 'text-2xl'), // Slightly smaller icon for sleekness
            style: { color: PHUNMED_COLOR }
          })}
        </div>
        <h2 className="text-lg font-medium text-gray-700 dark:text-gray-200 flex-1">{metric.label}</h2> {/* Less thick font, softer color */}
      </div>

      <div className="flex items-end justify-between z-10 relative mt-2">
        <motion.h3
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className={`text-2xl font-semibold ${getValueColorClass(metric.color)}`} // Reduced font size and weight for sleekness
        >
          {metric.value}
        </motion.h3>
        <span
          className={clsx(
            'text-sm font-medium flex items-center whitespace-nowrap', // Reduced font size and weight
            getChangeColorClass(metric.change)
          )}
        >
          {metric.change}
          {metric.change.startsWith('+') ? (
            <FiArrowUpRight className="ml-1 group-hover:translate-y-[-2px] transition-transform duration-200" />
          ) : (
            <FiArrowDownRight className="ml-1 group-hover:translate-y-[2px] transition-transform duration-200" />
          )}
        </span>
      </div>

      <AnimatePresence>
        {isActive && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="text-xs text-gray-500 dark:text-gray-400 z-10 relative mt-5 pt-5 border-t border-gray-100 dark:border-gray-700 leading-relaxed" // Smaller text, lighter border, more vertical space
          >
            {metric.description}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default RevenueMetricCard;
