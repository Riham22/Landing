'use client';
import Link from 'next/link';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: 'MeetMKYCOMM', href: '/' },
    { name: 'Our Work', href: '/' },
    { name: 'Our Savvy', href: '/pages/savvy/oursavvy' },
    { name: 'Careers', href: '/pages/careers' },
    { name: 'Blogs', href: '/' },
    { name: "Let's Talk", href: '/pages/contact' },
  ];

  return (
    <nav className="relative">
       <div className="hidden md:flex items-center justify-between px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-[71px] shadow-2xl min-w-[700px]">
        <div className="flex items-center gap-4">
          {menuItems.slice(0, 3).map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="px-4 py-3 text-base font-medium text-white hover:text-primary transition-colors duration-200"
            >
              {item.name}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4">
          {menuItems.slice(3).map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="px-4 py-3 text-base font-medium text-white hover:text-primary transition-colors duration-200"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>

       <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-center w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full shadow-2xl text-white transition-all duration-200"
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-1.5 w-5">
            <span
              className={`block h-0.5 bg-white rounded-full transition-all duration-300 ${
                isOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block h-0.5 bg-white rounded-full transition-all duration-300 ${
                isOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 bg-white rounded-full transition-all duration-300 ${
                isOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </div>
        </button>

         <div
          className={`absolute right-0 mt-3 bg-white/4 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl overflow-hidden z-50 min-w-[200px]
            transition-all duration-500 ease-out
            ${isOpen
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-6 pointer-events-none'
            }`}
        >
          {menuItems.map((item, i) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              style={{ transitionDelay: isOpen ? `${i * 50}ms` : '0ms' }}
              className={`block px-6 py-3 text-sm font-medium text-white hover:text-primary hover:bg-white/10
                transition-all duration-300
                ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;