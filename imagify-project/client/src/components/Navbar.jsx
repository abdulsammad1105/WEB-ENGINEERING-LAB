import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'

const Navbar = () => {
    const {user} = useContext(AppContext)
  const navigate = useNavigate()

  return (
    <div className='flex justify-between items-center py-4 px-2 sm:px-10 md:px-14 lg:px-28'>
      <Link to="/">
        <img src={assets.logo} alt="Logo" className="w-28 sm:w-32 lg:w-40" />
      </Link>

        <div>
            {user ? (
                <div className='flex justify-between items-center gap-2 sm:gap-3 md:gap-5 lg:gap-7'>
                    <button onClick={()=>navigate('/buy')} className='flex justify-between items-center gap-2 sm:gap-3 md:gap-5 lg:gap-7 bg-blue-200 text-black py-2 px-7 sm:px-10 text-medium rounded-3xl hover:scale-105 transition-all duration-700'>
                        <img src={assets.credit_star} alt="Credit_Star" className='w-5 ' />
                        <p className='text-sm font-medium text-grey-600'>Credit Left: 100</p>
                    </button>
                    <p className='text-sm font-bold text-grey-600 max-sm:hidden pl-4'>Hi, Sammad</p>
                    <div className='relative group' >
                        <img src={assets.profile_icon} alt="Profile_Icon" className='w-10 drop-shadow' />
                        <div className='absolute hidden group-hover:block top-0 right-0 x-10 rounded-lg pt-12 text-black '>
                            <ul className='list-none m-0 p-2  rounded-4xl border-white  bg-blue-200 text-sm'>
                                <li className='py-1 px-2 cursor-pointer pr-10 '>Logout</li>
                            </ul>
                        </div>
                    </div>
                </div>
            ) : (
                <div className='flex justify-between items-center gap-2 sm:gap-5 md:gap-8 lg:gap-10'>
                    <p onClick={() => navigate('/buy')} className='cursor-pointer'>Pricing</p>
                    <button onClick={() => navigate('/login')} className='cursor-pointer bg-zinc-800 text-white py-2 px-7 sm:px-10 text-medium rounded-3xl'>Login</button>
                </div>
            )}
        </div>
        
      </div>

      

  )
}

export default Navbar
