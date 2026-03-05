import React from 'react'

const Aiview = () => {
  return (
    <div className='px-5 py-5 flex gap-4 w-full items-center'>
        <div className='w-[50%] flex flex-col gap-4 p-5'>
            <div>
                <p className='font-bold'>
                    Predictive Case Analysis
                </p>
                <p className='font-semibold text-left text-gray-500'>
                    ForgeFlow Intelligence Engine recommendations for Sarah Jenkins
                </p>
            </div>
            <div className='flex gap-4 border-l-4 border-blue-400 px-5 pb-2'>
                 <p className='font-bold text-blue-400'>
                     Recommendation:  
                </p>
                <div className='text-gray-700 font-semibold text-left'>
                   <p>
                    Expedite educational check via National Student Clearinghouse integration to reduce stage latency by ~14 hours.
                   </p>
                </div>
            </div>
            <div className='flex gap-3 border-l-4 border-gray-400 px-5 pb-2'>
                 <p className='font-bold text-blue-400'>
                     Alert: 
                </p>
                <div className='text-gray-700 font-semibold text-left'>
                   <p>
                    Historical data suggests 62% breach risk for "Compliance Review" if identity proofing is not verified within 4 hours.
                   </p>
                </div>
            </div>
            <div className='flex gap-3 border-l-4 border-gray-400 px-5 pb-2'>
                 <p className='font-bold text-blue-400 text-left'>
                     Pattern Match:  
                </p>
                <div className='text-gray-700 font-semibold text-left'>
                   <p>
                    Similar high-priority architectural roles in SF department typically close 15% faster when "M. Thompson" is the owner.
                   </p>
                </div>
            </div>
        </div>
        <div className='rounded-md border-2 broder-gray-30 shadow-sm bg-gray-100 px-10 py-10 w-[50%] flex flex-col justify-center items-center'>
            <p className='font-bold text-gray-700'>
                Case Similarity Vector Visualization
            </p>
            <p className='fonnt-semibold text-gray-400'>
                Cross-referencing 24 comparable active cases for bottleneck prediction.
            </p>
        </div>
    </div>
  )
}

export default Aiview