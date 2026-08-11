import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, } from 'recharts';

// Soft dashboard-consistent colors
const PIE_COLORS = ['#B794F4', '#FBB6CE', '#FDE68A', '#90CDF4', '#A0AEC0', '#FEB2B2'];

const CallSuccessPieChart = ({ allCalls }) => {
  // Function to format call outcome data for pie chart
  const formatCallSuccessData = (calls) => {
    const outcomeCounts = {};

    calls.forEach(call => {
      const outcome = call.outcome?.value || 'Unknown';
      if (outcomeCounts[outcome]) {
        outcomeCounts[outcome] += 1;
      } else {
        outcomeCounts[outcome] = 1;
      }
    });

    // Convert to array for recharts
    return Object.entries(outcomeCounts).map(([name, value]) => ({ name, value }));
  };

  const chartData = formatCallSuccessData(allCalls);

  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
          nameKey="name"
        >
          {chartData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={PIE_COLORS[index % PIE_COLORS.length]}
            />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            border: '1px solid #e5e7eb',
            borderRadius: '6px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            padding: '10px',
          }}
          labelStyle={{ color: '#4B5563', fontWeight: 600 }}
          itemStyle={{ color: '#374151' }}
        />
        <Legend wrapperStyle={{ paddingTop: '10px' }} />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default CallSuccessPieChart;
