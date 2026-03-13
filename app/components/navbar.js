'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path) => pathname === path;

  const linkClasses = (path) =>
    `transition duration-300 hover:text-green-400 ${
      isActive(path)
        ? 'text-green-400 font-semibold border-b-2 border-green-400'
        : 'text-white'
    }`;

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 text-3xl align-left font-bold text-white italic  tracking-wide">
            <Link href="/">Moodify Groove</Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-6 text-sm font-medium">
            <Link href="/" className={linkClasses('/')}>Home</Link>
            <a href="/#about" className="hover:text-green-400 transition">About Us</a>
            
            <a href="/#creators" className="hover:text-green-400 transition">Creators</a>
            

            <Link href="/artistplaylist" className={linkClasses('/artistplaylist')}>Artists</Link>
            <Link href="/chooseyourownmusic" className={linkClasses('/chooseyourownmusic')}>Choose Music</Link>
            <Link href="/createyourownplaylist" className={linkClasses('/createyourownplaylist')}>Mood Playlist</Link>
             <Link href="/Login" className={linkClasses('/Login')}>Login</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
