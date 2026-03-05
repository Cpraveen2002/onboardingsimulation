import React from 'react'
import { Pie, PieChart, Cell, Area, AreaChart, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
const multiBarData = [
    { business: "Engineering", onboarding: 85, volume: 40, risk: 10 },
    { business: "Sales", onboarding: 120, volume: 30, risk: 15 },
    { business: "Marketing", onboarding: 60, volume: 20, risk:8},
    { business: "Operation", onboarding: 95, volume: 40, risk: 10 },
    { business: "Product", onboarding: 70, volume: 25, risk: 5 },
];
const Performance = () => {
  return (
   <div className='w-full flex flex-col gap-1 justify-start items-start shadow-sm border-2 border-gray-30 rounded-md px-4 py-4 text-lg'>
                    <p className='font-bold text-lg'>
                        Workforce Cost Overlay(Planful-ready)
                    </p>
                    <p className='font-semibold text-left text-gray-500 text-lg'>
                        Budget vs Actual vs Forecast(in $M)
                    </p>
                    <div className=' w-[70%] h-[450px]  text-lg font-semibold'>
                        <ResponsiveContainer>
                            <BarChart data={multiBarData} barGap={4}>
                                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                                <XAxis dataKey="business" tick={{ fontSize: 18 }} />
                                <YAxis tick={{ fontSize: 18}} />
                                <Tooltip />

                                <Bar
                                    dataKey="onboarding"
                                    fill="rgb(36, 135, 228)"
                                    radius={[2, 2, 0, 0]}
                                />
                                <Bar
                                    dataKey="volume"
                                    fill="rgb(5, 198, 232)"
                                    radius={[2, 2, 0, 0]}
                                />
                                <Bar
                                    dataKey="risk"
                                    fill="#080808ff"
                                    radius={[2, 2, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
  )
}

export default Performance