import React, { useState, useEffect } from 'react';
import { FiPhoneOutgoing, FiClock, FiTrendingUp } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useDispatch } from 'react-redux';
import callsMiddleware from '../../redux/middleware/callsMiddleware';
import CallTimeline from '../../elements/callTimeline/CallTimeline';
import CallTypeDistributionBar from '../../elements/callTypeDistributionBar/CallTypeDistributionBar';
import Table from '../../elements/Table/Table';
import StatCard from '../../elements/StatCard/StatCard';

// Color constants
const PHUNMED_COLOR = '#6B46C1';
const OUTBOUND_COLOR = '#A78BFA';
const INBOUND_COLOR = '#6B46C1';
const AI_AGENT_COLOR = '#667EEA';
const HUMAN_AGENT_COLOR = '#48BB78';

const CallsPage = () => {
  const dispatch = useDispatch();

  const [hoveredCard, setHoveredCard] = useState(null);
  const [allCalls, setAllCalls] = useState([]);
  const [callsKPIs, setCallsKPIs] = useState([]);
  const [timelineLogs, setTimelineLogs] = useState([]);
  const [callTypeData, setCallTypeData] = useState([]);
  const [inboundCalls, setInboundCalls] = useState([]);
  const [outboundCalls, setOutboundCalls] = useState([]);

  const sectionVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const rowVariants = {
    initial: { opacity: 0, x: -15 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' } },
  };

  const cardVariants = {
    initial: { y: 15, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
    hover: { scale: 1.02, boxShadow: '0 8px 20px rgba(0,0,0,0.08)', transition: { duration: 0.2 } },
  };

  useEffect(() => {
    const fetchCallData = async () => {
      try {
        const response = await dispatch(callsMiddleware.getAllCalls());
        const calls = response.data;
        setAllCalls(calls);

        // --- Compute KPIs ---
        const today = new Date().toISOString().slice(0, 10);
        const callsToday = calls.filter(c => c.createdAt.slice(0, 10) === today);
        const totalCallsToday = callsToday.length;

        const avgDuration = callsToday.length
          ? `${Math.floor(callsToday.reduce((acc, c) => acc + c.duration, 0) / callsToday.length)}s`
          : '0s';

        const successRate = callsToday.length
          ? `${Math.round((callsToday.filter(c => c.success === 'true').length / callsToday.length) * 100)}%`
          : '0%';

        setCallsKPIs([
          { label: 'Total Calls Today', value: totalCallsToday, icon: <FiPhoneOutgoing />, color: 'blue', diff: 0 },
          { label: 'Avg Call Time', value: avgDuration, icon: <FiClock />, color: 'purple', diff: 0 },
          { label: 'Success Rate', value: successRate, icon: <FiTrendingUp />, color: 'green', diff: 0 },
        ]);

        // --- Timeline Logs ---
        const recentLogs = calls
          .slice(-8)
          .reverse()
          .map(call => ({
            time: new Date(call.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            type: call.type,
            patient: call.patient.name,
            summary: call.summary || 'No summary available',
          }));
        setTimelineLogs(recentLogs);

        // --- Call Type Distribution ---
        const inbound = calls.filter(c => c.type === 'Inbound').length;
        const outbound = calls.filter(c => c.type === 'Outbound').length;
        const aiAgent = calls.filter(c => c.agent.includes('Confirm-Agent')).length;
        const humanAgent = calls.filter(c => !c.agent.includes('Confirm-Agent')).length;

        setCallTypeData([
          { label: 'Inbound', value: inbound, color: INBOUND_COLOR },
          { label: 'Outbound', value: outbound, color: OUTBOUND_COLOR },
          { label: 'AI Agent', value: aiAgent, color: AI_AGENT_COLOR },
          { label: 'Human Agent', value: humanAgent, color: HUMAN_AGENT_COLOR },
        ]);

        // --- Inbound Calls Table ---
        const inboundRows = calls
          .filter(c => c.type === 'Inbound')
          .map(c => ({
            Patient: c.patient.name,
            Phone: c.patient.phone,
            Date: c.createdAt.slice(0, 10),
            Time: new Date(c.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            Agent: c.agent,
            Summary: c.summary || 'No summary provided',
          }));
        setInboundCalls(inboundRows);

        // --- Outbound Calls Table ---
        const outboundRows = calls
          .filter(c => c.type === 'Outbound')
          .map(c => ({
            Patient: c.patient.name,
            Phone: c.patient.phone,
            Date: c.createdAt.slice(0, 10),
            Time: new Date(c.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            Agent: c.agent,
            // Purpose: c.purpose || 'No summary provided',
            Summary: c.summary || 'No summary provided',
          }));
        setOutboundCalls(outboundRows);

      } catch (err) {
        console.error("Error fetching calls data: ", err);
      }
    };

    fetchCallData();
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 font-inter p-4 lg:p-8 overflow-y-auto">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        // className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-10 tracking-tight"
        className="text-2xl md:text-2xl font-bold text-center text-gray-900 dark:text-white mb-4 tracking-tight" // Consistent title styling

      >
        Call <span style={{ color: PHUNMED_COLOR }}>Analytics</span>
      </motion.h1>

      <div className="w-full mx-auto max-w-screen-xl">
        {/* KPI Cards */}
        <motion.div
          variants={sectionVariants}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10"
        >
          {callsKPIs.map((item, index) => (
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

        {/* Timeline + Call Type Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10"
        >
          <CallTimeline logs={timelineLogs} />
          <CallTypeDistributionBar data={callTypeData} />
        </motion.div>

        {/* Inbound Calls Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 mb-6"
        >
          <h3 className="font-semibold text-xl mb-6 text-gray-900 dark:text-white" style={{ color: PHUNMED_COLOR }}>
            Inbound Call Logs
          </h3>
          <Table
            headers={['Patient', 'Phone', 'Date', 'Time', 'Agent', 'Summary']}
            rows={inboundCalls.slice(0,5)}
            rowVariants={rowVariants}
          />
        </motion.div>

        {/* Outbound Calls Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 mb-6"
        >
          <h3 className="font-semibold text-xl mb-6 text-gray-900 dark:text-white" style={{ color: PHUNMED_COLOR }}>
            Outbound Calls by AI Agents
          </h3>
          <Table
            headers={['Patient', 'Phone', 'Date', 'Time', 'Agent', 'Summary']}
            rows={outboundCalls.slice(0,5)}
            rowVariants={rowVariants}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default CallsPage;
