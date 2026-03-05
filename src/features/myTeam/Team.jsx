import React from 'react'
import image from '../../assets/images.webp'
const Team = () => {
  return (
    <div className='flex flex-col gap-5 p-4 '>
        <div className='flex items-center justify-between'>
            <div>
                  <p className='font-bold text-lg xl:text-xl'>
                   Manager Dashboard
                  </p>
                  <p className='font-semibold text-gray-500 text-left xl:text-lg'>
                    Monitor your team's hiring pipeline and pending approvals.
                  </p>
            </div>
            <button className='bg-blue-500 rounded-md px-6 py-4 font-semibold text-white'>
                 Initiate New Hire
            </button>
        </div>
         <div className='grid grid-cols-2 lg:grid-cols-4 gap-3'>
                <div className='p-10 flex flex-col gap-3 rounded-md border-2 broder-gray-30 shadow-sm'>
                    <p className='text-gray-500 font-bold'>
                        TEAM ONBOARDING
                    </p>
                    <p className='font-bold text-xl'>
                        12
                    </p>
                </div>
                <div className='p-10 flex flex-col gap-3 rounded-md border-2 broder-gray-30 shadow-sm'>
                    <p className='text-gray-500 font-bold'>
                        Pending Approvals
                    </p>
                    <p className='font-bold text-xl'>
                        04
                    </p>
                </div>
                <div className='p-10 flex flex-col gap-3 rounded-md border-2 broder-gray-30 shadow-sm'>
                    <p className='text-gray-500 font-bold'>
                        AT RISK CASES
                    </p>
                    <p className='font-bold text-xl'>
                        02
                    </p>
                </div>
                <div className='p-10 flex flex-col gap-3 rounded-md border-2 broder-gray-30 shadow-sm'>
                    <p className='text-gray-500 font-bold'>
                        COMPLETED (MTD)
                    </p>
                    <p className='font-bold text-xl'>
                        08
                    </p>
                </div>
         </div>
         <div className='flex gap-5'>
             <div className='flex flex-col gap-5 p-5 w-[50%] justify-start rounded-md border-2 broder-gray-30 shadow-sm'>
                   <div className='flex justify-between items-center'>
                    <div className='flex gap-2 items-center'>
                       <p className='font-bold text-lg'>
                        Active Pipeline
                       </p>
                       <span className='rounded-full shadow-md p-2 font-bold'>4</span>
                    </div>
                       
                       <p className='text-gray-500 font-semibold'>
                         Sort:Latest
                       </p>
                   </div>
                 <div className='rounded-md border-2 broder-gray-30 shadow-sm p-5 flex justify-between border-l-4 border-blue-500'>
                    <div className='flex gap-3 '>
                        <img src={image} className='w-[60px] h-[80%] rounded-full object-cover'/>
                        <div className='flex flex-col gap-2'>
                            <p className='font-bold text-lg'>
                                Sarah Jenkins
                            </p>
                            <p className='font-semibold text-gray-500'>
                                Senior Frontend Engineer
                            </p>
                            <div className='flex  gap-4 items-center'>
                                <p className='px-2 py-1 rounded-full shadow-md font-semibold'>
                                    Technical Review
                                </p>
                                <p className='font-bold'>
                                    Low Risk.
                                </p>
                            </div>
                        </div>
                    </div>
                    <p className='font-semibold text-gray-500'>
                        FF-1024
                    </p>
                </div> 
                 <div className='rounded-md border-2 broder-gray-30 shadow-sm p-8 flex justify-between'>
                    <div className='flex gap-3 '>
                        <img src={image} className='w-[60px] h-[80%] rounded-full object-cover'/>
                        <div className='flex flex-col gap-2'>
                            <p className='font-bold text-lg'>
                                Sarah Jenkins
                            </p>
                            <p className='font-semibold text-gray-500'>
                                Senior Frontend Engineer
                            </p>
                            <div className='flex  gap-4 items-center'>
                                <p className='px-2 py-1 rounded-full shadow-md font-semibold'>
                                    Technical Review
                                </p>
                                <p className='font-bold'>
                                    Low Risk.
                                </p>
                            </div>
                        </div>
                    </div>
                    <p className='font-semibold text-gray-500'>
                        FF-1024
                    </p>
                </div> 
                <div className='rounded-md border-2 broder-gray-30 shadow-sm p-8 flex justify-between'>
                    <div className='flex gap-3 '>
                        <img src={image} className='w-[60px] h-[80%] rounded-full object-cover'/>
                        <div className='flex flex-col gap-2'>
                            <p className='font-bold text-lg'>
                                Sarah Jenkins
                            </p>
                            <p className='font-semibold text-gray-500'>
                                Senior Frontend Engineer
                            </p>
                            <div className='flex  gap-4 items-center'>
                                <p className='px-2 py-1 rounded-full shadow-md font-semibold'>
                                    Technical Review
                                </p>
                                <p className='font-bold'>
                                    Low Risk.
                                </p>
                            </div>
                        </div>
                    </div>
                    <p className='font-semibold text-gray-500'>
                        FF-1024
                    </p>
                </div> 
                <div className='rounded-md border-2 broder-gray-30 shadow-sm p-8 flex justify-between'>
                    <div className='flex gap-3 '>
                        <img src={image} className='w-[60px] h-[80%] rounded-full object-cover'/>
                        <div className='flex flex-col gap-2'>
                            <p className='font-bold text-lg'>
                                Sarah Jenkins
                            </p>
                            <p className='font-semibold text-gray-500'>
                                Senior Frontend Engineer
                            </p>
                            <div className='flex  gap-4 items-center'>
                                <p className='px-2 py-1 rounded-full shadow-md font-semibold'>
                                    Technical Review
                                </p>
                                <p className='font-bold'>
                                    Low Risk.
                                </p>
                            </div>
                        </div>
                    </div>
                    <p className='font-semibold text-gray-500'>
                        FF-1024
                    </p>
                </div> 
             </div>
             <div className='flex flex-col gap-4 p-5 rounded-md border-2 broder-gray-30 shadow-sm w-[50%]'>
                   <div className='flex justify-between items-center border-b-2 p-4'>
                       <div className='flex gap-5 items-center'>
                           <img src={image} className='w-[100px] h-[100px] rounded-full object-cover'/>
                           <div className='flex flex-col gap-1'>
                            <p className='font-bold text-lg'>
                                Sarah Jerkins
                            </p>
                            <p className='text-gray-500 font-semibold'>
                                Senior Frontend Engineer. Engineering
                            </p>
                           </div>
                       </div>
                       <div className='flex flex-col justify-start items-end'>
                        <p className='font-bold text-gray-500'>
                            EXPECTED START
                        </p>
                        <p className='font-bold text-lg'>
                            Oct 15,2025
                        </p>
                       </div>
                   </div>
                  <div className='flex gap-3'>
                      <div className='flex flex-col gap-1 rounded-md border-2 broder-gray-30 shadow-sm bg-gray-100 w-[50%] p-10'>
                        <p className='font-bold text-gray-500'>
                            Currennt Status
                        </p>
                        <p className='font-bold'>
                            Technical Review
                        </p>
                      </div>
                      <div className='flex flex-col gap-1 rounded-md border-2 broder-gray-30 shadow-sm bg-gray-100 w-[50%] p-10'>
                        <p className='font-bold text-gray-500'>
                            Pending Reequirement
                        </p>
                        <p className='font-bold text-blue-400'>
                            Approve Offer Letter
                        </p>
                      </div>
                  </div> 
                 <div className='flex flex-col gap-5 p-10 rounded-lg bg-blue-100'>
                     <p className=' font-bold text-blue-500 text-lg'>
                        AI  Decision Intelligence
                    </p>
                    <p className='font-semibold'>
                        Candidate demonstrates exceptional React patterns and system designn knowledge. Background checks cleared. Risk is minimal due to strong refernces from Tier 1 tech firms. Recommended actionn: Approve immediately
                        to secure talent before competitor offer expires.
                    </p>
                    <div className='flex justify-start gap-10 text-gray-500 font-semibold'>
                        <p>
                            Confidence: 98.4%
                        </p>
                        <p>
                            Source:  Audit Logs + External
                        </p>
                    </div>  
                </div> 
                <div className='flex flex-col gap-5 px-4 pt-4 pb-10 border-b-2'>
                    <p className='font-bold text-lg'>
                        Add Decision Comments
                    </p>
                    <textarea placeholder='Specify reasons for approval/rejection or request additional info' className='w-full min-h-[150px] text-gray-500 rounded-md border-2 broder-gray-30 shadow-sm p-5 font-bold truncate' rows={5}/>
                </div>
                <div className='font-bold flex gap-5'>
                    <button className='border-2 border-red-500 shadow-sm shadow-red-500 px-12 py-4 rounded-md w-[30%] text-red-500 '>
                        Reject Case
                    </button>
                    <button className='border-2 broder-gray-30 shadow-sm px-12 py-4 rounded-md w-[30%] text-gray-500 '>
                        Request Clarification
                    </button>
                    <button className=' px-12 py-4 rounded-md w-[30%] bg-blue-500 text-white '>
                        Approve Decision
                    </button>
                </div>
             </div>
         </div>
    </div>
  )
}

export default Team