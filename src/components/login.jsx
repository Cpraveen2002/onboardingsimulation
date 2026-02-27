import React from 'react'
import { useNavigate } from 'react-router-dom'

export const Login = ({isLoggin, setisLoggin}) => {
  const navigate = useNavigate()

  const handleSubmit = () => {
    setisLoggin(true);
    navigate('/content');
  }

  return (
    <div className='shadow-md rounded-md flex flex-col w-full lg:w-[25%] px-10 py-20 flex justify-start items-start mx-4' >
      <p className='font-bold'>
        Login Here
      </p>
      <div className='flex flex-col items-center w-full p-2'>
        <div className='w-full'>
          <p className='font-semibold px-2 py-4'>UserName</p>
          <input type='text' placeholder='username' className='rounded-md border-2 px-4 h-[50px] w-full'/>
          <p className='font-semibold px-2 py-4'>
            Password
          </p>
          <input type='text' placeholder='password' className='rounded-md border-2 px-4 h-[50px] w-full'/>
        </div>
        <button 
          type="button"
          onClick={handleSubmit}
          className='font-bold shadow-md px-6 py-2 mt-6 bg-blue-500 text-white rounded-md hover:bg-blue-600'>
          Submit
        </button>
      </div>
    </div>
  )
}
