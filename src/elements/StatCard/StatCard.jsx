import React from 'react';
import { motion } from 'framer-motion';

const colorVariants = {
  blue: 'bg-blue-100 text-blue-600',
  green: 'bg-green-100 text-green-600',
  purple: 'bg-purple-100 text-purple-600',
  amber: 'bg-amber-100 text-amber-600',
};

const StatCard = ({ item, index, hoveredCard, setHoveredCard, variants }) => {
  const isHovered = hoveredCard === index;
  const colorClass = colorVariants[item.color] || 'bg-gray-100 text-gray-600';

  return (
    <motion.div
      className="p-5 rounded-2xl bg-white shadow-lg dark:bg-gray-800 border border-gray-200 dark:border-gray-700 transition-all duration-200"
      variants={variants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      onMouseEnter={() => setHoveredCard(index)}
      onMouseLeave={() => setHoveredCard(null)}
    >
      <div className="flex items-center gap-4 mb-4">
        <div className={`p-3 rounded-full text-xl ${colorClass}`}>
          {item.icon}
        </div>
        <div>
          <div className="text-sm font-medium text-gray-500 dark:text-gray-400">{item.label}</div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{item.value}</div>
        </div>
      </div>
      <div className="flex items-center gap-2 text-sm">
        {item.diff !== 0 ? (
          <span className={`font-semibold ${item.diff > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {item.diff > 0 ? '+' : ''}
            {item.diff}
          </span>
        ) : (
          <span className="text-gray-400">No change</span>
        )}
        <span className="text-gray-500 dark:text-gray-400">this week</span>
      </div>
    </motion.div>
  );
};

export default StatCard;
