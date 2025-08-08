import React from 'react'

const Footer = () => {
  return (
    <footer className='w-[80%] mx-auto text-white grid gird-cols-1 md:grid-cols-4 gap-6 md:gap-4 mb-3'>
      <ul className='flex flex-col gap-2'>
        <li>Dimension</li>
      </ul>
      <ul className='flex flex-col gap-2 text-gray-400'>
        <li className='text-gray-300 cursor-pointer'>Product</li>
        <li className='cursor-pointer'>Changelog</li>
        <li className='cursor-pointer'>Documentation</li>
      </ul>
      <ul className='flex flex-col gap-2 text-gray-400'>
        <li className='text-gray-300 cursor-pointer'>Company</li>
        <li className='cursor-pointer'>About</li>
        <li className='cursor-pointer'>Careers</li>
        <li className='cursor-pointer'>Company</li>
      </ul>
      <ul className='flex flex-col gap-2 text-gray-400'>
        <li className='text-gray-300 cursor-pointer'>Contact</li>
        <li className='cursor-pointer'>Discord</li>
        <li className='cursor-pointer'>Twitter</li>
        <li className='cursor-pointer'>Github</li>
        <li className='cursor-pointer'>Email</li>
      </ul>
    </footer>
  )
}

export default Footer
