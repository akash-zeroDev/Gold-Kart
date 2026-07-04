import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { base_url } from '../../constant.js';

import { useAuth } from './AuthContext.jsx';

function Register() {
  const navigate = useNavigate();
  const isVendor = true;
  const [isChecked,setIsChecked]=useState(false)
  const { login } = useAuth()
  let [formData, setFormData] = useState({
    "firstName": '',
    "lastName": '',
    "email": '',
    "phoneNumber": '',
    "address1": '',
    "city": '',
    "state": '',
    "pincode": '',
    'password': '',
    'confirmPassword': '',
    'role': 'customer'
  })
  const submit = async (e) => {
    e.preventDefault()
    const { confirmPassword, ...dataToSend } = formData
    console.log(dataToSend);

    try {
      const res = await fetch("http://localhost:8000/api/user/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataToSend),
      })
      const data = await res.json()
      login(data.createdUser)
      navigate("/")
      console.log("data loadedd succefully", data)
    } catch (error) {
      throw Error("Eror while submiting data")
    }
  }
  const onchange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    console.log(e);
    console.log(e.target.value);

  };

  function cnfrmPass() {
    return formData.confirmPassword !== formData.password
    // return false
  }


  return (
    <>

      <div className="w-full min-h-screen bg-[#f7f5ef] flex justify-center py-10">


        <div className="bg-[#f9f8f3] shadow-lg outline outline-amber-500/25 w-[95vw] lg:w-[70vw] rounded-lg p-5">


          {/* Heading */}
          {isVendor ? (<div className='text-center mb-7'>
            <h1 className='text-bold text-2xl'>Create Customer Account</h1>
            <p className='text-gray-600'>Join our exclusive community of jewelry lovers</p>
          </div>
          ) : (<>
            <div className='text-center mb-7'>
              <h1 className='text-bold text-2xl'>Create Seller Account</h1>
              <p className='text-gray-600'>Join our platform and start selling to thousands of customers</p>
            </div>
          </>)}


          {/* Personal info */}
          <form onSubmit={submit} action="" className='w-full   '>
            <div >
              <h1 className='text-bold text-2xl ml-2 '>Personal Information</h1>
              {/* Ruler */}
              <div className='m-2 flex self-center border-1 border-amber-500/20 w-[95%]'></div>
            </div>
            <div className='flex items-center gap-3'>

              <label className='' htmlFor="">Check to create Seller account </label>
              <input type="checkbox"

                className='h-5 w-5 accent-amber-600 transition-all duration-200 rounded border-gray-300   focus:outline-none'
                checked={isChecked}
                //  onChange={handleChange}

              />
            </div>

            <div className='w-full flex flex-col gap-5'>
              {/* 1st Row */}
              <div className='flex justify-between w-full'>

                <div className='flex flex-col gap-2 w-1/2'>

                  <label htmlFor="">First Name *</label>
                  <input
                    type="text"
                    className='border-1 border-amber-500/20 w-[90%] p-2 rounded-md focus:outline-0 bg-amber-100/20'
                    placeholder='Akash'
                    name="firstName"
                    value={formData.firstName}
                    onChange={onchange}
                  />
                </div>
                <div className='flex flex-col gap-2 w-1/2'>

                  <label htmlFor="">Last Name *</label>
                  <input
                    type="text"
                    className='border-1 border-amber-500/20 w-[90%] p-2 rounded-md focus:outline-0 bg-amber-100/20'
                    placeholder='Kumar'
                    name="lastName"
                    value={formData.lastName}
                    onChange={onchange}
                  />
                </div>
              </div>
              {/* 2nd Row */}
              <div className='flex justify-between w-full'>

                <div className='flex flex-col gap-2 w-1/2'>

                  <label htmlFor="">Email *</label>
                  <input
                    type="text"
                    className='border-1 border-amber-500/20 w-[90%] p-2 rounded-md focus:outline-0 bg-amber-100/20'
                    placeholder='ak.developer@gmail.com'
                    name="email"
                    value={formData.email}
                    onChange={onchange}

                  />
                </div>
                <div className='flex flex-col gap-2 w-1/2'>

                  <label htmlFor="">Phone number *</label>
                  <input
                    type="text"
                    className='border-1 border-amber-500/20 w-[90%] p-2 rounded-md focus:outline-0 bg-amber-100/20'
                    placeholder='+91 9876543210'
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={onchange}
                  />
                </div>
              </div>
              {/* Ruler */}
              <div >
                <h1 className='text-bold text-2xl ml-2 '>Address Information</h1>
                {/* Ruler */}
                <div className='m-2 flex self-center border-1 border-amber-500/20 w-[95%]'></div>
              </div>
              {/* Address info */}
              {/* 3rd row  */}
              {isVendor ? (<div className='flex justify-between w-full'>

                <div className='flex flex-col gap-2 w-full'>

                  <label htmlFor="">Street Address *</label>
                  <input
                    type="text"
                    className='border-1 border-amber-500/20 w-[90%] p-2 rounded-md focus:outline-0 bg-amber-100/20'
                    placeholder='Json street ,California'
                    name="address1"
                    value={formData.address1}
                    onChange={onchange}
                  />
                </div>

              </div>) :
                (
                  <>
                    <h1 className='text-bold text-2xl ml-2 '>Business Information</h1>
                    <div className='flex justify-between w-full'>

                      <div className='flex flex-col gap-2 w-1/2'>

                        <label htmlFor="">Business Name *</label>
                        <input
                          type="text"
                          className='border-1 border-amber-500/20 w-[90%] p-2 rounded-md focus:outline-0 bg-amber-100/20'
                          placeholder='Sejal Store'
                          name="businessName"
                          value={formData.businessName}
                          onChange={onchange}

                        />
                      </div>
                      <div className='flex flex-col gap-2 w-1/2'>

                        <label htmlFor="">GST Number **</label>
                        <input
                          type="text"
                          className='border-1 border-amber-500/20 w-[90%] p-2 rounded-md focus:outline-0 bg-amber-100/20'
                          placeholder='07ABCDE1234F2Z5'
                          name="businessName"
                          value={formData.businessName}
                          onChange={onchange}
                        />
                      </div>

                    </div>
                    <div className='flex justify-between w-full'>

                      <div className='flex flex-col gap-2 w-1/2'>

                        <label htmlFor="">Pan Number *</label>
                        <input
                          type="text"
                          className='border-1 border-amber-500/20 w-[90%] p-2 rounded-md focus:outline-0 bg-amber-100/20'
                          placeholder='AFZPK7190K'
                          name="panNumber"
                          value={formData.panNumber}
                          onChange={onchange}

                        />
                      </div>
                      <div className='flex flex-col gap-2 w-1/2'>

                        <label htmlFor="">Business Address *</label>
                        <input
                          type="text"
                          className='border-1 border-amber-500/20 w-[90%] p-2 rounded-md focus:outline-0 bg-amber-100/20'
                          placeholder='Silicon valley'
                          name="address1"
                          value={formData.address1}
                          onChange={onchange}

                        />
                      </div>
                    </div>
                  </>)
              }
              {/* 4th row */}
              <div className='flex justify-between w-full'>
                <div className='flex flex-col gap-2 w-1/3'>

                  <label htmlFor="">City *</label>
                  <input
                    type="text"
                    className='border-1 border-amber-500/20 w-[90%] p-2 rounded-md focus:outline-0 bg-amber-100/20'
                    placeholder='Delhi'
                    name="city"
                    value={formData.city}
                    onChange={onchange}

                  />
                </div>
                <div className='flex flex-col gap-2 w-1/3'>

                  <label htmlFor="">State *</label>
                  <input
                    type="text"
                    className='border-1 border-amber-500/20 w-[90%] p-2 rounded-md focus:outline-0 bg-amber-100/20'
                    placeholder='Delhi'
                    name="state"
                    value={formData.state}
                    onChange={onchange}
                  />
                </div>
                <div className='flex flex-col gap-2 w-1/3'>

                  <label htmlFor="">Pincode *</label>
                  <input
                    type="text"
                    className='border-1 border-amber-500/20 w-[90%] p-2 rounded-md focus:outline-0 bg-amber-100/20'
                    placeholder='110020'
                    name="pincode"
                    value={formData.pincode}
                    onChange={onchange}
                  />
                </div>
              </div>
              <div >
                <h1 className='text-bold text-2xl ml-2 '>Account Security</h1>
                {/* Ruler */}
                <div className='m-2 flex self-center border-1 border-amber-500/20 w-[95%]'></div>
              </div>

              <div className='flex flex-col gap-2 w-1/2'>

                <label htmlFor="">Password </label>
                <input
                  type="password"
                  className='border-1 border-amber-500/20 w-[90%] p-2 rounded-md focus:outline-0 bg-amber-100/20'
                  placeholder='Create a strong password'
                  name="password"
                  value={formData.password}
                  onChange={onchange}
                />
              </div>
              <div className='flex flex-col gap-2 w-1/2'>

                <label htmlFor="">Confirm Password </label>
                <input
                  type="password"
                  className='border-1 border-amber-500/20 w-[90%] p-2 rounded-md focus:outline-0 bg-amber-100/20'
                  placeholder='Confirm your password'
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={onchange}
                />
                {cnfrmPass() ? (<span className='text-red-500 text-sm'>Password does not match !</span>) : (<></>)}
              </div>
            </div>
            <button disabled={cnfrmPass()}
              type='submit' className='block mt-5 mb-2 bg-blue-500 p-3 rounded-2xl w-[80%] mx-auto self-center cursor-pointer'>Create your Account</button>
          </form>




        </div>




      </div>
    </>
  )
}

export default Register