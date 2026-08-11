import React from "react";
import { FiPhoneCall } from "react-icons/fi";
import { motion } from "framer-motion";

// Soft but visible color palette
const COLORS = [
  { label: "Inbound", color: "#B794F4" },       // Light Purple
  { label: "Outbound", color: "#FBB6CE" },      // Light Pink
  { label: "AI Agent", color: "#FDE68A" },      // Light Yellow
  { label: "Human Agent", color: "#90CDF4" }    // Light Blue
];

const PHUNMED_COLOR = "#6B46C1";
const PHUNMED_VERY_LIGHT_COLOR = "#EDE9FE";

const CallTypeDistributionBar = ({ data }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  // Inject correct colors based on label
  const coloredData = data.map((item) => {
    const match = COLORS.find((c) => c.label === item.label);
    return {
      ...item,
      color: match?.color || "#CBD5E0", // fallback gray
    };
  });

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 h-[400px] flex flex-col justify-between relative overflow-hidden">
      {/* Decorative Bubble */}
      <div
        className="absolute top-[-40px] right-[-40px] w-32 h-32 bg-gradient-to-bl from-purple-50 to-transparent rounded-full"
        style={{ backgroundColor: `${PHUNMED_COLOR}1A` }}
      />

      {/* Header */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-xl" style={{ backgroundColor: PHUNMED_VERY_LIGHT_COLOR }}>
            <FiPhoneCall className="w-5 h-5" style={{ color: PHUNMED_COLOR }} />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white" style={{ color: PHUNMED_COLOR }}>
            Call Distribution
          </h3>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {coloredData.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-200"
            >
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: item.color, boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}
              ></div>
              <div>
                <span className="font-semibold text-gray-800 dark:text-white block">{item.value}</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

{/* Distribution Bar */}
<div className="relative z-10">
  {/* Rounded outer bar container (no overflow hidden!) */}
  <div className="relative h-8 bg-gray-100 dark:bg-gray-700 shadow-inner rounded-full">
    {/* Flex container to hold bars */}
    <div className="flex h-full rounded-full">
      {coloredData.map((item, i) => (
        <motion.div
          key={i}
          initial={{ width: 0 }}
          animate={{ width: `${(item.value / total) * 100}%` }}
          transition={{ duration: 0.8, delay: i * 0.1 }}
          className="relative group cursor-pointer h-full"
          style={{
            backgroundColor: item.color,
            borderTopLeftRadius: i === 0 ? '9999px' : '0',
            borderBottomLeftRadius: i === 0 ? '9999px' : '0',
            borderTopRightRadius: i === coloredData.length - 1 ? '9999px' : '0',
            borderBottomRightRadius: i === coloredData.length - 1 ? '9999px' : '0',
          }}
        >
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-white bg-opacity-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-full"></div>

          {/* Tooltip */}
          <div className="absolute top-[-48px] left-1/2 -translate-x-1/2 px-3 py-2 bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-lg whitespace-nowrap z-50">
            <div className="font-semibold">{item.label}</div>
            <div>{((item.value / total) * 100).toFixed(1)}%</div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</div>


    </div>
  );
};

export default CallTypeDistributionBar;
