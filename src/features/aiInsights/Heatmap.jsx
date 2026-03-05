import React from 'react'
const heatmapData = [
  {
    dept: "Engineering",
    vetting: 12,
    legal: 45,
    hardware: 10,
    training: 5,
  },
  {
    dept: "Sales",
    vetting: 8,
    legal: 20,
    hardware: 15,
    training: 40,
  },
  {
    dept: "Finance",
    vetting: 15,
    legal: 35,
    hardware: 5,
    training: 10,
  },
  {
    dept: "Operations",
    vetting: 10,
    legal: 25,
    hardware: 12,
    training: 15,
  },
];
const getHeatClass = (hours) => {
  if (hours >= 35) return "bg-red-100 text-red-600 font-semibold";
  if (hours >= 20) return "bg-orange-50 text-orange-600";
  return "text-gray-700";
};
const Heatmap = () => {
  return (
     <div className="border-2 border-gray-3 shadow-sm rounded-xl p-6">
      <div className="flex items-center justify-between mb-6 border-b-2 border-gray-30 shadow-sm pb-6">
        <div>
          <h2 className="text-lg font-bold">Stage Bottleneck Heatmap</h2>
          <p className=" text-gray-500 font-semibold">
            Predictive delay heat based on historical department performance.
          </p>
        </div>

        <span className="px-3 py-1 font-semibold rounded-full bg-gray-100 text-gray-600">
          Live Forecast
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-gray-500 font-bold">
              <th className="pb-3 ">DEPARTMENT</th>
              <th className="pb-3">VETTING</th>
              <th className="pb-3">LEGAL</th>
              <th className="pb-3">HARDWARE</th>
              <th className="pb-3">TRAINING</th>
            </tr>
          </thead>

          <tbody>
            {heatmapData.map((row, i) => (
              <tr key={i} className=" font-semibold">
                <td className="py-4 ">{row.dept}</td>

                {["vetting", "legal", "hardware", "training"].map((key) => (
                  <td key={key} className="py-4">
                    <div
                      className={`inline-block min-w-[56px] text-center px-3 py-2 rounded-lg ${getHeatClass(
                        row[key]
                      )}`}
                    >
                      {row[key]}h
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center gap-6 mt-6 font-semibold text-gray-500">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded bg-gray-200" />
          Smooth
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded bg-orange-100" />
          Slight Delay
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded bg-red-200" />
          Critical Bottleneck
        </div>
      </div>
    </div>
  )
}

export default Heatmap