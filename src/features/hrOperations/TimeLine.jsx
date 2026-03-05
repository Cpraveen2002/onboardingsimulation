import React from 'react'
import { CiClock2 } from "react-icons/ci";
const TimeLine = () => {
  const iconStyle = { strokeWidth: 1.5 };
  
  return (
    <div className='rounded-md shadow-md px-4 py-5 flex flex-col gap-3 w-full'>
         <p className='font-bold'>
            State Progression Timeline
         </p>
         <div className='flex gap-3 shadow-md rounded-md px-2 py-4'>
            <div className='bg-blue-100 rounded-lg px-4 py-4'>
                <CiClock2 size={18} style={iconStyle}/>
            </div>
            <div>
                <p className='font-bold'>
                    OVERRIDE:set status to completed.
                </p>
                <p className='font-semibold text-gray-500'>
                    20 Feb 2026, 11:39 pm by HR
                </p>
            </div>
         </div>
          <div className='flex gap-3 shadow-md rounded-md px-2 py-4'>
            <div className='bg-blue-100 rounded-lg px-4 py-4'>
                <CiClock2 size={18} style={iconStyle}/>
            </div>
            <div>
                <p className='font-bold'>
                    OVERRIDE:set status to completed.
                </p>
                <p className='font-semibold text-gray-500'>
                    20 Feb 2026, 11:39 pm by HR
                </p>
            </div>
         </div>
          <div className='flex gap-3 shadow-md rounded-md px-2 py-4'>
            <div className='bg-blue-100 rounded-lg px-4 py-4'>
                <CiClock2 size={18} style={iconStyle}/>
            </div>
            <div>
                <p className='font-bold'>
                    OVERRIDE:set status to completed.
                </p>
                <p className='font-semibold text-gray-500'>
                    20 Feb 2026, 11:39 pm by HR
                </p>
            </div>
         </div>
          <div className='flex gap-3 shadow-md rounded-md px-2 py-4'>
            <div className='bg-blue-100 rounded-lg px-4 py-4'>
                <CiClock2 size={18} style={iconStyle}/>
            </div>
            <div>
                <p className='font-bold'>
                    OVERRIDE:set status to completed.
                </p>
                <p className='font-semibold text-gray-500'>
                    20 Feb 2026, 11:39 pm by HR
                </p>
            </div>
         </div>
          <div className='flex gap-3 shadow-md rounded-md px-2 py-4'>
            <div className='bg-blue-100 rounded-lg px-4 py-4'>
                <CiClock2 size={18} style={iconStyle}/>
            </div>
            <div>
                <p className='font-bold'>
                    OVERRIDE:set status to completed.
                </p>
                <p className='font-semibold text-gray-500'>
                    20 Feb 2026, 11:39 pm by HR
                </p>
            </div>
         </div>
    </div>
  )
}

export default TimeLine