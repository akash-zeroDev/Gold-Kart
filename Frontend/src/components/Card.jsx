import React from 'react'
import { Heart } from 'lucide-react'
function Card({ product_img, product_name, current_price, actual_price }) {
    return (
        <>
            <div className='m-4 h-[420px] w-[370px] bg-[#f7f0e3] rounded-xl shadow-xl hover:scale-105 hover:shadow-2xl hover:shadow-black transition ease-in-out '>
                {/* You can add image, title, and price here later */}

                <img className='w-full h-[65%] object-cover rounded-t-xl ' src={product_img} alt="product-img" />

                <div className='p-4  flex flex-col gap-1'>


                    <strong className='block text-xl font-semibold  '>{product_name} </strong>

                    <div>
                        <span className=' text-amber-500 text-2xl font-bold'>
                            &#8377;{current_price}</span>
                        <span className='text-lg text-amber-700 line-through ml-2 '>	&#8377;{actual_price}</span>
                    </div>
                </div>

                <div className='w-full flex gap-5 justify-around items-center'>
                    <button className='p-2 cursor-pointer bg-amber-500 rounded-xl w-[80%]'>Add To card </button>
                    <div className='hover:text-amber-400' ><Heart /></div>
                </div>


            </div>
        </>
    )
}

export default Card
