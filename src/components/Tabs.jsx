import React, { useState } from 'react'
import { CiClock2 } from "react-icons/ci";
import { FiShield } from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi";
const Tabs = ({tab,setTab}) => {
    
  return (
    <div className='flex w-full px-1 py-1 mt-3 font-semibold'>
       <button onClick={() => setTab('aiView')} className={`w-1/3 px-3 py-3 flex justify-center items-center gap-2 h-full transition-all ${tab === "aiView" ? 'font-bold border-b-4 border-blue-400 text-black text-xl ' : ' font-semibold'}`}>
        <HiOutlineSparkles/>
        <p> AI INTELLIGENCE VIEW
            </p>
       </button>
       <button onClick={() => setTab('timeline')} className={`flex gap-2 w-1/3 px-3 py-3 h-full items-center justify-center  transition-all ${tab === "timeline" ? 'font-bold border-b-4 border-blue-400 text-black text-lg' : 'font-semibold'}`}>
          <CiClock2/>
          <span>
            CASE TIMELINNE
          </span>
       </button>
       <button onClick={() => setTab('auditLog')} className={`w-1/3 px-3 py-3 flex items-center justify-center gap-2  h-full transition-all ${tab === "auditLog" ? 'font-bold border-b-4 border-blue-400 text-black text-lg' : ' font-semibold'}`}>
         <FiShield/>
          <p>Audit Log
            </p> 
       </button>
          <button onClick={() => setTab('slabreach')} className={`w-1/3 px-3 py-3 flex items-center justify-center gap-2  h-full transition-all ${tab === "slabreach" ? 'font-bold border-b-4 border-blue-400 text-black text-lg' : ' font-semibold'}`}>
         <FiShield/>
          <p>SLA History(New)
            </p> 
       </button>
          <button onClick={() => setTab('doctracker')} className={`w-1/3 px-3 py-3 flex items-center justify-center gap-2  h-full transition-all ${tab === "doctracker" ? 'font-bold border-b-4 border-blue-400 text-black text-lg' : ' font-semibold'}`}>
         <FiShield/>
          <p>Document Tracker
            </p> 
       </button>
    </div>
  )
}

export default Tabs