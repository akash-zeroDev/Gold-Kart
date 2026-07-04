import React, { useEffect } from 'react'
import { Heart, ShoppingCart, User, Menu, Gem, Check } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext';

function Navbar({ discount,isLoggedIn }) {
    const [menu, setMenu] = useState(0);
    const {user}=useAuth()
        let [signupClicked,setSignupClicked]=useState(null)
    const navigate = useNavigate()
    return (
        <>
            <header className='m-0 p-0 sticky top-0 z-50  bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b '>
                {/* //Top strip */}
                <div className='flex justify-center m-0 md:justify-between md:ml-2 md:mr-4'>
                    <div className='sm:flex sm:gap-4 hidden' >

                        <div>🚚 Free delivery on order above {discount}</div>
                        <div > 💎 Certified Authentic Jewellery</div>
                    </div>
                    <div className='hidden md:flex md:gap-4  '>
                        <div>📞 1800-294-368</div>
                        <div> 📧 akash@developer.com</div>
                    </div>

                </div>
                <hr></hr>


                {/* Navbar */}

                <div className='flex m-[2vh] items-center justify-between md:m-[3vh] md:flex md:items-center md:justify-between '>
                    {/* Nav left */}
                    <Link
                        to="/">
                        <div className='flex items-center gap-2 text-xl cursor-pointer'>

                            {/* Logo */}
                            <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center ">
                                <span className="text-white font-bold text-xl">G</span>
                            </div>

                            {/* Name */}
                            <div>GoldKart</div>
                        </div>
                    </Link>
                    {/* Nav Search */}

                    <div className='hidden md:flex md:gap-4' >
                        <input className='border-1 border-amber-500 rounded-md p-2 w-[35vw] ' placeholder='search for anything ...' type='search' />
                        <button className='p-2 rounded-lg bg-amber-500' >Search</button>
                    </div>
                    {/* Profile Manipulations */}
                    <div className="flex items-center gap-5 ">
                        <div className='mr-5 md:hidden hover:text-amber-400' ><Menu /></div>

                        {user ? (<> <div className='hover:text-amber-400' ><Heart /></div>
                            <div className='hover:text-amber-400'><ShoppingCart /></div>

                            <button className='hover:text-amber-400' onClick={() => setMenu(!menu)} ><User /></button>
                        </>) : (<>
                            <button
                                onClick={()=>{
                                    navigate('/login')
                                }} 
                                className='cursor-pointer' >
                                Log in
                                </button>
                            <button
                                onClick={() => {
                                 navigate('/register')   
                                      
                                }}
                                className='bg-orange-400/50 p-2 rounded-xl cursor-pointer'>Sign Up</button>
            


                                
                        </>)}
                    </div>

                </div>
                {!!menu && (
                    <div className='md:absolute p-4 right-5 top-22 bg-amber-500 max-w max-h rounded-sm'>
                        <ul>
                            <li>My Account</li>
                            <li>My Orders</li>
                            <li>Orders</li>
                            <li>Sign Out</li>
                        </ul>
                    </div>
                )}
                <hr />
                <div className='hidden md:flex justify-between m-1 '>
                    <div className='flex gap-5 font-medium '>

                        <Link to='/rings'> <div className="hover:text-[#f7b944] cursor-pointer " >Rings</div></Link>
                        <Link to='/earrings'> <div className="hover:text-[#f7b944] cursor-pointer ">Earring</div></Link>
                        <Link to='/necklaces'>  <div className="hover:text-[#f7b944] cursor-pointer">Necklaces</div></Link>
                        <Link to='/bracelets'>    <div className="hover:text-[#f7b944] cursor-pointer ">Bracelets</div></Link>
                        <Link to='/chains'>   <div className="hover:text-[#f7b944] cursor-pointer ">Chains</div></Link>
                        <Link to='/jewellery-sets'>   <div className="hover:text-[#f7b944] cursor-pointer ">Jewellery Sets</div></Link>
                    </div>
                    <div>
                        <span>24/7 Support |</span>
                        <span> Track Order </span>
                    </div>
                </div>
            </header>



        </>
    )
}

export default Navbar