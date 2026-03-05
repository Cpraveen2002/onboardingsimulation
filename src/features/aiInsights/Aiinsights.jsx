import React from 'react'
import Heatmap from './Heatmap';
import { GoClock } from "react-icons/go";
import Rskdistribution from './Rskdistribution';
const Aiinsights = () => {
  return (
    <div className='flex flex-col gap-5'>
        <div className='flex justify-between'>
            <div>
                <p className='text-lg xl:text-xl font-bold'>
                    AI Insights Center
                </p>
                <p className='font-semibold xl:text-lg text-gray-500'>
                    Predictive analytics and optimization engine for enterprise onbording
                </p>
            </div>
            <div className='font-bold flex gap-4 items-center'>
                <button className='px-4 py-2 border-2 border-gray-30 rounded-md'>
                    Filter View
                </button>
                <button className='px-4 py-2 border-2 border-gray-30 rounded-md'>
                    Export Report
                </button>
                <button className='px-4 py-2 border-2 border-gray-30 rounded-md bg-blue-500 text-white'>
                    Run Refresh
                </button>
            </div>
        </div>
        <div className='grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4'>
           <div className='border-2 border-gray-30 px-5 py-10 shadow-sm rounded-md shadow-sm gap-3 flex flex-col'>
                <p className='font-bold xl:text-lg text-gray-500'>
                    SLA Breach Prediction
                </p>
                <p className='font-bold text-lg xl:text-xl'>
                    14 Cases
                </p>
                <div className='flex items-center font-medium text-gray-500 gap-1'>
                    <GoClock/>
                    <p>
                        Within next 72 hours
                    </p>
                </div>
           </div>
           <div className='border-2 border-gray-30 px-5 py-10 shadow-sm rounded-md shadow-sm gap-3 flex flex-col'>
                <p className='font-bold xl:text-lg text-gray-500'>
                    Avg. Risk Velocity
                </p>
                <p className='font-bold text-lg xl:text-xl'>
                    0.42
                </p>
                <div className='flex items-center font-medium text-gray-500 gap-1'>
                    <GoClock/>
                    <p>
                        Daily Risk escalation rate
                    </p>
                </div>
           </div>
           <div className='border-2 border-gray-30 px-5 py-10 shadow-sm rounded-md shadow-sm gap-3 flex flex-col'>
                <p className='font-bold xl:text-lg text-gray-500'>
                    Predicted Throughput
                </p>
                <p className='font-bold text-lg xl:text-xl'>
                    88%
                </p>
                <div className='flex items-center font-medium text-gray-500 gap-1'>
                    <GoClock/>
                    <p>
                        Estimated Q3 completion
                    </p>
                </div>
           </div>
           <div className='border-2 border-gray-30 px-5 py-10 shadow-sm rounded-md shadow-sm gap-3 flex flex-col'>
                <p className='font-bold xl:text-lg text-gray-500'>
                    Bottleneck Intesity
                </p>
                <p className='font-bold text-lg xl:text-xl'>
                    High
                </p>
                <div className='flex items-center font-medium text-gray-500 gap-1'>
                    <GoClock/>
                    <p>
                        Legal stage congestion
                    </p>
                </div>
           </div>
        </div>
        <div className='flex w-full gap-5'>
            <div className='w-[70%] space-y-5'>
               <Heatmap/>
               <Rskdistribution/>
            </div>
            <div className='p-5 rounded-xl border-2 border-gray-30 shadow-sm bg-blue-50 w-[30%] space-y-4'>
                <p className='text-lg xl:text-xl font-bold'>
                    Recommendations
                </p>
                <p className='xl:text-lg text-gray-500 font-semibold'>
                    Automated suggestionns to reduce cycle time and risk.
                </p>
                <div className='border-2 border-gray-30 shadow-sm rounded-xl space-y-2 p-5 bg-white'>
                     <div className='flex justify-between items-center'>
                        <p className='text-white font-semibold px-2 py-1 bg-blue-500 rounded-full'>High Impact</p>
                        <p className='font-semibold text-gray-500'>
                            EFFICIENCY
                        </p>
                     </div>
                     <p className='font-bold xl:text-lg text-left'>
                        Automate Document Verification for Tech Roles
                     </p>
                     <p className='text-gray-500 font-semibold text-left'>
                        AI detected a 4.2 day delay in "Background Check" stage specifically for Engineering.
                     </p>
                </div>
                <div className='border-2 border-gray-30 shadow-sm rounded-xl space-y-2 p-5 bg-white'>
                     <div className='flex justify-between items-center'>
                        <p className=' font-semibold px-2 py-1 rounded-full border-2 border-gray-30 shadow-sm'>Low Impact</p>
                        <p className='font-semibold text-gray-500'>
                            COMPLIANCE
                        </p>
                     </div>
                     <p className='font-bold xl:text-lg text-left'>
                        Automate Document Verification for Tech Roles
                     </p>
                     <p className='text-gray-500 font-semibold text-left'>
                        AI detected a 4.2 day delay in "Background Check" stage specifically for Engineering.
                     </p>
                </div>   
                <div className='border-2 border-gray-30 shadow-sm rounded-xl space-y-2 p-5 bg-white'>
                     <div className='flex justify-between items-center'>
                        <p className='text-white font-semibold px-2 py-1 bg-blue-500 rounded-full'>High Impact</p>
                        <p className='font-semibold text-gray-500'>
                            EFFICIENCY
                        </p>
                     </div>
                     <p className='font-bold xl:text-lg text-left'>
                        Automate Document Verification for Tech Roles
                     </p>
                     <p className='text-gray-500 font-semibold text-left'>
                        AI detected a 4.2 day delay in "Background Check" stage specifically for Engineering.
                     </p>
                </div>   
                <div className='border-2 border-gray-30 shadow-sm rounded-xl space-y-2 p-5 bg-white'>
                     <div className='flex justify-between items-center'>
                        <p className='font-semibold px-2 py-1 bg-gray-200 rounded-full'>Medium Impact</p>
                        <p className='font-semibold text-gray-500'>
                            RESOURCE
                        </p>
                     </div>
                     <p className='font-bold xl:text-lg text-left'>
                        Automate Document Verification for Tech Roles
                     </p>
                     <p className='text-gray-500 font-semibold text-left'>
                        AI detected a 4.2 day delay in "Background Check" stage specifically for Engineering.
                     </p>
                </div>   
                 <div className='border-2 border-gray-30 shadow-sm rounded-xl space-y-2 p-5 bg-white'>
                     <div className='flex justify-between items-center'>
                        <p className=' font-semibold px-2 py-1 border-2 border-gray-30 shadow-sm rounded-full'>Low Impact</p>
                        <p className='font-semibold text-gray-500'>
                            EFFICIENCY
                        </p>
                     </div>
                     <p className='font-bold xl:text-lg text-left'>
                        Automate Document Verification for Tech Roles
                     </p>
                     <p className='text-gray-500 font-semibold text-left'>
                        AI detected a 4.2 day delay in "Background Check" stage specifically for Engineering.
                     </p>
                </div> 
                <div className='px-5 border-2 border-dashed border-black-500 rounded-md py-5 bg-white flex justify-center font-bold xl:text-lg items-center w-full'>
                   View All insights(12)
                </div>  
            </div>
        </div>
    </div>
  )
}

export default Aiinsights