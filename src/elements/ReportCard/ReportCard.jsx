import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { FiArrowUpRight, FiArrowDownRight, FiDownload } from 'react-icons/fi';

// Define custom colors for the theme (consistent with your dashboard)
const PHUNMED_COLOR = '#6B46C1'; // A vibrant purple
const PHUNMED_LIGHT_COLOR = '#805AD5'; // A lighter shade for accents
const PHUNMED_VERY_LIGHT_COLOR = '#EDE9FE'; // A very light purple for backgrounds

const ReportCard = ({ report, index, hoveredReport, setHoveredReport, cardVariants, buttonVariants }) => {
  const isActive = hoveredReport === index;

  return (
    <motion.div
      key={index}
      variants={cardVariants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      onHoverStart={() => setHoveredReport(index)}
      onHoverEnd={() => setHoveredReport(null)}
      className={clsx(
        'relative bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg p-6 md:p-8 flex flex-col justify-between overflow-hidden',
        'transition-all duration-300 cursor-pointer group', // Added 'group' for advanced hover effects
        {
          'ring-2 ring-offset-2 ring-purple-400 dark:ring-offset-gray-900': isActive // Subtle ring for active state
        }
      )}
    >
      {/* Animated background effect - uses PHUNMED_VERY_LIGHT_COLOR */}
      <motion.div
        className="absolute inset-0 rounded-2xl" // Ensure rounded matches parent
        style={{ background: `linear-gradient(to bottom right, ${PHUNMED_VERY_LIGHT_COLOR} 0%, rgba(255,255,255,0) 100%)` }} // Subtle gradient
        animate={{ opacity: isActive ? 1 : 0 }} // Full opacity when active
        transition={{ duration: 0.3 }}
      />

      <div className="flex items-center gap-4 mb-4 z-10 relative">
        {/* Report icon - Themed background and color */}
        <div className="p-3.5 rounded-full shadow-md" style={{ backgroundColor: `${PHUNMED_COLOR}1A` }}>
          {/* Ensure the icon itself gets the PHUNMED_COLOR */}
          {React.cloneElement(report.icon, {
            className: clsx(report.icon.props.className, 'text-3xl'),
            style: { color: PHUNMED_COLOR }
          })}
        </div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">{report.title}</h2>
      </div>

      <AnimatePresence>
        {/* Description always visible, but animated on hover for emphasis */}
        <motion.p
          initial={{ opacity: 1, y: 0 }} // Start visible
          animate={{ opacity: isActive ? 1 : 1, y: isActive ? 0 : 0 }} // Keep visible, but can animate if needed
          className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6 z-10 relative"
        >
          {report.description}
        </motion.p>
      </AnimatePresence>

      <motion.a
        href={report.file}
        download
        variants={buttonVariants}
        whileHover="hover"
        whileTap="tap"
        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md transition-all duration-200 z-10 relative
                   bg-gradient-to-r from-purple-600 to-indigo-600 text-white
                   hover:from-purple-700 hover:to-indigo-700 hover:shadow-lg
                   focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
      >
        <FiDownload className="text-lg" /> Download PDF
      </motion.a>
    </motion.div>
  );
};

export default ReportCard;