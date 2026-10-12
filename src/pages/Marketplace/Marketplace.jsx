import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaSms, FaRobot, FaSearch } from 'react-icons/fa';
import { FiPhoneCall, FiRotateCw, FiUserPlus } from 'react-icons/fi';
import { BRAND_PRIMARY } from '../../theme/colors';

const agentsData = [
  {
    id: 1,
    name: 'Appointment Scheduler',
    description: 'Automates booking appointments via call or chat.',
    basePrice: 15,
    icon: <FaRobot className="text-3xl text-white" />,
  },
  {
    id: 2,
    name: 'Lab Results Notifier',
    description: 'Automatically notifies patients when lab results are ready and sends a secure link to view or discuss them.',
    basePrice: 20,
    icon: <FaPhone className="text-3xl text-white" />,
  },
  {
    id: 3,
    name: 'Intake Assistant',
    description: 'Handles new patient onboarding via SMS/chat.',
    basePrice: 25,
    icon: <FaSms className="text-3xl text-white" />,
  },
  {
    id: 4,
    name: 'Confirm Agent',
    basePrice: 30,
    icon: <FiPhoneCall className="text-3xl text-white" />,
    description:
      'Sends SMS before appointments and calls to confirm/reschedule. Automatically rebooks canceled appointments.',
  },
  {
    id: 5,
    name: 'Rebooking Agent',
    basePrice: 28,
    icon: <FiRotateCw className="text-3xl text-white" />,
    description:
      'Follows up on no-shows or cancellations with SMS and calls to rebook.',
  },
  {
    id: 6,
    name: 'Intake Agent',
    basePrice: 32,
    icon: <FiUserPlus className="text-3xl text-white" />,
    description:
      'Helps new patients complete forms via secure SMS link and follow-up calls.',
  },
];

const addOns = [
  { id: 'chat', label: 'Enable Chat', price: 5 },
  { id: 'sms', label: 'Enable SMS Service', price: 4 },
  { id: 'outboundSms', label: 'Send Outbound SMS', price: 3 },
  { id: 'outboundCall', label: 'Send Outbound Calls', price: 6 },
  { id: 'inboundCall', label: 'Receive Inbound Calls', price: 6 },
];

const Marketplace = () => {
  const [agents] = useState(agentsData);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleAddon = (id) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const calculateTotal = () => {
    if (!selectedAgent) return 0;
    const addOnTotal = selectedAddOns.reduce((acc, id) => {
      const item = addOns.find((a) => a.id === id);
      return acc + (item ? item.price : 0);
    }, 0);
    return selectedAgent.basePrice + addOnTotal;
  };

  const handleSaveConfig = () => {
    alert(`Configuration saved for "${selectedAgent.name}" with total price $${calculateTotal()}`);
  };

  const filteredAgents = agents.filter((a) =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 font-inter p-6 lg:p-8 overflow-y-auto">
     <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-2xl md:text-2xl font-bold text-center text-gray-900 dark:text-white mb-4 tracking-tight" // Consistent title styling
      >
        Agent <span style={{ color: BRAND_PRIMARY }}>Marketplace</span>
      </motion.h1>

      {/* Search Bar */}
      <div className="flex items-center gap-3 mb-6">
        <input
          type="text"
          placeholder="Search agents..."
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button
          className="flex items-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 transition"
        >
          <FaSearch /> Search
        </button>
      </div>

      {/* Agent Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {filteredAgents.map((agent) => (
          <motion.div
            whileHover={{ scale: 1.03 }}
            key={agent.name}
            onClick={() => {
              setSelectedAgent(agent);
              setSelectedAddOns([]);
            }}
            className={`p-6 rounded-2xl shadow-lg cursor-pointer border ${
              selectedAgent?.name === agent.name
                ? 'border-brand-500 bg-brand-50 dark:bg-gray-800'
                : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
            }`}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-brand-500 rounded-full p-3">{agent.icon}</div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{agent.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-300">{agent.description}</p>
              </div>
            </div>
            <p className="text-gray-800 dark:text-white">Base Price: ${agent.basePrice}</p>
          </motion.div>
        ))}
      </div>

      {/* Add-On Selection */}
      {selectedAgent && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700"
        >
          <h3 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
            Customize Agent: <span style={{ color: BRAND_PRIMARY }}>{selectedAgent.name}</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {addOns.map((addon) => (
              <label
                key={addon.id}
                className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-300 dark:border-gray-600"
              >
                <input
                  type="checkbox"
                  className="accent-brand-600 w-5 h-5"
                  checked={selectedAddOns.includes(addon.id)}
                  onChange={() => toggleAddon(addon.id)}
                />
                <span className="text-gray-800 dark:text-white font-medium">
                  {addon.label} <span className="text-sm text-gray-500">(+${addon.price})</span>
                </span>
              </label>
            ))}
          </div>

          <div className="flex justify-between items-center">
            <div className="text-xl font-bold text-gray-900 dark:text-white">
              Total Price: <span style={{ color: BRAND_PRIMARY }}>${calculateTotal()}</span>
            </div>
            <button
              onClick={handleSaveConfig}
              className="bg-brand-600 text-white px-6 py-2 rounded-lg hover:bg-brand-700 transition"
            >
              Save Configuration
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Marketplace;
