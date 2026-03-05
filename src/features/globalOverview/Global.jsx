import React from 'react'
import Slaanalysis from './Slaanalysis'
import Stagedistribution from './Stagedistribution'
import Performance from './Performance'

const Global = () => {
  return (
    <div className='space-y-5'>
        <div className='flex justify-between items-center'>
            <div>
                <p className='font-bold text-lg xl:text-xl'>
                    Global Onboarding Overview
                </p>
                <p className='font-semibold text-gray-500 xl:text-lg'>
                    Strategic organizational health metrics and performance trends.
                </p>
            </div>
            <div className='px-6 py-3 border-2 border-gray-30 shadow-sm rounded-md'>
                <p className='font-semibold xl:text-lg text-gray-500'>
                   Live Data Feed: Operatinal 
                </p>
            </div>
        </div>
        <div className='grid grid-cols-2 lg:grid-cols-5 xl:grid-cols-6 gap-4'>
           <div className='border-2 border-gray-30 shadow-sm px-5  py-10 rounded-md'>
               <div className='flex justify-between items-center'>
                 <p className='text-gray-500 xl:text-lg text-left font-bold'>
                    Total Active Onboardings
                 </p>
                <p className='border-2 border-gray-30 shadow-sm rounded-full px-3 font-semibold py-1'>
                    +12%
                </p>
               </div>
               <div className='font-bold text-xl xl:text-2xl'>
                 1,284
               </div>
           </div>
           <div className='border-2 border-gray-30 shadow-sm px-5  py-10 rounded-md'>
               <div className='flex justify-between items-center'>
                 <p className='text-gray-500 xl:text-lg text-left font-bold'>
                    SLA Adherence %
                 </p>
                <p className='border-2 border-red-200  rounded-full px-3 font-semibold py-1 text-red-500 bg-gray-50 '>
                   -0.8%
                </p>
               </div>
               <div className='font-bold text-xl xl:text-2xl'>
                  94.2%
               </div>
           </div>
           <div className='border-2 border-gray-30 shadow-sm px-5  py-10 rounded-md'>
               <div className='flex justify-between items-center'>
                 <p className='text-gray-500 xl:text-lg text-left font-bold'>
                    Avg Onnboarding Time
                 </p>
                <p className='border-2 border-gray-30 shadow-sm rounded-full px-3 font-semibold py-1'>
                    -2.1 Days
                </p>
               </div>
               <div className='font-bold text-xl xl:text-2xl'>
                 14.2 Days
               </div>
           </div>
           <div className='border-2 border-gray-30 shadow-sm px-5  py-10 rounded-md'>
               <div className='flex justify-between items-center'>
                 <p className='text-gray-500 xl:text-lg text-left font-bold'>
                    Escalation Rate
                 </p>
                <p className='border-2 border-red-200  rounded-full px-3 font-semibold py-1 text-red-500 bg-gray-50'>
                    +0.5%
                </p>
               </div>
               <div className='font-bold text-xl xl:text-2xl'>
                 1,284
               </div>
           </div>
           <div className='border-2 border-gray-30 shadow-sm px-5  py-10 rounded-md'>
               <div className='flex justify-between items-center'>
                 <p className='text-gray-500 xl:text-lg text-left font-bold'>
                    Enterprise Risk Score
                 </p>
                <p className='border-2 border-gray-30 shadow-sm rounded-full px-3 font-semibold py-1'>
                    Stable
                </p>
               </div>
               <div className='font-bold text-xl xl:text-2xl'>
                 28/100
               </div>
           </div>
        </div>
        <div className='flex gap-5'>
            <Slaanalysis/>
            <Stagedistribution/>
        </div>
        <Performance/>
        <div className='grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5'>
           <div className='border-2 border-gray-30 rounded-md shadow-sm p-10'>
                <p className='xl:text-lg font-bold'>
                    Compliance Health
                </p>
                <p className='text-gray-500 font-semibold text-left'>
                    98.2% of candidates have completed mandatory audit checks for this cycle.
                </p>
           </div>
           <div className='border-2 border-gray-30 rounded-md shadow-sm p-10'>
                <p className='xl:text-lg font-bold'>
                    Compliance Health
                </p>
                <p className='text-gray-500 font-semibold text-left'>
                    98.2% of candidates have completed mandatory audit checks for this cycle.
                </p>
           </div>
           <div className='border-2 border-gray-30 rounded-md shadow-sm p-10'>
                <p className='text-lg xl:text-xl font-bold'>
                    Compliance Health
                </p>
                <p className='text-gray-500 font-semibold text-left xl:text-lg'>
                    98.2% of candidates have completed mandatory audit checks for this cycle.
                </p>
           </div>
        </div>
    </div>
  )
}

export default Global