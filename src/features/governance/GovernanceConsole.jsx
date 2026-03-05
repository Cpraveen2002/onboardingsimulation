import React, { useState } from 'react'
import Workflow from './Workflow'

const GovernanceConsole = () => {
    const[consoleTab, setConsoleTab] = useState("workflow")
  return (
    <div className='flex flex-col gap-5'>
        <div className='flex justify-between'>
            <div>
               <p className='font-bold text-lg xl:text-xl'>
                Admin Governance Console
            </p>
            <p className='font-semibold text-gray-500 xl:text-lg'>
                Manage the core engine logic, risk thresholds, and comliance controls.
            </p> 
            </div>
            <div className='flex gap-3 items-center xl:text-lg'>
                <button className='px-5 py-2 font-bold border-2 border-gray-30 rounded-md shadow-sm'>
                    Export System Config
                </button>
                <button className='px-5 py-2 font-bold text-white bg-blue-500 rounded-md '>
                    Create Stage
                </button>
            </div>
        </div>
        <div className='flex justify-between w-full border-b-2 border-gray-30'>
                      <button className={`w-[30%] font-bold xl:text-lg pb-5 transition-all ${consoleTab === "workflow" ? 'font-bold border-b-4 border-blue-400 text-black text-xl ' : ' font-semibold'}`}
                      onClick={()=>setConsoleTab("workflow")}
                      >
                         Workflow Engine
                      </button>
                      <button className={`w-[30%] font-bold xl:text-lg pb-5 transition-all ${consoleTab === "control" ? 'font-bold border-b-4 border-blue-400 text-black text-xl ' : ' font-semibold'}`}
                       onClick={()=>setConsoleTab("control")}>
                        Access Control
                      </button>
                      <button className={`w-[30%] font-bold xl:text-lg pb-5 transition-all ${consoleTab === "integrity" ? 'font-bold border-b-4 border-blue-400 text-black text-xl ' : ' font-semibold'}`}
                       onClick={()=>setConsoleTab("integrity")}>
                        System Integrity
                      </button>
         </div>
        <div>
            {consoleTab === 'workflow' && <Workflow/>}
        </div>
    </div>
  )
}

export default GovernanceConsole