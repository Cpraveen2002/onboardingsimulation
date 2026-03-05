import React, { useState } from 'react'
import { IoIosSearch } from "react-icons/io";
import { CiFilter } from "react-icons/ci";
import image from'../../assets/images.webp'
import { GoClock } from "react-icons/go";
import Documentsrequire from './Documentsrequire';
import Aiprofile from './Aiprofile';
import Audit from './Audit';
const Compliance = () => {
    const[complianceTab, setComplianceTab] = useState("documenttab");
  return (
    <div className='flex flex-col gap-4'>
       <div className='flex  justify-between'>
            <div>
                <p className='font-bold text-lg xl:text-xl'>
                    Compliance Hub
                </p>
                <p className='font-semibold text-gray-500 text-left xl:text-lg'>
                    Monitor candidate risk profiles and validate onboardinng documentation.
                </p>
            </div>
            <div className='flex gap-2'>
                <button className='font-bold px-5 py-3 border-2 border-black rounded-md'>
                    Export Audit Log
                </button>
                <button className='font-bold text-white bg-blue-500 px-7 py-3 rounded-md'>
                    Policy Scan
                </button>
            </div>
        </div> 
        <div className='grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3'>
            <div className='p-10 border-2 border-gray-30 gap-3 rounded-md shadow-sm flex flex-col justify-center items-center'>
                <p className='font-bold text-gray-500 xl:text-xl'>
                    Cases Under Review
                </p>
                <p className='font-bold text-xl xl:text-2xl'>
                    24
                </p>
            </div>
            <div className='p-10 border-2 border-gray-30 gap-3 rounded-md shadow-sm flex flex-col justify-center items-center'>
                <p className='font-bold text-gray-500 xl:text-xl'>
                    Missing Documents
                </p>
                <p className='font-bold text-xl xl:text-2xl'>
                    112
                </p>
            </div>
            <div className='p-10 border-2 border-gray-30 gap-3 rounded-md shadow-sm flex flex-col justify-center items-center'>
                <p className='font-bold text-gray-500 xl:text-xl'>
                    Policy Conflicts
                </p>
                <p className='font-bold text-xl xl:text-2xl'>
                    7
                </p>
            </div>
            <div className='p-10 border-2 border-gray-30 gap-3 rounded-md shadow-sm flex flex-col justify-center items-center'>
                <p className='font-bold text-gray-500 xl:text-xl'>
                    SLA Breaches
                </p>
                <p className='font-bold text-xl xl:text-2xl'>
                    2
                </p>
            </div>
        </div>
        <div className='flex gap-4 items-start'>
            <div className='flex flex-col gap-3 border-2 border-gray-30 rounded-md p-5 w-[40%] shadow-sm'>
                <div className='flex justify-between items-center'>
                    <p className='font-bold text-lg xl:text-xl flex gap-3'>
                        Case Queue <span className='bg-blue-100 px-1 rounded-full font-semibold'>
                           12
                        </span>
                    </p>
                    <div className=' flex gap-4'>
                        <IoIosSearch className='w-6 h-6'/>
                        <CiFilter className='w-6 h-6'/>
                    </div>
                </div>
                <div className='flex flex-col gap-4 items-start w-full border-2 border-gray-30 p-5 rounded-md shadow-sm'>
                    <div className='flex justify-between items-center gap-3 w-full'>
                        <div className='flex gap-2'>
                           <img src={image} className='w-[50px] rounded-full h-[60px]'/>
                        <div>
                            <p className='font-bold'>
                                Sarah Jerkins
                            </p>
                            <p className='text-gray-500 font-semibold'>
                                Senior Financial Analyst
                            </p>
                        </div>
                        </div>
                        <p className='font-bold border-2 border-gray-30 rounded-full px-2 py-1'>
                            CF-8802
                        </p>
                    </div>
                    <div className='flex flex-col gap-2 w-full'>
                        <div className='font-semibold flex justify-between'>
                            <p>Verification Progress</p>
                            <span>40%</span>
                        </div>
                          <div className="h-3 w-full rounded-full bg-gray-200">
                            <div className="h-3 rounded-full bg-blue-500 transition-all"  style={{ width: `${40}%` }} />
                             </div>
                    </div>
                    <div className='flex justify-between w-full items-center'>
                        <p className='bg-red-300 border-1 border-red-400 rounded-full px-2 font-semibold'>
                            Risk:72%
                        </p>
                        <div className='flex gap-2 items-center font-semibold rounded-full border-2 border-gray-30 px-1'>
                            <GoClock className='w-4 h-4'/>
                            <span>
                                4h 12m
                            </span>
                        </div>
                    </div>
                </div>
                <div className='flex flex-col gap-4 items-start w-full border-2 border-gray-30 p-5 rounded-md shadow-sm'>
                    <div className='flex justify-between items-center gap-3 w-full'>
                        <div className='flex gap-2'>
                           <img src={image} className='w-[50px] rounded-full h-[60px]'/>
                        <div>
                            <p className='font-bold'>
                                Sarah Jerkins
                            </p>
                            <p className='text-gray-500 font-semibold'>
                                Senior Financial Analyst
                            </p>
                        </div>
                        </div>
                        <p className='font-bold border-2 border-gray-30 rounded-full px-2 py-1'>
                            CF-8802
                        </p>
                    </div>
                    <div className='flex flex-col gap-2 w-full'>
                        <div className='font-semibold flex justify-between'>
                            <p>Verification Progress</p>
                            <span>40%</span>
                        </div>
                          <div className="h-3 w-full rounded-full bg-gray-200">
                            <div className="h-3 rounded-full bg-blue-500 transition-all"  style={{ width: `${40}%` }} />
                             </div>
                    </div>
                    <div className='flex justify-between w-full items-center'>
                        <p className='bg-red-300 border-1 border-red-400 rounded-full px-2 font-semibold'>
                            Risk:72%
                        </p>
                        <div className='flex gap-2 items-center font-semibold rounded-full border-2 border-gray-30 px-1'>
                            <GoClock className='w-4 h-4'/>
                            <span>
                                4h 12m
                            </span>
                        </div>
                    </div>
                </div>
                <div className='flex flex-col gap-4 items-start w-full border-2 border-gray-30 p-5 rounded-md shadow-sm'>
                    <div className='flex justify-between items-center gap-3 w-full'>
                        <div className='flex gap-2'>
                           <img src={image} className='w-[50px] rounded-full h-[60px]'/>
                        <div>
                            <p className='font-bold'>
                                Sarah Jerkins
                            </p>
                            <p className='text-gray-500 font-semibold'>
                                Senior Financial Analyst
                            </p>
                        </div>
                        </div>
                        <p className='font-bold border-2 border-gray-30 rounded-full px-2 py-1'>
                            CF-8802
                        </p>
                    </div>
                    <div className='flex flex-col gap-2 w-full'>
                        <div className='font-semibold flex justify-between'>
                            <p>Verification Progress</p>
                            <span>40%</span>
                        </div>
                          <div className="h-3 w-full rounded-full bg-gray-200">
                            <div className="h-3 rounded-full bg-blue-500 transition-all"  style={{ width: `${40}%` }} />
                             </div>
                    </div>
                    <div className='flex justify-between w-full items-center'>
                        <p className='bg-red-300 border-1 border-red-400 rounded-full px-2 font-semibold'>
                            Risk:72%
                        </p>
                        <div className='flex gap-2 items-center font-semibold rounded-full border-2 border-gray-30 px-1'>
                            <GoClock className='w-4 h-4'/>
                            <span>
                                4h 12m
                            </span>
                        </div>
                    </div>
                </div>
                <div className='flex flex-col gap-4 items-start w-full border-2 border-gray-30 p-5 rounded-md shadow-sm'>
                    <div className='flex justify-between items-center gap-3 w-full'>
                        <div className='flex gap-2'>
                           <img src={image} className='w-[50px] rounded-full h-[60px]'/>
                        <div>
                            <p className='font-bold'>
                                Sarah Jerkins
                            </p>
                            <p className='text-gray-500 font-semibold'>
                                Senior Financial Analyst
                            </p>
                        </div>
                        </div>
                        <p className='font-bold border-2 border-gray-30 rounded-full px-2 py-1'>
                            CF-8802
                        </p>
                    </div>
                    <div className='flex flex-col gap-2 w-full'>
                        <div className='font-semibold flex justify-between'>
                            <p>Verification Progress</p>
                            <span>40%</span>
                        </div>
                          <div className="h-3 w-full rounded-full bg-gray-200">
                            <div className="h-3 rounded-full bg-blue-500 transition-all"  style={{ width: `${40}%` }} />
                             </div>
                    </div>
                    <div className='flex justify-between w-full items-center'>
                        <p className='bg-red-300 border-1 border-red-400 rounded-full px-2 font-semibold'>
                            Risk:72%
                        </p>
                        <div className='flex gap-2 items-center font-semibold rounded-full border-2 border-gray-30 px-1'>
                            <GoClock className='w-4 h-4'/>
                            <span>
                                4h 12m
                            </span>
                        </div>
                    </div>
                </div>
                <button className='font-bold text-gray-500 shadow-sm rounded-md border-2 border-black-600 py-2'>
                    Load More Cases
                </button>
            </div>
            <div className='flex flex-col gap-3 p-5 border-2 border-gray-30 w-[70%] rounded-md shadow-sm'>
                <div className='flex justify-between items-center pb-4 border-b-2'>
                    <div className='flex gap-3 items-center'>
                        <img src={image} className='w-[70px] rounded-full'/>
                        <div>
                            <p className='font-bold text-lg xl:text-xl'>
                                Sarah Jerkins
                            </p>
                            <p className='font-bold text-gray-500  xl:text-lg'>
                                Senoir Financial Analyst
                            </p>
                        </div>
                    </div>
                    <div className='flex gap-3 items-center xl:text-lg'>
                        <button className='font-bold p-3 rounded-md border-2 border-gray-30'>
                            Request Clarification
                        </button>
                        <button className='font-bold py-3 px-5 rounded-md text-white bg-blue-500'>
                            Final Approval
                        </button>
                    </div>
                </div>
                <div className='flex justify-between w-full border-b-2 border-gray-30'>
                      <button className={`w-[30%] font-bold xl:text-lg pb-5 transition-all ${complianceTab === "documenttab" ? 'font-bold border-b-4 border-blue-400 text-black text-xl ' : ' font-semibold'}`}
                      onClick={()=>setComplianceTab("documenttab")}
                      >
                         Required Documents
                      </button>
                      <button className={`w-[30%] font-bold xl:text-lg pb-5 transition-all ${complianceTab === "aiprofile" ? 'font-bold border-b-4 border-blue-400 text-black text-xl ' : ' font-semibold'}`}
                       onClick={()=>setComplianceTab("aiprofile")}>
                        AI Risk Profile
                      </button>
                      <button className={`w-[30%] font-bold xl:text-lg pb-5 transition-all ${complianceTab === "audit" ? 'font-bold border-b-4 border-blue-400 text-black text-xl ' : ' font-semibold'}`}
                       onClick={()=>setComplianceTab("audit")}>
                        Audit Timeline
                      </button>
                </div>
                 <div className='p-5'>
                    {complianceTab === "documenttab" && <Documentsrequire/>}
                    {complianceTab === 'aiprofile' && <Aiprofile/>}
                    {complianceTab === 'audit' && <Audit/>}
                 </div>
                 <div className='flex flex-col gap-4 p-5 border-b-2'>
                    <p className='font-bold text-lg'>
                       Internal Compliance Notes
                    </p>
                     <textarea placeholder='Add persistent notes regarding document validity or manual override justifications' 
                     className='w-full min-h-[150px] text-gray-500 rounded-md shadow-md p-5 font-bold truncate border-2 shadow-sm'
                      rows={5}/>
                      <div className='flex justify-end gap-4 items-center
                      '>
                          <button className='font-bold text-lg px-5 py-2 border-2 rounded-md shadow-sm'>
                            Discord Changes
                          </button>
                          <button className='font-bold text-lg bg-blue-500 rounded-md px-5 py-2 text-white'>
                            Save Verification Note
                          </button>
                      </div>
                    </div>
                 <div className='flex justify-between'>
                    <button className='border-2 border-red-200 rounded-md px-5 py-2 font-bold text-lg'>
                         Reject Application
                    </button>
                    <button className='border-2 border-gray-30 shadow-sm rounded-md px-5 py-2 font-bold text-lg'>
                        Approve Compliance Status
                    </button>
                 </div>
            </div>
        </div>
    </div>
  )
}

export default Compliance