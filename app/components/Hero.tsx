import React from 'react'

const Hero = () => {
  return (
    <div className='bg-[#050520]'>
      <div className='h-20'></div>
      <div className='h-[75vh] flex items-center justify-center text-white'>
        <div className='flex flex-col justify-center items-center gap-2'>
            <span className='bg-gradient-to-r from-purple-500 to-orange-400 bg-clip-text text-transparent text-center rounded-full border-gray-500 border-[0.5px] px-3 py-0.5 '>Announcing our $1.4M Fundraise</span>
            <div className="text text-4xl text-center md:text-7xl">
              <p className='text-[#d4d8ed]'>Dimension is the new</p>
              <p className='bg-gradient-to-r from-purple-500 to-orange-400 bg-clip-text text-transparent'>standard for collaboration</p>
            </div>
          <p className='text-center text-sm md:text-xl text-gray-500 mt-5'>Chat, code, cloud, deployments, and more.</p>
          <div className="join mt-5 flex flex-col gap-2 md:block">
            <input className='px-4 py-1.5 border rounded-lg w-64 border-gray-400 text-md' type="text" placeholder='Email address...' />
            <button className='px-4 py-1.5 bg-gradient-to-r from-purple-500 to-orange-400 text-white rounded ml-5 cursor-pointer transition-all duration-300'>Join waitlist</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
