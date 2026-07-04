import React from 'react'
import Card from '../Card'

function JewellerySets() {
  return (
   <>
    <div className='w-[95%] h-[10vh] mt-6 rounded-xl shadow-md border-amber-300 mx-auto p-4 bg-amber-50  flex gap-26 items-center'>
          <span>Filter By:</span>
          <div > <label htmlFor="price">Price : </label>
            <select className='p-2 rounded-xl bg-amber-100' name="Price" id="price">
              <option value="all-prices"> All Prices</option>
              <option value="under25k">Under ₹25,000</option>
              <option value="25kTo50k">₹25,000 - ₹50,000</option>
              <option value="50kTo100k"> ₹50,000 - ₹1,00,000</option>
              <option value="above100k"> Above ₹1 Lakh</option>
            </select>

          </div>

          <div> <label htmlFor="metal">Metal : </label>
            <select className='p-2 rounded-xl bg-amber-100' name="Metal" id="metal">
              <option value="all-metal"> All Metal</option>
              <option value="yellow-gold"> Yellow Gold</option>
              <option value="white-gold"> White Gold</option>
              <option value="rose-gold"> Rose Gold</option>
              <option value="silver"> Silver</option>
            </select>

          </div>

          <div> <label htmlFor="price">Sort by: </label>
            <select className='p-2 rounded-xl bg-amber-100' name="Price" id="price">
              <option value="Featured"> Featured</option>
              <option value="low-to-high">Price: Low to High</option>
              <option value="high-to-low">Price: High to Low</option>
              <option value="newest"> Newest First</option>
              <option value="rating"> Highest Rated </option>
            </select>

          </div>
        </div>

          < div className='md:w-[95%] max-h-[80%]  mx-auto justify-center grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 overflow-y-scroll sm:justify-center sm:w-[100%]   '>
        <Card/>
        <Card/>
        <Card/>
        <Card/>
      </div>
   
   </>
  )
}

export default JewellerySets