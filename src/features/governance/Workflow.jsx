import React from 'react'
import { FiClock, FiUser } from "react-icons/fi";
import { HiArrowsRightLeft } from "react-icons/hi2";
const steps = [
  {
    id: 1,
    title: "Document Verification",
    sla: "2 days",
    owner: "Compliance",
  },
  {
    id: 2,
    title: "Identity Proofing",
    sla: "1 day",
    owner: "Compliance",
  },
  {
    id: 3,
    title: "Background Screening",
    sla: "5 days",
    owner: "HR",
  },
  {
    id: 4,
    title: "IT Provisioning",
    sla: "2 days",
    owner: "Admin",
  },
  {
    id: 5,
    title: "Final Approval",
    sla: "1 day",
    owner: "Hiring Manager",
  },
];
const transitions = [
  {
    from: "Doc Verification",
    to: "Identity Proofing",
    condition: "All Docs Signed",
    auto: true,
  },
  {
    from: "Identity Proofing",
    to: "Background Screening",
    condition: "ID Verified",
    auto: true,
  },
  {
    from: "Background Screening",
    to: "IT Provisioning",
    condition: "Clean Report",
    auto: false,
  },
];
const Workflow = () => {
  return (
     <div className='flex'>
       <div className="flex flex-col p-5 w-[65%] gap-5">
        <div className='p-5 border-2 border-gray-30 shadow-sm rounded-xl '>
        <h2 className="text-lg font-bold">Stage Configuration</h2>
        <p className="text-lg font-semibold text-gray-500 mb-6">
        Sequence and SLA ownership for the global onboarding lifecycle.
        </p>
         <div className='flex flex-col'>
          {steps.map((step, index) => (
          <div key={step.id} className="flex gap-4 h-[120px] text-lg font-bold">
            <div className="flex flex-col items-center pt-2">
              <div className="rounded-full border-2 border-blue-400 text-blue-400 font-bold flex items-center justify-center bg-blue-50 px-5 py-3">
                {step.id}
              </div>
              {index !== steps.length - 1 && (
                <div className="border-l-2 flex-1  bg-blue-200 bg-gray-500 shadow-sm" />
              )}
            </div>
            <div className='px-5 w-full'>
            <div className="flex-1 border-2 rounded-lg p-4 border-gray-30 shadow-sm mt-4">
              <h3 className=" text-gray-800">
                {step.title}
              </h3>
              <div className="flex items-center gap-6 mt-2  text-gray-500">
                <span className="flex items-center gap-1">
                  <FiClock className="text-base w-5 h-5" />
                  SLA: {step.sla}
                </span>
                <span className="flex items-center gap-1 text-blue-300">
                  <FiUser className=" w-5 h-5" />
                  Owner: {step.owner}
                </span>
              </div>
            </div>
            </div>
          </div>
        ))}
        </div>  
        </div>
            <div className="border-2 border-gray-30 shadow-sm rounded-xl p-6">
            <h2 className="text-lg font-bold">Transition Rules Matrix</h2>
              <p className="text-lg font-semibold text-gray-500 mb-6">
                Define logic gates between onboarding stages.
            </p>
        <div className="overflow-x-auto">
        <table className="w-full font-semibold text-lg">
          <thead>
            <tr className="text-left text-gray-500">
              <th className="pb-3">From State</th>
              <th className="pb-3 text-center">Action</th>
              <th className="pb-3 ">To State</th>
              <th className="pb-3 ">Activation Logic</th>
              <th className="pb-3 text-right">Auto-Trigger</th>
            </tr>
          </thead>

          <tbody>
            {transitions.map((row, index) => (
              <tr key={index} className="">
                <td className="py-6 text-blue-500 ">
                  {row.from}
                </td>
                <td className="py-6 text-center text-gray-500">
                  <HiArrowsRightLeft className="inline text-2xl" />
                </td>
                <td className="py-6 text-gray-800">
                  {row.to}
                </td>
                <td className="py-6 text-gray-500 italic">
                  Condition: {row.condition}
                </td>
                <td className="py-6 text-right">
                  {row.auto ? (
                    <span className="px-3 py-1 rounded-full bg-blue-400 text-white">
                      Enabled
                    </span>
                  ) : (
                    <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                      Manual
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </div>
    <div className='flex flex-col gap-3 border-2 border-gray-30 rounded-xl p-5 w-[35%] mt-5'>
        <div className='flex flex-col gap-2'>
            <p className='text-lg xl:text-xl font-bold'>
                Escalation Rules
            </p>
            <p className='text-lg text-gray-500 font-semibold text-left'>
                Define automated excalation triggers.
            </p>
        </div>
        <div className='flex flex-col gap-3 p-5 rounded-xl bg-blue-100 border-2 border-blue-200 shadow-sm '>
            <div className='flex justify-between font-semibold items-center xl:text-lg'>
                <p className='px-3 py-1 rounded-full border-2 border-gray-300'>
                    Level 1-Internal
                </p>
                <p className='italic text-gray-500'>
                    24h Past SLA
                </p>
            </div>
            <p className='font-bold text-lg xl:text-xl'>
                Notify Hiring Manager & HR Lead
            </p>
            <p className='xl:text-lg font-semibold text-gray-500'>
                Automatic Slack & Mail notification triggered.
            </p>
        </div>
        <div className='flex flex-col gap-3 p-5 rounded-xl bg-red-100 border-2 border-red-200 shadow-sm '>
            <div className='flex justify-between font-semibold items-center xl:text-lg'>
                <p className='px-3 py-1 rounded-full bg-red-500 text-white'>
                    Level 2-Executive
                </p>
                <p className='italic text-red-500'>
                    24h Past SLA
                </p>
            </div>
            <p className='font-bold text-lg xl:text-xl'>
                Notify Hiring Manager & HR Lead
            </p>
            <p className='xl:text-lg font-semibold text-gray-500'>
                Automatic Slack & Mail notification triggered.
            </p>
        </div>
        <div className='border-b-2 border-gray-30 shadow-sm mt-4'/>
          <div className='p-5 gap-5 flex flex-col'>
            <p className='font-bold text-lg xl:text-xl'>
                Treshold Settings
            </p>
            <div className='flex justify-between text-gray-500'>
                <p className='font-bold xl:text-lg'>
                    Risk Threshold (%)
                </p>
                <input type='text' placeholder='' className='w-[40px] xl:w-[80px] h-[40px] border-2 border-gray-300 shadow-sm rounded-md'/>
            </div>
             <div className='flex justify-between text-gray-500'>
                <p className='font-bold xl:text-lg'>
                    Stall Warning (Hrs)
                </p>
                <input type='text' placeholder='' className='w-[40px] xl:w-[80px] h-[40px] border-2 border-gray-300 shadow-sm rounded-md'/>
            </div>
          </div>
    </div>
    </div>
  )
}

export default Workflow