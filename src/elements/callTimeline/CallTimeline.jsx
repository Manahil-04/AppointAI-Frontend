import { FiClock, FiPhone, FiUser, FiPhoneCall } from "react-icons/fi";
import { motion } from 'framer-motion';

// Define a custom color for the theme (consistent with your dashboard)
const PHUNMED_COLOR = '#6B46C1'; // A vibrant purple
const PHUNMED_LIGHT_COLOR = '#805AD5'; // A lighter shade for accents
const PHUNMED_VERY_LIGHT_COLOR = '#EDE9FE'; // A very light purple for backgrounds

// Modern CallTimeline Component
const CallTimeline = ({ logs }) => {
  const getTypeIcon = (type) => {
    // Ensure icons use the PHUNMED_COLOR for visibility
    const iconColor = PHUNMED_COLOR;
    switch (type.toLowerCase()) {
      case 'inbound':
        return <FiPhone className="w-4 h-4" style={{ color: iconColor }} />;
      case 'outbound':
        return <FiPhoneCall className="w-4 h-4" style={{ color: iconColor }} />;
      default:
        return <FiUser className="w-4 h-4" style={{ color: iconColor }} />;
    }
  };

  const getTypeColor = (type) => {
    switch (type.toLowerCase()) {
      case 'inbound':
        return { bg: PHUNMED_COLOR, ring: 'ring-purple-200', text: 'text-purple-600' };
      case 'outbound':
        return { bg: '#A78BFA', ring: 'ring-indigo-200', text: 'text-indigo-600' }; // Using a lighter purple/indigo for outbound
      default:
        return { bg: '#48BB78', ring: 'ring-green-200', text: 'text-green-600' }; // Using a green for default/other types
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 h-[400px] flex flex-col relative overflow-hidden">
      {/* Background decoration - Adjusted to theme colors */}
      <div
        className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-purple-50 to-transparent rounded-full translate-y-20 -translate-x-20"
        style={{ backgroundColor: `${PHUNMED_COLOR}1A` }} // Use a very light tint of PHUNMED_COLOR
      ></div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-xl" style={{ backgroundColor: PHUNMED_VERY_LIGHT_COLOR }}>
            <FiClock className="w-5 h-5" style={{ color: PHUNMED_COLOR }} />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white" style={{ color: PHUNMED_COLOR }}>Recent Activity</h3>
        </div>
      </div>

      <div className="space-y-6 overflow-y-auto h-full pr-2 relative z-10">
        {logs.map((log, idx) => {
          const typeColor = getTypeColor(log.type);
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="flex items-start gap-4 group hover:bg-gray-50 dark:hover:bg-gray-700 p-3 rounded-xl transition-all duration-200 -mx-3"
            >
              {/* Timeline line - Adjusted for lighter gray */}
              {idx !== logs.length - 1 && (
                <div className="absolute left-10 top-16 w-px h-12 bg-gradient-to-b from-gray-200 to-transparent dark:from-gray-600"></div>
              )}

              {/* Icon container - Removed 'text-white' as icon color is now set inline */}
              <div className={`ml-4 w-8 h-8 ${typeColor.bg} rounded-xl flex items-center justify-center shadow-md ring-4 ${typeColor.ring} relative z-10`}>
                {getTypeIcon(log.type)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-gray-800 dark:text-white">{log.time}</span>
                  <span className={`px-2 py-1 text-xs font-medium ${typeColor.text} bg-gray-100 dark:bg-gray-700 rounded-full`}>
                    {log.type}
                  </span>
                </div>
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1">{log.patient}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{log.summary}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default CallTimeline;
