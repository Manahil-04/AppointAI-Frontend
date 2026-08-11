import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const Table = ({ headers, rows, rowVariants }) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm custom-scrollbar">
      <table className="min-w-full table-auto text-sm text-left text-gray-700 dark:text-gray-300">
        <thead className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white uppercase tracking-wider text-xs font-semibold">
          <tr>
            {headers.map((header, idx) => (
              <th key={idx} className="px-5 py-3 whitespace-nowrap">{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <motion.tr
              key={idx}
              variants={rowVariants}
              initial="initial"
              animate="animate"
              whileHover={{
                scaleY: 1.01,
                backgroundColor: 'rgba(107, 70, 193, 0.08)',
                transition: { duration: 0.15 },
              }}
              className={clsx(
                'transition-all duration-150 border-b last:border-b-0',
                idx % 2 === 0
                  ? 'bg-white dark:bg-gray-900/50'
                  : 'bg-gray-50 dark:bg-gray-800/70',
                'border-gray-100 dark:border-gray-700'
              )}
            >
              {Object.values(row).map((cell, cellIdx) => (
                <td
                  key={cellIdx}
                  className={clsx(
                    'px-5 py-3',
                    typeof cell === 'object' && cell.color ? cell.color : ''
                  )}
                >
                  {typeof cell === 'object' && cell.value ? cell.value : cell}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
