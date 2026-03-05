import React from 'react'
const riskData = [
  { label: "Low", value: 78, color: "bg-black" },
  { label: "Medium", value: 45, color: "bg-black" },
  { label: "High", value: 18, color: "bg-blue-500" },
  { label: "Critical", value: 6, color: "bg-red-500" },
];
const Rskdistribution = () => {
  return (
    <div className="border-2 border-gray-30 shadow-sm rounded-xl p-6">
      <div className="mb-6">
        <h2 className="text-lg font-bold">Case Risk Distribution</h2>
        <p className="font-semibold text-gray-500">
          Visual breakdown of current case volume by AI-assigned risk score.
        </p>
      </div>
      <div className="space-y-6 p-5">
        {riskData.map((item) => (
          <div key={item.label} className="flex items-center gap-4 font-semibold p-5">
            <div className="w-20 text-gray-600">
              {item.label}
            </div>
            <div className="flex-1 relative h-8">
              <div
                className={`h-full rounded-md ${item.color}`}
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Rskdistribution