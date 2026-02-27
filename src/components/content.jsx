import React from 'react'
import { useNavigate } from 'react-router-dom'
import Dashboard from './Dashboard'
import { Cases } from './Cases.jsx'
import Details from './Details.jsx'
import { TbActivityHeartbeat} from "react-icons/tb";
import {CiUser } from "react-icons/ci";
export const Content = ({setisLoggin}) => {
  const navigate = useNavigate()
  const handleSubmit =()=>{
      setisLoggin(false);
      navigate('/');
  };
  return (
    <div className='shadow-md rounded-md flex flex-col w-full px-2 gap-2'>
        <div className='flex justify-between items-center border-b-2 border-gray-30 py-3'>
            <div>
                <p className='font-bold text-2xl'>
                    HR Operations Center
                </p>
                <p className='font-semibold text-gray-500'>
                    Moniter enterprise-wide onboarding and manage governance exceptions.
                </p>
            </div>
            <div className='flex gap-2'>
                <button className='flex gap-4 font-bold rounded-md shadow-lg px-3 py-2'>
                    <TbActivityHeartbeat size={24}/>
                    <span>
                        System Health
                    </span>
                </button>
                 <button className='flex gap-4 font-bold rounded-md  text-white bg-blue-500 px-3 py-2'>
                    <CiUser size={24}/>
                    <span>
                        New Case intake
                    </span>
                </button>
            </div>
        </div>
      <Dashboard/>
      <Cases/>
      <Details/>
      <button 
        onClick={handleSubmit}
        className='font-bold shadow-md px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors w-fit mt-4'>
        Back to Login
      </button>
    </div>
  )
}
