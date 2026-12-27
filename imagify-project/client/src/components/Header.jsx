import React from 'react'
import { assets } from '../assets/assets'

const Header = () => {
  return (
    <div className='flex flex-col justify-center text-center items-center my-20'>
      <div className='text-stone-500 inline-flex text-center gap-2 bg-white px-6 py-1 rounded-full border border-neutral-500'>
        <p>
            React To Image generator
        </p>
        <img src={assets.star_icon} alt="Logo" />
      </div>
      <h1 className='text-4xl  max-w-75 sm:text-7xl sm:max-w-147.5 mx-auto mt-10 text-center'>
        Turn text to <span className='text-blue-600'>image</span>, in seconds.
      </h1>
      <p className='text-center max-w-xl mx-auto mt-5'>Unleash your creativity with AI. Turn your imagination into visual art in seconds -
         just type and watch the magic happen.
      </p>

      <button className='bg-black text-white px-6 py-2 rounded-full cursor-pointer transition duration-300 mt-5'>
        Generate Images
        <img src={assets.star_group} alt="Arrow_Right" className='w-5 ml-2 inline-block' />
      </button>



      <div className='flex flex-wrap justify-center items-center gap-3 mt-16'>
        {Array(6).fill('').map((item, index)=>(
            <img 
            src={index % 2 === 0 ? assets.sample_img_2 : assets.sample_img_1}
             alt="Sample Image" width={70} className=' rounded hover:scale-105 transition-all duration-300 cursor-pointer max-sm:w-10' key={index} />
        ))}
        </div>

        <p className='text-center text-neutral-600 mt-2 '>Generated Images From Imagify</p>
    </div>
  )
}

export default Header
