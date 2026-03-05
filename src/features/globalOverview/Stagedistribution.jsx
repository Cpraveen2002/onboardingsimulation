import React from 'react'
import {PieChart,Pie, Cell,ResponsiveContainer,Tooltip} from "recharts";

const data = [
  { name: "Identity Verification", value: 400, color: "#3b82f6" }, // blue
  { name: "Compliance Review", value: 300, color: "#22e6e6" },     // cyan
  { name: "Manager Approval", value: 200, color: "#000000" },
  { name: "IT Provisioning", value: 150, color: "#111111" },
  { name: "Final Sign-off", value: 100, color: "#1f1f1f" },
];
const Stagedistribution = () => {
  return (
        <div className="rounded-xl border bg-white p-5 w-[35%]">
      <h3 className="text-lg font-bold xl:text-xl">Stage Distribution</h3>
      <p className="font-semibold xl:text-lg text-gray-500 mb-4">
        Breakdown of all active candidates by current workflow stage.
      </p>

      <div className=" ">
        <div className="h-[300px] w-[80%]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                 <Tooltip />
              <Pie
                data={data}
                dataKey="value"
                innerRadius={70}
                outerRadius={120}
                paddingAngle={4}
              >
                {data.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-col gap-3">
          {data.map((item, index) => (
            <div key={index} className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className=" text-gray-700 font-semibold">{item.name}</span>
              </div>
              <span className="font-semibold">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Stagedistribution
