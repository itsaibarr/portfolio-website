'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-[20px] gap-4 sm:gap-0">
      <h3 className="logo text-[20px] sm:text-[24px]">itsaibarr.studio</h3>
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 lg:gap-12">
        <ul className="flex flex-col sm:flex-row gap-3 sm:gap-6">
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <li><Link href="/" className={pathname === '/' ? 'active' : 'inactive'}>Home</Link></li>
            <li><Link href="/about" className={pathname === '/about' ? 'active' : 'inactive'}>About</Link></li>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <li><a href="#" className="inactive">LinkedIn</a></li>
            <li><a href="#" className="inactive">Behance</a></li>
            <li><a href="#" className="inactive">Github</a></li>
          </div>
        </ul>
        <a href="mailto:cametame001@gmail.com" className="text-sm sm:text-base">cametame001@gmail.com</a>
      </div>
    </nav>
  );
}
