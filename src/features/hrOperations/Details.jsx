import React, { useState } from 'react'
import { CiClock2 } from "react-icons/ci";
import image from '../../assets/images.webp'
import Tabs from '../../components/Tabs';
import Aiview from './Aiview';
import TimeLine from './TimeLine';
import AuditLog from './AuditLog';
const Details = () => {
    const [tab, setTab] = useState("aiView");
  return (
    <div className='p-4 mt-4 flex flex-col justify-start items-start gap-3'>
        <div className='flex gap-3 w-full'>
            <div className='flex flex-col gap-6 rounded-md border-2 broder-gray-30 shadow-sm px-4 py-4 w-[60%] '>
                   <div className='flex items-center w-full justify-between border-b-2 py-2'>
                        <div className='flex gap-2 items-center'>
                        <img src={image} className='w-[100px] h-[80px] object-cover rounded-full'/>
                        <div>
                            <p className='font-bold text-lg'>
                                Sarah Jenkins
                            </p>
                            <p className='font-bold text-gray-500'>
                                SENIOR ARCHITECT . FF-9281
                            </p>
                        </div>
                        </div>
                        <p className='font-semibold text-blue-500 bg-blue-100 rounded-full px-3 py-1'>
                            Compliance Review
                        </p>
                   </div>
                <div className='flex w-full justify-between px-5'>
                    <div>
                        <p className='text-gray-500 font-bold'>
                            ONBOARDING OWNER
                        </p>
                        <p className='font-bold'>
                            M. Thompson
                        </p>
                    </div>
                    <div>
                        <p className='text-gray-500 font-bold'>
                            CASE CREATED
                        </p>
                        <p className='font-bold'>
                           Oct 24, 2023
                        </p>
                    </div>
                    <div>
                        <p className='text-gray-500 font-bold'>
                            ESTIMATED COMPLETION
                        </p>
                        <p className='font-bold'>
                           Nov 12, 2023
                        </p>
                    </div>
                </div>
                 <div className='px-5 border-2 border-dashed border-black-500 rounded-md py-5 mx-5 bg-gray-100'>
                       <p className='font-semibold text-gray-500'>
                          LATEST STAKEHOLDER NOTE
                       </p>
                       <p className='text-left font-semibold'>
                            "Compliance flag raised due to missing educational verfication for 2018-2020 period. Candidate notified."
                       </p>
                </div>
                <div className='flex justify-between mx-5'>
                    <p className='font-bold'>
                        Document Tracker
                    </p>
                    <p className='font-semibold'>
                        View Repository
                    </p>
                </div>
                <div className='grid grid-cols-2 gap-4 lg:grid-cols-2 mx-5 border-b-4 py-5 '>
                    <div className='flex justify-between rounded-md border-2 broder-gray-30 shadow-sm items-center p-5'>
                        <p className='font-semibold'>
                            ID Proof (Passport)
                        </p>
                        <p className='fontt-semibold text-white rounded-full px-4 py-1 bg-blue-500'>
                            Verified
                        </p>
                    </div>
                    <div className='flex justify-between rounded-md border-2 broder-gray-30 shadow-sm items-center p-5'>
                        <p className='font-semibold'>
                           University Transcripts
                        </p>
                        <p className='font-semibold rounded-full px-4 py-1 bg-blue-100 shadow-sm'>
                            Pending Approval
                        </p>
                    </div>
                    <div className='flex justify-between rounded-md border-2 broder-gray-30 shadow-sm items-center p-5'>
                        <p className='font-semibold'>
                            Conflict of Interest Form
                        </p>
                        <p className='font-semibold text-white rounded-full px-4 py-1 bg-red-500'>
                            missing
                        </p>
                    </div>
                    <div className='flex justify-between rounded-md border-2 broder-gray-30 shadow-sm items-center p-5'>
                        <p className='font-semibold'>
                           Employment Contract
                        </p>
                        <p className='font-semibold text-white rounded-full px-4 py-1 bg-blue-500'>
                            Verified
                        </p>
                    </div>
                </div>  
                <div className='flex w-full mx-5 gap-3'>
                    <button className='bg-blue-500 p-5 rounded-md text-white font-bold w-[32%]'>
                        Advance to Next Stage
                    </button>
                    <button className='font-bold p-5 w-[32%] rounded-md border-2 broder-gray-30 shadow-sm'>
                        Send Reminder
                    </button>
                    <button className='p-5 rounded-md border-2 broder-gray-30 shadow-sm w-[32%] font-bold'>
                        Request Document
                    </button>
                </div>
               <button className='font-bold text-white p-5 bg-red-500 rounded-md mx-5'>
                  Trigger Exception
               </button>
            </div>
            <div className='flex flex-col gap-8 rounded-md border-2 broder-gray-30 shadow-sm p-5 w-[40%]'>
                 <div className='flex flex-col gap-1'>
                     <p className='font-bold'>
                        Governance Controls
                     </p>
                     <p className='text-gray-500 font-semibold'>
                        Enterprise compliance and risk oversight layer
                     </p>
                 </div>
                 <div className='border-2 border-red-200 bg-red-50 rounded-md p-5 flex justify-between  items-center'>
                    <div >
                        <p className='font-bold text-red-500'>
                            ESCALATION STATUS
                        </p>
                        <p className='font-bold text-left'>
                            Level 2 - VP Approval Required
                        </p>
                    </div>
                    <p className='text-red-300 font-semibold'>
                        Admin Override
                    </p>
                 </div>
                 <p className='text-gray-600 font-bold p-3'>
                    APPROVAL HIERARCHY
                 </p>
                 <div className='flex flex-col gap-5 px-8 pb-8 border-b-2'>
                      <div>
                        <p className='font-bold'>
                            Hiring Manager
                        </p>
                        <p className='text-gray-500 font-semibold'>
                            Approved by Sarah Miller - Oct 25
                        </p>
                     </div> 
                     <div>
                        <p className='font-bold'>
                            Compliance Officer
                        </p>
                        <p className='text-blue-300 font-semibold'>
                            Pending Verification
                        </p>
                     </div> 
                     <div>
                        <p className='font-bold'>
                            Department VP
                        </p>
                        <p className='text-gray-500 font-semibold'>
                            Awaiting Compliance Clear
                        </p>
                     </div> 
                 </div>
                 <div className='flex justify-between'>
                    <p className='font-bold text-gray-500'>RISK FACTOR BREAKDOWN</p>
                    <p className='font-bold text-blue-500 text-xl'>
                        8/20
                    </p>
                 </div>
                 <div className='flex flex-col gap-3'>
                     <div className='flex justify-between border-b-2 pb-5'>
                           <p className='text-gray-500 font-semibold'>
                             Identity & Background
                           </p>
                           <p className='font-bold'>
                             3.2 pts
                           </p>
                    </div> 
                    <div className='flex justify-between border-b-2 pb-5'>
                           <p className='text-gray-500 font-semibold'>
                             Policy Conflicts
                           </p>
                           <p className='font-bold'>
                             7.5 pts
                           </p>
                    </div> 
                    <div className='flex justify-between border-b-2 pb-5'>
                           <p className='text-gray-500 font-semibold'>
                             SLA Breach Probability
                           </p>
                           <p className='font-bold'>
                             3.5 pts
                           </p>
                    </div> 
                 </div>
            </div>
        </div>
        <div className='rounded-md w-full border-2 broder-gray-30 shadow-sm p-2'>
         <Tabs tab={tab} setTab={setTab}/>
        {tab === 'aiView'  && <Aiview/>}
        {tab === 'timeline' && <TimeLine/>}
        {tab === 'auditLog' && <AuditLog/>}
        </div>
        
    </div>
  )
}

export default Details