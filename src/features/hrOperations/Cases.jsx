import React from 'react'
import { FaExclamationTriangle } from "react-icons/fa";
import { MdOutlineDangerous } from "react-icons/md";
import { CiClock2 } from "react-icons/ci";

export const Cases = () => {
  return (
    <div className='w-full p-4 '>
          <div className='flex justify-between  w-full '>
            <p className='font-bold'>
               Active Onboarding Cases(4)
            </p>
            <div className='flex gap-2 items-center text-gray-500 font-semibold'>

            <p>
                Sorted by:SLA Priority
            </p>
            <p className='border-l-2 border-gray-400 px-3'>
                View All Cases Create
            </p>
            </div>
          </div>
          <div className='grid grid-cols-2 gap-2 lg:grid-cols-2 xl:grid-cols-2 px-2 py-2'>
               <div className='rounded-md border-2 broder-gray-30 shadow-sm px-4 py-8 flex items-center justify-between'>
                    <div>
                        <p className='font-bold text-gray-500'>
                            FF-9281
                         </p>
                         <p className='font-bold'>
                            Sarah Jenkins
                         </p>
                         <p>
                            Senior Architect
                         </p>
                    </div> 
                    <div>
                        <p className='font-bold text-gray-500'>
                            STAGE
                        </p>
                        <p className='font-bold '>
                            Compliance Review
                        </p>
                    </div> 
                    <div className='flex flex-col gap-3 items-end'>
                        <div className='flex gap-2'>
                            <p className='text-white bg-red-500 rounded-full px-4 py-1'>
                                Exception
                            </p>
                            <p className='font-semibold  rounded-full shadow-sm border-2 border-gray-30 px-4 py-1'>
                                2h 15m
                            </p>
                        </div>
                        <p className='text-gray-500 font-semibold'>
                            Risk Score:<span className='font-bold text-black'>8</span>
                        </p>
                    </div>
               </div>
               <div className='rounded-md border-2 broder-gray-30 shadow-sm px-4 py-8 flex items-center justify-between'>
                    <div>
                        <p className='font-bold text-gray-500'>
                            FF-9281
                         </p>
                         <p className='font-bold'>
                            Sarah Jenkins
                         </p>
                         <p>
                            Senior Architect
                         </p>
                    </div> 
                    <div>
                        <p className='font-bold text-gray-500'>
                            STAGE
                        </p>
                        <p className='font-bold '>
                            Compliance Review
                        </p>
                    </div> 
                    <div className='flex flex-col gap-3 items-end'>
                        <div className='flex gap-2'>
                          
                            <p className='font-semibold  rounded-full shadow-sm border-2 border-gray-30 px-4 py-1'>
                                2h 15m
                            </p>
                        </div>
                        <p className='text-gray-500 font-semibold'>
                            Risk Score:<span className='font-bold text-black'>8</span>
                        </p>
                    </div>
               </div>
                <div className='rounded-md border-2 broder-gray-30 shadow-sm px-4 py-8 flex items-center justify-between'>
                    <div>
                        <p className='font-bold text-gray-500'>
                            FF-9281
                         </p>
                         <p className='font-bold'>
                            Sarah Jenkins
                         </p>
                         <p>
                            Senior Architect
                         </p>
                    </div> 
                    <div>
                        <p className='font-bold text-gray-500'>
                            STAGE
                        </p>
                        <p className='font-bold '>
                            Compliance Review
                        </p>
                    </div> 
                    <div className='flex flex-col gap-3 items-end'>
                        <div className='flex gap-2'>
                            <p className='text-white bg-red-500 rounded-full px-4 py-1'>
                                Exception
                            </p>
                            <p className='font-semibold  rounded-full shadow-sm border-2 border-gray-30 px-4 py-1'>
                                2h 15m
                            </p>
                        </div>
                        <p className='text-gray-500 font-semibold'>
                            Risk Score:<span className='font-bold text-black'>8</span>
                        </p>
                    </div>
               </div>
                <div className='rounded-md border-2 broder-gray-30 shadow-sm px-4 py-8 flex items-center justify-between'>
                    <div>
                        <p className='font-bold text-gray-500'>
                            FF-9281
                         </p>
                         <p className='font-bold'>
                            Sarah Jenkins
                         </p>
                         <p>
                            Senior Architect
                         </p>
                    </div> 
                    <div>
                        <p className='font-bold text-gray-500'>
                            STAGE
                        </p>
                        <p className='font-bold '>
                            Compliance Review
                        </p>
                    </div> 
                    <div className='flex flex-col gap-3 items-end'>
                        <div className='flex gap-2'>
                            
                            <p className='font-semibold  rounded-full shadow-sm border-2 border-gray-30 px-4 py-1'>
                                2h 15m
                            </p>
                        </div>
                        <p className='text-gray-500 font-semibold'>
                            Risk Score:<span className='font-bold text-black'>8</span>
                        </p>
                    </div>
               </div>
                <div className='rounded-md border-2 broder-gray-30 shadow-sm px-4 py-8 flex items-center justify-between'>
                    <div>
                        <p className='font-bold text-gray-500'>
                            FF-9281
                         </p>
                         <p className='font-bold'>
                            Sarah Jenkins
                         </p>
                         <p>
                            Senior Architect
                         </p>
                    </div> 
                    <div>
                        <p className='font-bold text-gray-500'>
                            STAGE
                        </p>
                        <p className='font-bold '>
                            Compliance Review
                        </p>
                    </div> 
                    <div className='flex flex-col gap-3 items-end'>
                        <div className='flex gap-2'>
                            <p className='text-white bg-red-500 rounded-full px-4 py-1'>
                                Exception
                            </p>
                            <p className='font-semibold  rounded-full shadow-sm border-2 border-gray-30 px-4 py-1'>
                                2h 15m
                            </p>
                        </div>
                        <p className='text-gray-500 font-semibold'>
                            Risk Score:<span className='font-bold text-black'>8</span>
                        </p>
                    </div>
               </div>
          </div>
    </div>
  )
}
