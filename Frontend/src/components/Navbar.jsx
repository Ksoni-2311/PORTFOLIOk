import React from 'react'
import { FloatingNav } from './FloatingNav '
import { Gpu, House, MonitorCloud, UserRoundSearch } from 'lucide-react';

const Navbar = () => {
const items = [
  { name: "Home", link: "/",icon: <House /> },
  { name: "Skills", link: "Skills",icon:<Gpu  color="#ffffff" /> },
  { name: "Projects", link: "Projects",icon:<MonitorCloud color="#ffffff" /> },
  { name: "Contact", link: "Contact",icon:<UserRoundSearch color="#ffffff" /> },
];
  return (
        <FloatingNav navItems={items} className={'w-full bg-amber-900'} />
  )
}

export default Navbar