import React from 'react'
import { Shield, Repeat, Truck } from 'lucide-react'
// F7B940
// #f7b944
function Home({ year ,coverImg}) {

  const categories = [
    { name: "Rings", icon: "💍", count: "2,500+" },
    { name: "Necklaces", icon: "📿", count: "1,800+" },
    { name: "Earrings", icon: "👂", count: "3,200+" },
    { name: "Bracelets", icon: "💆", count: "950+" },
    { name: "Chains", icon: "⛓️", count: "1,200+" },
    { name: "Sets", icon: "💎", count: "800+" },


  ];


  return (
    <>
      {/* Landing Page */}
      <div className='w-full h-screen bg-[#fcfaf0] flex'>
        {/* Left */}
        <div className='pt-15 pl-5 '>
          <div className='bg-[#F7B940] w-fit p-3 rounded-2xl text-white '> Premium Collection {year} </div>
          <div className='w-fit text-4xl font-bold mt-5'>Discover</div>
          <div className='w-fit text-4xl font-bold mt-2 text-amber-400'>Exquiste Gold </div>
          <div className='w-fit text-4xl font-bold mt-3'>Jewelry</div>
          <div className=' w-fit max-w-[60vw] mt-6 text-lg text-gray-600 lg:max-w-[40vw]'>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rerum numquam voluptatum provident, modi voluptatibus recusandae.
          </div>
          <div className='mt-10 w-fit max-w-[70vw]  flex justify-start '>
            <div className='mr-20 md:mr-50 flex gap-1'><Shield /> <span> BIS Certified</span> </div>
            <div className='flex gap-1'><Truck /> <span> Free Delievery</span></div>

          </div>
          <div className='mt-5 flex gap-1'><Repeat /> <span> Easy Exchange</span></div>

        </div>
        {/* Right */}
        <div className='hidden lg:flex lg:absolute lg:top-1/4 lg:left-[620px] bg-[#f8eed0] lg:h-[470px] lg:w-[440px] lg:rounded-xl lg:items-center lg:justify-center '>

          <div className='rounded-xl h-[380px] w-[350px] relative  bg-[#e4cf93] '></div>
          <img className='absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 ' src="../public/ring.svg" alt="" />
        </div>

      </div>

      {/* Shop By Category */}

      <div className='w-full h-screen  bg-[#fcfaf0]'>
        <h1 className='text-center text-4xl font-bold p-3'>Shop By Category </h1>
        <p className='text-center '>Discover our extensive collection of handcrafted jewelry across various categories</p>

        <div className='grid grid-cols-3 gap-5 m-15'>
          {categories.map((category) =>
            <div key={category.name} className=' bg-[#ffffff] outline-1 outline-amber-200 rounded-lg h-[25vh] flex flex-col justify-center items-center  hover:scale-110 transition ease-in-out'>
              <div className='text-5xl text-center p-2 '>{category.icon}</div>
              <div className='text-xl text-center p-2  '>{category.name}</div>
              <div className='text-sm text-center p-2 '>{category.count}</div>
            </div>
          )}

        </div>

      </div>

      {/* NOTE:  Featured product */}
      <div className='h-screen w-full bg-[#fcfaf0]'>
        <h1 className='text-center text-4xl font-bold p-3'>Why Choose Gold Kart ? </h1>
        <p className='text-center '>We're committed to providing you with the highest quality jewelry and exceptional service</p>
        <div className='grid grid-cols-4 gap-4 m-3 h-50 '>

          <div className='bg-amber-50 rounded-md flex flex-col items-center p-5  '>
            <div className='rounded-full w-15 h-15 bg-[#faf2d6] text-amber-400 flex items-center justify-center mb-2'>
              <Shield />
            </div>
            < h4 className='font-bold'>BIS Certified</h4>
            <p className='text-center mt-3' >All our gold jewelry is BIS hallmarked for purity</p>

          </div>

          <div className='bg-amber-50 rounded-md flex flex-col items-center p-5 '>
            <div className='rounded-full w-15 h-15 bg-[#faf2d6] text-amber-400 flex items-center justify-center mb-2'>
              <Shield />
            </div>
            < h4 className='font-bold'>Free Delivery</h4>
            <p className='text-center mt-3' >Free insured delivery on all orders above ₹2,000 </p>

          </div>

          <div className='bg-amber-50 rounded-md flex flex-col items-center p-5 '>
            <div className='rounded-full w-15 h-15 bg-[#faf2d6] text-amber-400 flex items-center justify-center mb-2'>
              <Shield />
            </div>
            < h4 className='font-bold'>Easy Exchange</h4>
            <p className='text-center mt-3' >30-day exchange policy with no questions asked </p>

          </div>
          <div className='bg-amber-50 rounded-md flex flex-col items-center p-5 '>
            <div className='rounded-full w-15 h-15 bg-[#faf2d6] text-amber-400 flex items-center justify-center mb-2'>
              <Shield />
            </div>
            < h4 className='font-bold'>Lifetime Warranty</h4>
            <p className='text-center mt-3' >Lifetime warranty on all making charges</p>

          </div>


        </div>

        <div className='grid grid-cols-4 gap-5 mt-10 p-4 bg-amber-100 '>
          <div className='  text-center'>

            <div className='text-4xl text-amber-600 font-bold' >500K+ </div>
            <p className='text-gray-500'>Trusted Vendors</p>
          </div>
          <div className='  text-center'>

            <div className='text-4xl text-amber-600 font-bold' >500K+ </div>
            <p className='text-gray-500'>Happy Customers </p>
          </div>

          <div className='  text-center'>

            <div className='text-4xl text-amber-600 font-bold' >500K+ </div>
            <p className='text-gray-500'>Products Available</p>
          </div>

          <div className='  text-center'>

            <div className='text-4xl text-amber-600 font-bold ' >4.9★</div>
            <p className='text-gray-500'>Average Rating</p>
          </div>




        </div>

        {/* NOTE: Footer  */}
       
      </div>



    </>
  )
}

export default Home