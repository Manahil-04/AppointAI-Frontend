import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, } from "recharts";
import { BRAND_PRIMARY } from "../../theme/colors";

// Color constants to match Dashboard
const OUTBOUND_COLOR = '#A78BFA';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length >= 2) {
    return (
      <div className="bg-white p-3 rounded-md shadow-md border border-gray-200">
        <p className="font-semibold text-gray-800">{`Day: ${label}`}</p>
        <p style={{ color: BRAND_PRIMARY }}>{`Inbound: ${payload[0].value}`}</p>
        <p style={{ color: OUTBOUND_COLOR }}>{`Outbound: ${payload[1].value}`}</p>
      </div>
    );
  }
  return null;
};

const CallVolumeChart = ({ allCalls }) => {
  // Function to format call log data into chart-ready data
  const formatCallVolumeData = (calls) => {
    const dayMap = {
      Mon: { day: "Mon", inbound: 0, outbound: 0 },
      Tue: { day: "Tue", inbound: 0, outbound: 0 },
      Wed: { day: "Wed", inbound: 0, outbound: 0 },
      Thu: { day: "Thu", inbound: 0, outbound: 0 },
      Fri: { day: "Fri", inbound: 0, outbound: 0 },
      Sat: { day: "Sat", inbound: 0, outbound: 0 },
      Sun: { day: "Sun", inbound: 0, outbound: 0 },
    };

    calls.forEach(call => {
      const date = new Date(call.createdAt);
      const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
      if (dayMap[dayName]) {
        if (call.type === 'Inbound') {
          dayMap[dayName].inbound += 1;
        } else if (call.type === 'Outbound') {
          dayMap[dayName].outbound += 1;
        }
      }
    });

    return Object.values(dayMap);
  };

  const chartData = formatCallVolumeData(allCalls);

  return (
    <div className="flex-grow">
      <ResponsiveContainer width="100%" height={250}>
        <BarChart
          data={chartData}
          margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis
            dataKey="day"
            stroke="#555"
            fontSize={14}
            tickLine={false}
            axisLine={{ stroke: "#e5e7eb" }}
          />
          <YAxis
            stroke="#555"
            fontSize={14}
            tickLine={false}
            axisLine={{ stroke: "#e5e7eb" }}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: "rgba(0, 0, 0, 0.03)" }}
          />
          <Legend wrapperStyle={{ paddingTop: '5px' }} />
          <Bar
            dataKey="inbound"
            fill={BRAND_PRIMARY}
            radius={[8, 8, 0, 0]}
            animationDuration={600}
          />
          <Bar
            dataKey="outbound"
            fill={OUTBOUND_COLOR}
            radius={[8, 8, 0, 0]}
            animationDuration={600}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CallVolumeChart;
