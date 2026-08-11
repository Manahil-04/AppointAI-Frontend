import React, { useState } from 'react';
import { FiBarChart2, FiUsers, FiPhoneCall } from 'react-icons/fi';
import { motion } from 'framer-motion';
import ReportCard from '../../elements/ReportCard/ReportCard'; // Assuming this is the updated ReportCard

// Define custom colors for the theme (consistent with your dashboard)
const PHUNMED_COLOR = '#6B46C1'; // A vibrant purple
const PHUNMED_LIGHT_COLOR = '#805AD5'; // A lighter shade for accents
// PHUNMED_VERY_LIGHT_COLOR is defined in ReportCard, not needed here explicitly

const demoReports = [
  {
    title: 'Confirm Agent Performance',
    icon: <FiBarChart2 className="text-3xl" />, // Removed specific color class, will be themed by ReportCard
    description: 'Detailed performance report for Confirm Agent including calls made, confirmations, reschedules, and cancellations.',
    file: '/reports/confirm-agent-report.pdf',
  },
  {
    title: 'Rebooking Agent Performance',
    icon: <FiBarChart2 className="text-3xl" />,
    description: 'Track no-show recoveries, rebooking rates, average recovery time, and agent success rate.',
    file: '/reports/rebooking-agent-report.pdf',
  },
  {
    title: 'Intake Agent Performance',
    icon: <FiBarChart2 className="text-3xl" />,
    description: 'Summary of patient intakes completed, pending, insurance validations, and average form completion time.',
    file: '/reports/intake-agent-report.pdf',
  },
  {
    title: 'Overall Communication Summary',
    icon: <FiUsers className="text-3xl" />,
    description: 'Consolidated report for inbound/outbound calls, success rate, appointment confirmations, and recovery stats.',
    file: '/reports/overall-summary.pdf',
  },
  {
    title: 'Calls & Engagement Summary',
    icon: <FiPhoneCall className="text-3xl" />,
    description: 'Logs total call volume, SMS engagement, call outcomes, and appointment conversions for the selected period.',
    file: '/reports/calls-engagement-report.pdf',
  },
];

const ReportsPage = () => {
  const [hoveredReport, setHoveredReport] = useState(null);

  // Framer Motion card variants, consistent with dashboard theme
  const cardVariants = {
    initial: { y: 15, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
    hover: { scale: 1.02, boxShadow: '0 8px 20px rgba(0,0,0,0.08)', transition: { duration: 0.2 } },
  };

  // Framer Motion button variants, consistent with dashboard theme
  const buttonVariants = {
    hover: { scale: 1.05, boxShadow: '0 4px 12px rgba(107, 70, 193, 0.3)', transition: { duration: 0.2 } }, // Enhanced shadow on hover
    tap: { scale: 0.95 },
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 font-inter p-4 lg:p-8 overflow-y-auto"> {/* Consistent page background and padding */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        // className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-10 tracking-tight" // Consistent title styling
                className="text-2xl md:text-2xl font-bold text-center text-gray-900 dark:text-white mb-4 tracking-tight" // Consistent title styling

      >
        Reports & <span style={{ color: PHUNMED_COLOR }}>Analytics</span>
      </motion.h1>

      <div className="w-full mx-auto max-w-screen-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"> {/* Adjusted grid for more columns on larger screens */}
        {demoReports.map((report, index) => (
          <ReportCard
            key={index}
            report={report}
            index={index}
            hoveredReport={hoveredReport}
            setHoveredReport={setHoveredReport}
            cardVariants={cardVariants}
            buttonVariants={buttonVariants}
          />
        ))}
      </div>
    </div>
  );
};

export default ReportsPage;