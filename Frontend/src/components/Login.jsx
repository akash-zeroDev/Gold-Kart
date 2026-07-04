import React from 'react'
import { useNavigate } from 'react-router-dom'
function Login() {
  const navigate=useNavigate();

  return (
    <>

      <div className='w-full h-screen bg-[#f7f5ef] relative '>
        <div className='bg-[#f9f8f3] shadow-lg outline-1 outline-amber-500/25 w-[37vw] lg:h-[80vh] rounded-lg  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>

          {/* Logo */}
          <div className='mt-4 absolute left-1/2 -translate-x-1/2  rounded-full flex items-center bg-amber-500 h-14 w-14  justify-center' >
            <span className='text-white font-bold text-2xl'>G</span>
          </div>

          {/* Heading */}
          <div className='flex flex-col items-center  p-4 h-[87%] w-[100%] absolute bottom-0  '>
            <strong className=' text-xl font-semibold' >Welcome Back </strong>

            <div className='text-gray-700'>Sign in to your account </div>
          </div>

          {/* Form  */}
          <div className='absolute top-[34%] w-full'>
            <form
              action=""
              className='flex flex-col gap-7 w-full '
            >

              <div className='flex flex-col w-[90%] ml-5 gap-3' >
                <label className='text-bold' htmlFor="">Username </label>
                <input
                  className='border-1 border-amber-500/20 w-full p-2 rounded-md focus:outline-0 bg-amber-100/20'
                  type="text"
                  placeholder='Enter your username' />
                <div className='text-red-500 font-medium '>Username or password is incorrect  </div>
              </div>

              <div className='flex flex-col ml-5 w-[90%] gap-3'>
                <label className='text-bold' htmlFor="">Password</label>
                <input
                  className='border-1 border-amber-500/20 bg-amber-100/20 w-full p-2 rounded-md focus:outline-0
                  focus:bg-amber-100/20'
                  type="password"
                  placeholder='Enter your password ' />
              </div>


              <button
                className=' block mx-auto  w-[90%] 
           bg-gradient-to-r from-amber-400 to-amber-600 p-4 rounded-xl
           cursor-pointer
           hover:scale-105 hover:shadow-lg
            transition ease-in-out '
              >
                Log in
              </button>
            </form>


          </div>

          <div className='absolute bottom-1 left-15 p-2' > Don't have an account ? <strong onClick={()=>{
            navigate('/register')
          }} className='text-amber-500 font-semibold cursor-pointer'>Register yourself</strong></div>



        </div>
      </div>
    </>
  )
}

export default Login