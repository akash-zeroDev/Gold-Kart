import {Facebook, Instagram, Twitter} from 'lucide-react'

function Footer () {
  return (
<>
 <div className='w-full h-max p-1 md:p-5 bg-[#32241b] text-white flex justify-between '>
          <div className=''>
            <div className='flex gap-2'>
              <div className="w-8 h-8 p-4 bg-amber-500 rounded-full flex items-center justify-center ">
                <span className="text-white font-bold text-xl">G</span>
              </div>

              {/* Name */}
              <div className='flex items-center hover:underline hover:underline-offset-1 transition ease-in cursor-pointer'>GoldKart</div>
            </div>

            <p className='w-70 pt-5'>Your trusted partner for authentic, certified gold jewelry from premium vendors across India.</p>

            <div className='flex gap-2 mt-4'>
              <div className='bg-blue-900 rounded-full hover:scale-110 transition ease-in-out' > <Facebook strokeWidth={1.25} /></div>
              <div className='bg-red-900 rounded-full hover:scale-110 transition ease-in-out '>   <Instagram strokeWidth={1.25} /></div>
              <div className='bg-blue-900 rounded-full hover:scale-110 transition ease-in-out '> <Twitter strokeWidth={1.25} /></div>
            </div>

          </div>



          <div >
            <h2 className='font-bold'>Customer Care</h2>
            <ul className='flex flex-col gap-2 mt-2 '>
              <li className='hover:underline hover:underline-offset-2 transition cursor-pointer  ease-in-out  ' >Contact Us</li>
              <li className='hover:underline hover:underline-offset-2 transition cursor-pointer  ease-in-out  '>Track Order</li>
              <li className='hover:underline hover:underline-offset-2 transition cursor-pointer  ease-in-out  '>Return Policy</li>
              <li className='hover:underline hover:underline-offset-2 transition cursor-pointer  ease-in-out  '>Size Guide</li>
            </ul>
          </div>
          <div className='mb-10'>
             <h2 className='font-bold'>Company</h2>
            <ul className='flex flex-col gap-2 mt-2'>
              <li className='hover:underline hover:underline-offset-2 transition cursor-pointer  ease-in-out  '>About Us</li>
              <li className='hover:underline hover:underline-offset-2 transition cursor-pointer  ease-in-out  '>Careers</li>
              <li className='hover:underline hover:underline-offset-2 transition cursor-pointer  ease-in-out  '>Privacy Policy</li>
              <li className='hover:underline hover:underline-offset-2 transition cursor-pointer  ease-in-out  '>Terms of Service</li>
            </ul>
          </div >
          
          
        </div>
<hr className='text-white ' />
          <div className='text-center p-8  bg-[#32241b] text-white'>© 2024 GoldKart. All rights reserved.</div>


</>
  )
}

export default Footer;