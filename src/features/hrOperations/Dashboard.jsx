import React from 'react'

const Dashboard = () => {
  return (
    <div className='grid grid-cols-2 gap-3 lg:grid-cols-4 xl:grid-cols-6 w-full px-2 py-2'>
         <div className='px-4 py-8 rounded-md shadow-md w-full border-2 broder-gray-30 shadow-sm'>
             <p className='font-semibold text-left text-lg'>TOTAL CASES</p>
             <p className='font-bold text-lg'>
                3
             </p>
         </div>
         <div className='px-4 py-8 rounded-md shadow-md w-full border-2 broder-gray-30 shadow-sm'>
             <p className='font-semibold text-left text-lg'>EXCEPTIONS</p>
             <p className='font-bold text-lg'>
                2
             </p>
         </div>
         <div className='px-4 py-8 rounded-md shadow-md w-full border-2 broder-gray-30 shadow-sm'>
             <p className='font-semibold text-left text-lg'>COMPLETED</p>
             <p className='font-bold text-lg'>
                0
             </p>
         </div>
         <div className='px-4 py-8 rounded-md shadow-md w-full border-2 broder-gray-30 shadow-sm'>
             <p className='font-semibold text-left text-lg'> AVG RISK SCORE</p>
             <p className='font-bold text-lg'>
                53
             </p>
         </div>
         <div className='px-4 py-8 rounded-md shadow-md w-full border-2 broder-gray-30 shadow-sm'>
             <p className='font-semibold text-left text-lg'>SLA WARNING COUNT</p>
             <p className='font-bold text-lg'>
                53
             </p>
         </div>
         <div className='px-4 py-8 rounded-md shadow-md w-full border-2 broder-gray-30 shadow-sm'>
             <p className='font-semibold text-left text-lg'> ESCALATED</p>
             <p className='font-bold text-lg'>
                53
             </p>
         </div>
    </div>
  )
}

export default Dashboard