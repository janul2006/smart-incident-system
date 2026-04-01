import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function ChartView({ incidents }) {
  const dataMap = {};

  incidents.forEach((item) => {
    dataMap[item.type] = (dataMap[item.type] || 0) + 1;
  });

  const data = Object.keys(dataMap).map((key) => ({
    name: key,
    value: dataMap[key],
  }));

  const COLORS = ["#3b82f6", "#22c55e", "#ef4444", "#facc15"];

  return (
    <div className="bg-gray-800 p-4 rounded mb-6">
      <h2 className="text-xl mb-4"> Incident Analytics</h2>

      <PieChart width={400} height={300}>
        <Pie
          data={data}
          dataKey="value"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}