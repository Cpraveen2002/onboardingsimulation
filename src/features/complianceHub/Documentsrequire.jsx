import React from 'react'
import { FiDownload, FiExternalLink } from "react-icons/fi";

const Documentsrequire = () => {
    const documents = [
  {
    id: 1,
    name: "Right to Work Verification",
    status: "Verified",
    category: "Legal",
    checked: true,
  },
  {
    id: 2,
    name: "Degree Certificate (MA)",
    status: "Pending",
    category: "Education",
    checked: false,
  },
  {
    id: 3,
    name: "Criminal Record Check",
    status: "Missing",
    category: "Security",
    checked: false,
  },
  {
    id: 4,
    name: "Past Employment Ref #1",
    status: "Rejected",
    category: "Verification",
    checked: false,
  },
  {
    id: 5,
    name: "GDPR Consent Form",
    status: "Verified",
    category: "Policy",
    checked: true,
  },
];
const statusStyles = {
  Verified: "bg-gray-100 text-gray-800",
  Pending: "bg-gray-100 text-gray-700",
  Missing: "bg-gray-200 text-gray-600",
  Rejected: "bg-red-100 text-red-600",
};
  return (
    <div className="w-full overflow-x-auto rounded-xl border-2 bg-white shadow-sm">
      <table className="w-full border-collapse">
        <thead className="bg-gray-50">
          <tr className="text-left border-b-2 font-bold text-gray-500">
            <th className="px-6 py-8">DOCUMENT NAME</th>
            <th className="px-6 py-8">STATUS</th>
            <th className="px-6 py-8">CATEGORY</th>
            <th className="px-6 py-8 text-right">ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((doc) => (
            <tr
              key={doc.id}
              className=" hover:bg-gray-50 transition"
            >
             <td className="px-6 py-8">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={doc.checked}
                    className="h-4 w-4 rounded border-gray-300 "
                  />
                  <span className=" font-semibold text-gray-900">
                    {doc.name}
                  </span>
                </div>
              </td>
              <td className="px-6 py-8">
                <span
                  className={`rounded-full px-3 py-1 font-bold ${statusStyles[doc.status]}`}
                >
                  {doc.status}
                </span>
              </td>
              <td className="px-6 py-8 text-gray-600 font-semibold">
                {doc.category}
              </td>
              <td className="px-6 py-8">
                <div className="flex justify-end gap-4 text-gray-500">
                  <FiDownload className="h-5 w-5 cursor-pointer hover:text-black" />
                  <FiExternalLink className="h-5 w-5 cursor-pointer hover:text-black" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Documentsrequire