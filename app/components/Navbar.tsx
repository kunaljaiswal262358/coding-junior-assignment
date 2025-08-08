'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY && currentY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
      setLastScrollY(currentY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <nav className={`w-full fixed top-0 z-40 ${isScrolled ? "" : "backdrop-blur-sm "} transition-all duration-500 py-4 ${
      isScrolled ? 'bg-blue/60' : 'bg-blue'
    }`}>
      <div className="flex justify-between items-center px-4 md:px-20 text-gray-400">

        <div className={`flex items-center text-white font-bold text-md cursor-pointer transition-all duration-500 ${
          isScrolled ? 'opacity-0 -translate-x-5 pointer-events-none' : 'opacity-100 translate-x-0'
        }`}>
          <Image src="/logo.png" alt="Logo" width={32} height={32} className="mr-2" />
          Dimension
        </div>

        <ul className={`hidden md:flex rounded-full border border-gray-600 p-1 font-semibold text-sm items-center transition-all duration-300 ${isScrolled ? 'mx-auto' : ''} backdrop-blur-sm overflow-hidden`}>
          <li className="px-4 py-1.5 hover:bg-gray-800 rounded-full transition-all duration-300">
            <Link href="#">About</Link>
          </li>
          <li className="px-4 py-1.5 hover:bg-gray-800 rounded-full transition-all duration-300">
            <Link href="#">Careers</Link>
          </li>
          <li className="px-4 py-1.5 hover:bg-gray-800 rounded-full transition-all duration-300">
            <Link href="#">Blog</Link>
          </li>
          <li className="px-4 py-1.5 hover:bg-gray-800 rounded-full transition-all duration-300">
            <Link href="#">Changelog</Link>
          </li>

          <li className={`transition-all duration-500 ${
            isScrolled ? 'opacity-100 translate-x-0' : 'w-0 overflow-hidden h-0 opacity-0 translate-x-10 pointer-events-none'
          }`}>
            <button className="px-4 py-1.5 bg-gradient-to-r from-purple-500 to-orange-400 text-white rounded-full transition-all duration-300">
              Join waitlist
            </button>
          </li>
        </ul>

        <button className={`bg-white/10 px-3 py-1.5 text-sm rounded-sm border border-gray-600 text-white transition-all duration-500 hover:bg-gray-700 ${
          isScrolled ? 'opacity-0 translate-x-5 pointer-events-none' : 'opacity-100 translate-x-0'
        }`}>
          Join waitlist
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
