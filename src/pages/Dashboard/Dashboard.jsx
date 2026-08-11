import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { FiPhoneIncoming, FiPhoneOutgoing, FiMessageSquare } from 'react-icons/fi';
import { MdEventAvailable } from 'react-icons/md';
import { motion } from 'framer-motion';
import Table from '../../elements/Table/Table';
import StatCard from '../../elements/StatCard/StatCard';
import CallVolumeChart from '../../elements/callVolumeChart/CallVolumeChart';
import CallSuccessPieChart from '../../elements/callSuccessPieChart/CallSuccessPieChart'; 
import callsMiddleware from '../../redux/middleware/callsMiddleware'

const PHUNMED_COLOR = '#6B46C1';
const PHUNMED_LIGHT_COLOR = '#805AD5';

const Dashboard = () => {
  
  const dispatch = useDispatch();

  // State to hold API response data
  const [hoveredCard, setHoveredCard] = useState(null);
  const [callsData, setCallsData] = useState([]);
  const [allcalls, setAllcalls] = useState([]);
  const [allcallsformated, setAllcallsFormated] = useState([]);  

  useEffect(() => {
    const fetchCallsData = async () => {
      try {
        const allCallsResponse = await dispatch(callsMiddleware.getAllCalls());
        setAllcalls(allCallsResponse.data);  
        setAllcallsFormated(convertCalls(allCallsResponse.data));  

        const inboundResponse = await dispatch(callsMiddleware.getInboundCalls());
        const outboundResponse = await dispatch(callsMiddleware.getOutboundCalls());

        setCallsData([
          { label: 'Inbound Calls', value: inboundResponse.data.length, change: 4.5, diff: 5, icon: <FiPhoneIncoming />, color: 'blue' },
          { label: 'Outbound Calls', value: outboundResponse.data.length, change: -2.1, diff: -3, icon: <FiPhoneOutgoing />, color: 'green' },
          { label: 'SMS Sent', value: 42, change: 3.2, diff: 4, icon: <FiMessageSquare />, color: 'purple' },
          { label: 'Appointments Scheduled', value: 12, change: 1.5, diff: 2, icon: <MdEventAvailable />, color: 'amber' },
        ]);

      } catch (err) {
        console.error("Error fetching call data: ", err);
      }
    };

  fetchCallsData();
  }, [dispatch]);

  const convertCalls = (newCalls) => {
    return newCalls.map(call => {
      
      let outcomeValue = '';
      let outcomeColor = '';

      if (call.success === 'true') {
        outcomeValue = 'Handled';
        outcomeColor = 'text-green-600';
      } else {
        if (call.summary.includes('empty')) {
          outcomeValue = 'No Conversation';
          outcomeColor = 'text-gray-600';
        } else {
          outcomeValue = 'Unhandled';
          outcomeColor = 'text-red-600';
        }
      }

      return {
        name: call.patient.name,
        date: call.createdAt.slice(0, 10), // 'YYYY-MM-DD'
        type: call.type,
        agent: call.agent,
        outcome: {
          value: outcomeValue,
          color: outcomeColor,
        }
      };
    });
  };

  const cardVariants = {
    initial: { y: 15, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
    hover: { scale: 1.02, boxShadow: '0 8px 20px rgba(0,0,0,0.08)', transition: { duration: 0.2 } },
  };

  const sectionVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const rowVariants = {
    initial: { opacity: 0, x: -15 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' } },
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 font-inter p-4 lg:p-8 overflow-y-auto">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="text-2xl md:text-2xl font-bold text-center text-gray-900 dark:text-white mb-4 tracking-tight" // Consistent title styling

        // className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-10 tracking-tight"
      >
        Analytics <span style={{ color: PHUNMED_COLOR }}>Dashboard</span>
      </motion.h1>

      <div className="w-full mx-auto max-w-screen-xl">
        {/* Cards Section */}
        <motion.div
          variants={sectionVariants}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
        >
          {callsData.map((item, index) => (
            <StatCard
              key={index}
              item={item}
              index={index}
              hoveredCard={hoveredCard}
              setHoveredCard={setHoveredCard}
              variants={cardVariants}
            />
          ))}
        </motion.div>

        {/* Charts Section */}
        <motion.div
          variants={sectionVariants}
          initial="initial"
          animate="animate"
          transition={{ ...sectionVariants.animate.transition, delay: 0.1 }}
          className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-10"
        >
          <div className="p-6 rounded-2xl bg-white shadow-lg dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex flex-col">
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white" style={{ color: PHUNMED_COLOR }}>
              Call Volume Trends
            </h3>
            <div className="flex-grow">
              <CallVolumeChart allCalls={allcalls} />
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-white shadow-lg dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex flex-col">
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white" style={{ color: PHUNMED_COLOR }}>
              Call Success Rate
            </h3>
            <div className="flex-grow">
              <CallSuccessPieChart allCalls={allcallsformated} />
            </div>
          </div>
        </motion.div>

        {/* Table Section */}
        <motion.div
          variants={sectionVariants}
          initial="initial"
          animate="animate"
          transition={{ ...sectionVariants.animate.transition, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700"
        >
          <h3 className="font-semibold text-xl mb-6 text-gray-900 dark:text-white" style={{ color: PHUNMED_COLOR }}>
            Recent Call Logs
          </h3>
          <Table
            headers={['Patient', 'Date', 'Type', 'Agent', 'Outcome']}
            rows={allcallsformated.slice(0, 10)}
            rowVariants={rowVariants}
          />
        </motion.div>

      </div>
    </div>
  );
};

export default Dashboard;
