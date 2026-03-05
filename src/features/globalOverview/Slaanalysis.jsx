import React from 'react'
import {AreaChart,Area, XAxis, YAxis,CartesianGrid,Tooltip, ResponsiveContainer} from "recharts";

const data = [
  { month: "Jan", breaches: 45 },
  { month: "Feb", breaches: 50 },
  { month: "Mar", breaches: 38 },
  { month: "Apr", breaches: 48 },
  { month: "May", breaches: 55 },
  { month: "Jun", breaches: 42 },
  { month: "Jul", breaches: 30 },
];
const Slaanalysis = () => {
  return (
        <div className="rounded-xl border bg-white px-10 py-5 w-[65%] space-y-5">
            <h3 className="text-lg xl:text-xl font-bold">SLA Breach Trend Analysis</h3>
            <p className=" text-gray-500 font-semibold mb-4 xl:text-lg">
                Monthly comparison of breach events vs. enterprise performance targets.
             </p>
            <div className='flex items-center justify-center gap-2'>
                <div className='bg-red-500 rounded-full p-4'>
                </div>
                <p className='text-red-500 font-semibold xl:text-lg'>
                    breaches
                </p>
            </div>
      <div className="h-[500px] text-lg font-semibold">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="breachGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#ef4444" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />

            <Area
              type="monotone"
              dataKey="breaches"
              stroke="#ef4444"
              strokeWidth={2}
              fill="url(#breachGradient)"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default Slaanalysis