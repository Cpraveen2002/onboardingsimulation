import React from 'react'
import { FiBell } from 'react-icons/fi';
import image from '../assets/images.webp'
const Top = ({isLoggin}) => {

  return (
    <div className="flex flex-row w-full justify-between items-center px-4 shadow-md rounded-md px-4 py-4  mt-1 bg-gray-100">
        <div className='flex gap-3 items-center'>
            <p className='text-2xl font-bold text-blue-500 border-r-2 border-gray-300 pr-4'>
                ForgeFlow
            </p>
            <p className=' bg-blue-500 text-white px-3 py-1 font-bold rounded-md'>HR View</p>
        </div>
        <input type='text' placeholder='Search cases, documents, or team members' className='h-[45px] rounded-md shadow-lg w-1/4 p-3 truncate'/>
        <div className='flex gap-3 items-center'>
            <FiBell size={24} className='mr-3'/>
            <div className='border-l-2  border-gray-300 pl-4 flex items-center gap-2'>
                 <div className='flex flex-col items-end'>
                    <p className='font-bold text-lg'>
                        Alex Rivera
                    </p>
                    <p className='font-semibold text-gray-500'>
                        Enterprise Access
                    </p>
                 </div>
                 <img className='w-/3  h-[50px] object-cover rounded-full px-2'
                 src={image}
                 />
            </div>
        </div>

    </div>
  )
}

export default Top